"""Universal tracker browser regressions."""
import os
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp:
    proc=subprocess.Popen([sys.executable,"-m","http.server","8769","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    try:
        time.sleep(0.5)
        with sync_playwright() as p:
            browser=p.chromium.launch()
            context=browser.new_context(viewport={"width":360,"height":800})
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda err:errors.append(str(err)))
            url="http://127.0.0.1:8769/universal-camo.html"
            page.goto(url)
            expect(page.locator("#cards .card").first).to_be_visible()
            assert page.locator("#cards .card").count()<=24
            root=page.locator("html")
            expect(root).to_have_attribute("data-game","mw3-2023")
            page.locator("#game").select_option("bo6")
            expect(root).to_have_attribute("data-game","bo6")
            assert root.evaluate("(e)=>getComputedStyle(e).getPropertyValue('--uc-accent').trim()")=="#ff9b52"
            page.locator("#game").select_option("mw2-2022")
            expect(root).to_have_attribute("data-game","mw2-2022")
            assert root.evaluate("(e)=>getComputedStyle(e).getPropertyValue('--uc-accent').trim()")=="#a6e65b"
            page.locator("#game").select_option("mw3-2023")
            build=page.get_by_role("textbox",name="Build name",exact=True)
            build.fill("Unsaved draft")
            page.locator("#search").fill("MORS")
            expect(build).to_have_value("Unsaved draft")
            page.locator("#search").clear()
            if page.locator("#next-page").is_visible():
                page.locator("#next-page").click()
                expect(build).to_have_value("Unsaved draft")
                page.locator("#prev-page").click()
            card=page.locator("#cards .card").first
            checks=card.get_by_role("checkbox")
            stripe=card.locator(".uc-camo-stripe").last
            before=stripe.evaluate("(e)=>getComputedStyle(e).backgroundColor")
            checks.last.check()
            assert stripe.evaluate("(e)=>getComputedStyle(e).backgroundColor")==before
            expect(build).to_have_value("Unsaved draft")
            assert checks.first.is_checked()
            expect(card.locator('.camo-tile.done').first).to_be_visible()
            expect(card.locator('.uc-progress-label strong')).to_have_text('100%')
            expect(card.locator('.camo-group-head h4').first).to_have_text('MASTERY CAMOS')
            page.get_by_role("button",name="Save build",exact=True).click()
            expect(page.get_by_text("Unsaved draft · No attachments",exact=True)).to_be_visible()
            page.reload()
            expect(page.get_by_text("Unsaved draft · No attachments",exact=True)).to_be_visible()
            old=page.evaluate("localStorage.getItem('codcamo-universal-v1')")
            other=context.new_page()
            other.goto(url)
            other.locator("#name").fill("Test custom weapon")
            other.get_by_role("button",name="Add weapon",exact=True).click()
            expect(page.locator("#status")).to_contain_text("Another tab")
            latest=other.evaluate("localStorage.getItem('codcamo-universal-v1')")
            assert latest!=old
            page.locator("#cards .card").first.get_by_role("checkbox").first.uncheck()
            assert page.evaluate("localStorage.getItem('codcamo-universal-v1')")==latest
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            assert not errors,errors
            browser.close()
    finally:
        proc.terminate()
        proc.wait(timeout=5)
print("Universal browser checks passed")
