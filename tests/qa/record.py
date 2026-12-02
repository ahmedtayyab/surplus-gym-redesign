import asyncio, os, shutil, glob
from playwright.async_api import async_playwright
B="http://localhost:4173"; OUT="/home/claude/qa/vid"
os.makedirs(OUT, exist_ok=True)
async def rec(b, name, vp, fn, mobile=False):
    ctx=await b.new_context(viewport=vp, record_video_dir=OUT+"/tmp", record_video_size=vp, is_mobile=mobile, has_touch=mobile)
    pg=await ctx.new_page(); await fn(pg); await pg.wait_for_timeout(900)
    path=await pg.video.path(); await ctx.close(); shutil.move(path, f"{OUT}/{name}.webm")
async def filtering(pg):
    await pg.goto(B+"/equipment", wait_until="networkidle"); await pg.wait_for_timeout(800)
    await pg.locator("#shop-q").click(); await pg.keyboard.type("cybex", delay=110); await pg.wait_for_timeout(900)
    await pg.locator("#shop-q").fill(""); await pg.wait_for_timeout(600)
    await pg.get_by_role("radio", name="Stretching & mobility").click(); await pg.wait_for_timeout(1000)
    await pg.get_by_role("radio", name="All types").click(); await pg.wait_for_timeout(500)
    await pg.get_by_label("Price range").select_option("0-500"); await pg.wait_for_timeout(1100)
    await pg.get_by_role("button", name="Clear all").click(); await pg.wait_for_timeout(800)
async def purchase(pg):
    await pg.goto(B+"/equipment/technogym-flexability-posterior", wait_until="networkidle"); await pg.wait_for_timeout(700)
    await pg.mouse.wheel(0,260); await pg.wait_for_timeout(600)
    for o in ["Local curbside delivery","Ohio curbside delivery","Florida curbside delivery"]:
        await pg.get_by_label(o).click(); await pg.wait_for_timeout(750)
    await pg.get_by_label("Paying by card (4% surcharge)").click(); await pg.wait_for_timeout(900)
    await pg.get_by_role("button", name="Save Technogym Flexability Posterior Stretch to wish list").click(); await pg.wait_for_timeout(1300)
    await pg.get_by_role("button", name="Ask about this machine").click(); await pg.wait_for_timeout(1100)
    await pg.get_by_role("button", name="Send question").click(); await pg.wait_for_timeout(1000)
    await pg.keyboard.press("Escape"); await pg.wait_for_timeout(600)
async def mobile_nav(pg):
    await pg.goto(B+"/", wait_until="networkidle"); await pg.wait_for_timeout(700)
    await pg.get_by_role("button", name="Open menu").click(); await pg.wait_for_timeout(1200)
    await pg.get_by_role("dialog").get_by_role("link", name="Shop equipment").click(); await pg.wait_for_timeout(1000)
    await pg.get_by_role("button", name="Filters").click(); await pg.wait_for_timeout(900)
    await pg.get_by_role("dialog").get_by_label("Stretching & mobility").click(); await pg.wait_for_timeout(600)
    await pg.get_by_role("button", name="Show 4 results").click(); await pg.wait_for_timeout(1000)
    await pg.mouse.wheel(0,500); await pg.wait_for_timeout(800)
async def checkout(pg):
    await pg.goto(B+"/checkout/hammer-strength-decline-press?f=regional&card=1", wait_until="networkidle"); await pg.wait_for_timeout(700)
    await pg.get_by_role("button", name="Continue to review").click(); await pg.wait_for_timeout(1000)
    for n,v in [("name","Alex Rivera"),("email","alex@example.com"),("phone","2485550134"),("street","1 Main St"),("city","Detroit"),("zip","48201")]:
        await pg.locator(f"input[name={n}]").fill(v); await pg.wait_for_timeout(150)
    await pg.get_by_role("button", name="Continue to review").click(); await pg.wait_for_timeout(900)
    await pg.get_by_label("I understand used equipment is sold as-is").click(); await pg.wait_for_timeout(400)
    await pg.get_by_role("button", name="Pay").click(); await pg.wait_for_timeout(2200)
async def sell(pg):
    await pg.goto(B+"/sell", wait_until="networkidle"); await pg.mouse.wheel(0,300); await pg.wait_for_timeout(700)
    await pg.get_by_role("button", name="Continue").click(); await pg.wait_for_timeout(800)
    await pg.get_by_label("Michigan").click(); await pg.get_by_role("button", name="Continue").click(); await pg.wait_for_timeout(800)
    await pg.locator("textarea[name=equipment]").type("4x Cybex VR2 selectorized\n2x Life Fitness treadmills", delay=25); await pg.wait_for_timeout(300)
    await pg.get_by_role("button", name="Continue").click(); await pg.wait_for_timeout(800)
    await pg.locator("input[name=name]").fill("Sam Lee"); await pg.locator("input[name=email]").fill("sam@gym.co"); await pg.locator("input[name=phone]").fill("3135550100")
    await pg.get_by_role("button", name="Send equipment list").click(); await pg.wait_for_timeout(2000)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        await rec(b,"filtering",{"width":1280,"height":800},filtering)
        await rec(b,"purchase",{"width":1280,"height":800},purchase)
        await rec(b,"checkout",{"width":1280,"height":800},checkout)
        await rec(b,"sell",{"width":1280,"height":800},sell)
        await rec(b,"mobile",{"width":390,"height":844},mobile_nav,True)
        await b.close()
asyncio.run(main())
