"""Run offline Chromium checks against the distributable, in isolated contexts."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
GAME = (HERE.parent / "Starwave-Rush.html").as_uri()


def check(browser, name):
    page = browser.new_page(viewport={"width": 1366, "height": 768}, offline=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(60000)
    page.goto(GAME)
    page.wait_for_function("typeof fresh === 'function'")
    if name == "audio":
        for label in ("开门营业", "社区舞会"):
            page.locator("#paper button").filter(has_text=label).first.click()
        page.locator(".cards button").first.click()
        page.wait_for_function("playing && ac.state === 'running'")
    result = page.evaluate((HERE / f"{name}.js").read_text(encoding="utf-8"))
    if name == "panels":
        assert result == 288
    elif name == "campaign":
        assert result["ok"] == 72 and result["wins"] and result["loss"]
    elif name == "audio":
        assert len(result[0]) == 12 and result[1] == 93
        page.locator("#pause").click()
        page.wait_for_function("ac.state === 'suspended'")
        page.locator("#pause").click()
        page.wait_for_function("ac.state === 'running'")
        page.locator("#full").click()
        page.wait_for_function("!!document.fullscreenElement")
    elif name == "concert":
        assert result is True
        page.reload()
        assert page.evaluate("s.solos === 1 && s.extraScore >= 100")
    assert not errors, errors
    page.close()
    print(name, result, flush=True)


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        for test in ("panels", "campaign", "concert", "audio"):
            check(browser, test)
        browser.close()
