"""Functional journey tests for the redesign. Run: python3 tests/e2e_journeys.py (preview server on :4173)."""
import asyncio, sys, re
from playwright.async_api import async_playwright, expect
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173"
results = []
def ok(name, cond, detail=""):
    results.append((name, bool(cond), detail)); print(("PASS " if cond else "FAIL ") + name, detail)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg = await b.new_page(viewport={"width": 1440, "height": 900})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))

        # 1 search from header
        await pg.goto(BASE + "/")
        await pg.fill("#search-desktop", "hammer")
        await pg.press("#search-desktop", "Enter")
        await pg.wait_for_url("**/equipment?q=hammer")
        await pg.wait_for_timeout(700)
        n = await pg.locator("main article").count()
        ok("Header search → results", n == 3, f"{n} Hammer Strength items")

        # 2 brand + price filter
        await pg.goto(BASE + "/equipment")
        await pg.get_by_role("checkbox", name=re.compile(r"^Cybex \d+$")).click()
        await pg.get_by_label("Price range").select_option("0-500")
        await pg.wait_for_timeout(400)
        titles = await pg.locator("main article h3").all_inner_texts()
        ok("Brand + price filters", len(titles) >= 1 and all(t for t in titles), f"{titles}")
        ok("Filters persisted in URL", "brand=Cybex" in pg.url and "price=0-500" in pg.url, pg.url)
        await pg.get_by_role("button", name="Clear all").click()
        await pg.wait_for_timeout(700)
        ok("Clear all filters", await pg.locator("main article").count() == 25)

        # 3 sold toggle
        await pg.get_by_label("Show sold items").click(); await pg.wait_for_timeout(700)
        ok("Show sold reveals sold item", await pg.locator("main article", has_text="Linear Leg Press").count() == 1)

        # 4 empty state
        await pg.fill("#shop-q", "zzzz"); await pg.wait_for_timeout(300)
        ok("Empty state", await pg.get_by_text("No machines match those filters").is_visible())

        # 5 save to wish list from card
        await pg.goto(BASE + "/equipment")
        await pg.get_by_role("button", name="Save Cybex Smith Machine 5340 to wish list").click()
        await pg.wait_for_timeout(300)
        ok("Save toggles + toast", await pg.get_by_text("Saved to your wish list").is_visible())
        ok("Header count updates", await pg.get_by_role("link", name="Wish list, 1 saved").count() == 1)
        await pg.goto(BASE + "/wish-list")
        await pg.get_by_role("link", name="Smith Machine 5340").first.wait_for(timeout=5000)
        ok("Saved item appears in wish list", await pg.get_by_role("link", name="Smith Machine 5340").count() >= 1)

        # 6 product: fulfilment updates total
        await pg.goto(BASE + "/equipment/cybex-smith-machine-5340")
        t1 = await pg.locator("dd[aria-live=polite]").inner_text()
        await pg.get_by_label("Midwest curbside delivery").check()
        t2 = await pg.locator("dd[aria-live=polite]").inner_text()
        ok("Fulfilment changes total", t1 == "$2,080" and t2 == "$2,373.28", f"{t1} → {t2}")
        await pg.get_by_label("Paying by card (4% surcharge)").click()
        ok("Card surcharge toggle", await pg.locator("dd[aria-live=polite]").inner_text() == "$2,282")

        # 7 ask modal: focus trap + escape + validation
        await pg.get_by_role("button", name="Ask about this machine").click()
        dlg = pg.get_by_role("dialog")
        ok("Modal opens", await dlg.is_visible())
        await pg.get_by_role("button", name="Send question").click()
        ok("Modal validation", await pg.get_by_text("Enter your name").is_visible())
        await pg.keyboard.press("Escape"); await pg.wait_for_timeout(400)
        ok("Escape closes modal", await dlg.count() == 0)

        # 8 checkout journey
        await pg.get_by_label("Paying by card (4% surcharge)").click()
        await pg.get_by_role("button", name="Buy now").click()
        await pg.wait_for_url("**/checkout/**")
        await pg.get_by_role("button", name="Continue to review").click()
        ok("Checkout inline errors", await pg.get_by_text("Enter your full name").is_visible())
        focused = await pg.evaluate("document.activeElement.name")
        ok("Focus moves to first error", focused == "name", focused)
        await pg.fill("input[name=name]", "Alex Rivera"); await pg.fill("input[name=email]", "alex@example.com")
        await pg.fill("input[name=phone]", "(248) 555-0134"); await pg.fill("input[name=street]", "1 Main St")
        await pg.fill("input[name=city]", "Detroit"); await pg.fill("input[name=zip]", "48201")
        await pg.get_by_role("button", name="Continue to review").click()
        await pg.get_by_role("button", name="Pay $2,373.28 (demo)").click()
        ok("Policy confirmation required", await pg.get_by_text("Please confirm you've read the returns policy.").is_visible())
        await pg.get_by_label("I understand used equipment is sold as-is").click()
        await pg.get_by_role("button", name="Pay $2,373.28 (demo)").click()
        await pg.wait_for_url("**/order-confirmed")
        ok("Order confirmation", await pg.get_by_role("heading", name="Order received").is_visible())

        # 9 sell flow
        await pg.goto(BASE + "/sell")
        await pg.get_by_role("button", name="Continue").click()
        ok("Sell: region required", await pg.get_by_text("Choose where your facility is located").is_visible())
        await pg.get_by_label("Colorado").check(); await pg.get_by_role("button", name="Continue").click()
        await pg.fill("textarea[name=equipment]", "2x Life Fitness treadmills"); await pg.get_by_role("button", name="Continue").click()
        await pg.fill("input[name=name]", "Sam"); await pg.fill("input[name=email]", "sam@gym.co"); await pg.fill("input[name=phone]", "3035550100")
        await pg.get_by_role("button", name="Send equipment list").click()
        await pg.wait_for_timeout(1300)
        ok("Sell: confirmation", await pg.get_by_text("we've got your list").is_visible())

        # 10 request item
        await pg.goto(BASE + "/wish-list?tab=request")
        await pg.get_by_role("button", name="Notify me").click()
        ok("Request form validation", await pg.get_by_text("Enter your first name").is_visible())

        # 11 tabs keyboard
        await pg.get_by_role("tab", name="Request an item").focus(); await pg.keyboard.press("ArrowLeft")
        ok("Tabs arrow-key navigation", await pg.get_by_role("tab", name="Saved equipment 1").get_attribute("aria-selected") == "true")

        # 12 mobile menu + filter drawer
        m = await b.new_page(viewport={"width": 375, "height": 812})
        await m.goto(BASE + "/")
        await m.get_by_role("button", name="Open menu").click()
        ok("Mobile menu opens", await m.get_by_role("dialog", name="Menu").is_visible())
        await m.get_by_role("dialog").get_by_role("link", name="Sell your equipment").click()
        await m.wait_for_url("**/sell"); await m.wait_for_timeout(600)
        ok("Mobile menu navigates + closes", await m.get_by_role("dialog").count() == 0)
        await m.goto(BASE + "/equipment")
        await m.get_by_role("button", name="Filters").click()
        await m.get_by_role("dialog").get_by_label("Cardio").click()
        await m.get_by_role("button", name="Show 1 results").click(); await m.wait_for_timeout(700)
        ok("Mobile filter drawer", await m.locator("main article").count() == 1)

        # 13 404 + broken links
        await pg.goto(BASE + "/equipment/does-not-exist")
        ok("Unknown product → 404 page", await pg.get_by_text("We couldn't find that page").is_visible())
        ok("No runtime errors", not errs, str(errs[:2]))
        await b.close()
    failed = [r for r in results if not r[1]]
    print(f"\n{len(results)-len(failed)}/{len(results)} passed")
    sys.exit(1 if failed else 0)
asyncio.run(main())
