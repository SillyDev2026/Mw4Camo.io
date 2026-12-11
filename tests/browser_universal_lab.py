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
            expect(page.locator("#workspace-stats")).to_contain_text("Completed weapons")
            page.locator("#detail-level").select_option("compact")
            expect(page.locator("#cards .weapon-card")).to_have_count(48)
            page.locator("#detail-level").select_option("full")
            page.locator("#coverage-filter").select_option("examples")
            assert page.locator("#cards .weapon-card").count()>0
            page.locator("#reset-filters").click()
            expect(page.locator("#coverage-filter")).to_have_value("all")
            root=page.locator("html")
            expect(root).to_have_attribute("data-game","mw3-2023")
            page.locator("#game").select_option("bo6")
            expect(root).to_have_attribute("data-game","bo6")
            assert root.evaluate("(e)=>getComputedStyle(e).getPropertyValue('--uc-accent').trim()")=="#ff9b52"
            page.locator("#game").select_option("mw2-2022")
            expect(root).to_have_attribute("data-game","mw2-2022")
            assert root.evaluate("(e)=>getComputedStyle(e).getPropertyValue('--uc-accent').trim()")=="#a6e65b"
            page.locator("#game").select_option("mw3-2023")
            page.locator("#class-filter").select_option("Sniper Rifles")
            expect(page.locator("#class-chips button.active")).to_have_text("Sniper Rifles")
            assert all(t=="SNIPER RIFLES" for t in page.locator("#cards .weapon-top .tag").all_text_contents())
            page.locator("#search").fill("MORS")
            expect(page.locator("#cards .weapon-card")).to_have_count(1)
            page.locator("#class-chips button").first.click()
            expect(page.locator("#class-filter")).to_have_value("all")
            page.locator("#search").clear()
            build=page.get_by_role("textbox",name="Build name",exact=True)
            build.fill("Unsaved draft")
            page.get_by_role("combobox",name="Build goal",exact=True).select_option("Fast TTK")
            expect(page.get_by_text("No source-backed build for this exact weapon, mode and goal.",exact=False)).to_be_visible()
            page.locator("#search").fill("MORS")
            expect(build).to_have_value("Unsaved draft")
            page.locator("#search").clear()
            if page.locator("#next-page").is_visible():
                page.locator("#next-page").click()
                expect(build).to_have_value("Unsaved draft")
                page.locator("#prev-page").click()
            arsenal=page.locator("#cards .weapon-card").first
            name=arsenal.locator(".weapon-name").inner_text()
            expect(arsenal.locator(".weapon-bottom button")).to_have_count(2)
            assert arsenal.get_by_role("checkbox").count()==0
            arsenal.get_by_role("button",name="Add favorite: "+name,exact=True).click()
            expect(page.locator("#cards .weapon-card").first.get_by_role("button",name="Remove favorite: "+name,exact=True)).to_have_attribute("aria-pressed","true")
            page.locator("#cards .weapon-card").first.get_by_role("button",name="Pin focus: "+name,exact=True).click()
            page.locator("#favorites-only").check()
            expect(page.locator("#cards .weapon-card")).to_have_count(1)
            page.locator("#favorites-only").uncheck()
            page.locator("#cards .weapon-card").first.locator(".uc-camos-button").click()
            expect(page.locator("#cards")).to_be_hidden()
            card=page.locator("#weapon-detail .uc-detail")
            checks=card.get_by_role("checkbox")
            stripe=card.locator(".uc-camo-stripe").last
            before=stripe.evaluate("(e)=>getComputedStyle(e).backgroundColor")
            checks.last.check()
            assert stripe.evaluate("(e)=>getComputedStyle(e).backgroundColor")==before
            expect(build).to_have_value("Unsaved draft")
            assert checks.first.is_checked()
            expect(card.locator('.camo-tile.done').first).to_be_visible()
            expect(card.locator('.uc-progress-label strong')).to_have_text('100%')
            page.locator('#undo-camo').click()
            expect(card.locator('.uc-progress-label strong')).to_have_text('0%')
            checks.last.check()
            expect(card.locator('.uc-progress-label strong')).to_have_text('100%')
            expect(card.locator('.camo-group-head h4').first).to_have_text('BASE CAMOS')
            expect(card.locator('.camo-group-head h4').last).to_have_text('MASTERY CAMOS')
            page.get_by_role("button",name="Save build",exact=True).click()
            expect(page.get_by_text("Unsaved draft · No attachments",exact=True)).to_be_visible()
            expect(build).to_have_value("")
            page.locator("#weapon-lab .lab-list").first.get_by_role("button",name="Edit",exact=True).click()
            expect(build).to_have_value("Unsaved draft")
            expect(page.locator(".uc-equipped-count")).to_have_text("0 equipped / 5")
            page.get_by_role("button",name="← Back to arsenal",exact=True).click()
            expect(page.locator("#cards")).to_be_visible()
            page.reload()
            expect(page.get_by_text("Unsaved draft · No attachments",exact=True)).to_be_visible()
            expect(page.locator("#cards .weapon-card").first.get_by_role("button",name="Remove favorite: "+name,exact=True)).to_have_attribute("aria-pressed","true")
            old=page.evaluate("localStorage.getItem('codcamo-universal-v1')")
            other=context.new_page()
            other.goto(url)
            other.locator("#name").fill("Test custom weapon")
            other.get_by_role("button",name="Add weapon",exact=True).click()
            expect(page.locator("#status")).to_contain_text("Another tab")
            latest=other.evaluate("localStorage.getItem('codcamo-universal-v1')")
            assert latest!=old
            page.locator("#cards .weapon-card").first.locator(".uc-camos-button").click()
            page.locator("#weapon-detail .camo-tile").first.get_by_role("checkbox").uncheck()
            assert page.evaluate("localStorage.getItem('codcamo-universal-v1')")==latest
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.locator("#game").select_option("mw2-2022")
            page.locator("#search").fill("M4")
            page.get_by_role("button",name="Build for M4",exact=True).click()
            expect(page.get_by_role("combobox",name="Attachment slot",exact=True)).to_be_visible()
            page.get_by_role("combobox",name="Attachment slot",exact=True).select_option("Optic")
            page.get_by_role("button",name="Equip / replace slot",exact=True).click()
            assert page.locator("#weapon-lab textarea").first.input_value().startswith("Optic: ")
            expect(page.locator(".uc-equipped-count")).to_have_text("1 equipped / 5")
            expect(page.locator(".uc-equipped-item small").first).to_contain_text("snapshot")
            page.locator(".uc-equipped .row button").first.click()
            expect(page.locator(".uc-equipped-count")).to_have_text("0 equipped / 5")
            assert page.locator("#weapon-lab textarea").first.input_value()==""
            page.locator("#game").select_option("bo2")
            page.locator(".uc-armory summary").first.click()
            page.get_by_role("textbox",name="Personal attachment slot",exact=True).fill("Optic")
            page.get_by_role("textbox",name="Personal attachment name",exact=True).fill("Example personal optic")
            page.get_by_role("button",name="Save personal attachment",exact=True).click()
            expect(page.get_by_role("combobox",name="Attachment option",exact=True)).to_have_value("Example personal optic")
            page.locator("#game").select_option("codm")
            page.locator("#mode").select_option("Multiplayer (builds only)")
            page.locator("#search").fill("CBR4")
            page.locator("#cards .weapon-card").first.get_by_role("button",name="Build for CBR4",exact=True).click()
            expect(page.locator(".uc-source-build")).to_contain_text("MIP Light Flash Guard")
            expect(page.locator("#cards .uc-camos-button").first).to_be_disabled()
            page.locator("#mode").select_option("Battle Royale (builds only)")
            page.locator("#search").fill("CBR4")
            page.locator("#cards .weapon-card").first.get_by_role("button",name="Build for CBR4",exact=True).click()
            expect(page.locator(".uc-source-build")).to_contain_text("Monolithic Suppressor")
            assert not errors,errors
            browser.close()
    finally:
        proc.terminate()
        proc.wait(timeout=5)
print("Universal browser checks passed")
