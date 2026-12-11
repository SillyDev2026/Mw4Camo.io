"""Chromium post-GC retention, repeated interaction latency and precise JS function coverage."""
import json, statistics, subprocess, sys, time, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parents[1]
REPORT=ROOT/"qa-profile.json"
PORT=8791
URL=f"http://127.0.0.1:{PORT}"
proc=subprocess.Popen([sys.executable,"-m","http.server",str(PORT),"--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
def snapshot(cdp):
    cdp.send("HeapProfiler.collectGarbage")
    heap=cdp.send("Runtime.getHeapUsage")
    dom=cdp.send("Memory.getDOMCounters")
    return {"heapBytes":heap["usedSize"],"nodes":dom["nodes"],"listeners":dom["jsEventListeners"],"documents":dom["documents"]}
def coverage(cdp):
    data=cdp.send("Profiler.takePreciseCoverage")["result"]
    rows=[]
    for script in data:
        url=script["url"]
        if not url.startswith(URL+"/") or not url.split("?")[0].endswith(".js"): continue
        funcs=[fn for fn in script["functions"] if fn["functionName"]]
        if not funcs: continue
        hit=sum(1 for fn in funcs if fn["ranges"][0]["count"]>0)
        rows.append({"script":url.removeprefix(URL+"/"),"namedFunctions":len(funcs),"executed":hit,"percent":round(100*hit/len(funcs),2)})
    return rows
try:
    for _ in range(40):
        try:
            urllib.request.urlopen(URL+"/",timeout=1).close()
            break
        except OSError: time.sleep(.1)
    else: raise RuntimeError("HTTP server unavailable")
    with sync_playwright() as p:
        browser=p.chromium.launch()
        report={}
        for viewport in [{"width":360,"height":800},{"width":1440,"height":900}]:
            context=browser.new_context(viewport=viewport,service_workers="block")
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda err:errors.append(str(err)))
            cdp=context.new_cdp_session(page)
            cdp.send("Profiler.enable")
            cdp.send("Profiler.startPreciseCoverage",{"callCount":True,"detailed":True})
            t=time.perf_counter()
            page.goto(URL+"/universal-camo.html")
            expect(page.locator("#cards .weapon-card").first).to_be_visible()
            load_ms=round((time.perf_counter()-t)*1000,2)
            def cycle():
                for game,query in [("mw2-2022","M4"),("bo6","XM4"),("mw3-2023","MORS")]:
                    page.locator("#game").select_option(game)
                    page.locator("#search").fill(query)
                    card=page.locator("#cards .weapon-card").filter(has=page.locator(".weapon-name",has_text=query)).first
                    expect(card).to_be_visible()
                    card.locator(".uc-camos-button").click()
                    expect(page.locator("#weapon-detail .uc-detail")).to_be_visible()
                    page.get_by_role("button",name="← Back to arsenal",exact=True).click()
                    page.locator("#search").clear()
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            for _ in range(3): cycle()
            base=snapshot(cdp)
            timings=[]
            for _ in range(24):
                t=time.perf_counter();cycle();timings.append((time.perf_counter()-t)*1000)
            final=snapshot(cdp)
            assert final["heapBytes"]<=base["heapBytes"]*2+5_000_000,(base,final)
            assert final["nodes"]<=base["nodes"]*2+3000,(base,final)
            assert final["listeners"]<=base["listeners"]*2+1500,(base,final)
            assert final["documents"]<=base["documents"]+2,(base,final)
            assert not errors,errors
            universal_coverage=coverage(cdp)
            assert any(r["script"]=="universal-camo.js" and r["executed"]>0 for r in universal_coverage),universal_coverage
            cdp.send("Profiler.stopPreciseCoverage")
            cdp.send("Profiler.startPreciseCoverage",{"callCount":True,"detailed":True})
            page.goto(URL+"/index.html")
            for route in ["dashboard","weapons","loadouts","planner","my-builds","patches","settings"]:
                page.evaluate("(route)=>location.hash='#/'+route",route)
                page.wait_for_timeout(80)
            main_coverage=coverage(cdp)
            assert any(r["script"]=="app.js" and r["executed"]>0 for r in main_coverage),main_coverage
            cdp.send("Profiler.stopPreciseCoverage")
            assert not errors,errors
            report[str(viewport["width"])]={"initialLoadMs":load_ms,"cycleMedianMs":round(statistics.median(timings),2),"cycleP95Ms":round(sorted(timings)[22],2),"cycles":24,"baseline":base,"final":final,"universalFunctionCoverage":universal_coverage,"mainFunctionCoverage":main_coverage}
            context.close()
        browser.close()
        REPORT.write_text(json.dumps(report,indent=2)+"\n")
        print(json.dumps(report))
finally:
    proc.terminate()
    proc.wait(timeout=5)
