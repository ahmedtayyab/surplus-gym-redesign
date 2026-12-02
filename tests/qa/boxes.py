import asyncio, json
from playwright.async_api import async_playwright
B="http://localhost:4173"
SEED="localStorage.setItem('sgf-demo-saved', JSON.stringify(['cybex-smith-machine-5340','technogym-flexability-posterior','hammer-strength-decline-press']))"
specs = {
 "home_d_hero": ("/", None, None, ["main a:has-text('Shop equipment') >> nth=0","main a:has-text('Sell your equipment') >> nth=0","header a[href^='tel'] >> nth=0","#search-desktop","main figcaption a"]),
 "list_d_01": ("/equipment", None, None, ["#shop-q","aside[aria-label=Filters] fieldset >> nth=0","main article >> nth=0","main article >> nth=0 >> p.tabular >> nth=0"]),
 "list_d_filtered": ("/equipment?brand=Hammer%20Strength&brand=Cybex&price=0-1500", None, None, ["button[aria-label^='Remove filter'] >> nth=0","main p[aria-live=polite]","aside[aria-label=Filters] fieldset >> nth=1"]),
 "pdp_d_01": ("/equipment/cybex-smith-machine-5340", None, None, ["nav[aria-label=Breadcrumb]","main p.tabular.text-4xl","main dl.grid >> nth=0","main fieldset","main button:has-text('Buy now')","main button:has-text('Ask about this machine')"]),
 "pdp_d_purchase": ("/equipment/life-fitness-pro-2-bicep-curl", "Regional curbside delivery", "fieldset", ["main label:has-text('Regional curbside delivery')","dd[aria-live=polite]","main label:has-text('Paying by card')","main button:has-text('Buy now')"]),
 "pdp_d_sold": ("/equipment/hoist-linear-leg-press", None, None, ["main [role=status]","main a:has-text('Get alerted for similar')","main p.tabular.text-4xl"]),
 "wish_d_saved": ("/wish-list", None, None, ["main [role=status]","[role=tablist]","main ul.divide-y li >> nth=0"]),
 "sell_d_01": ("/sell", None, None, ["main ol[aria-label='Form progress']","main fieldset","main aside a[href^=mailto]"]),
 "contact_d_01": ("/contact", None, None, ["main address >> nth=0","main table","main form"]),
 "home_d_footer": ("/", None, "footer", ["footer address","footer a[href^='tel']"]),
}
mspecs = {
 "home_m_01": ("/", None, None, ["main a:has-text('Shop equipment') >> nth=0","main figure"]),
 "nav_m_open": ("/", "MENU", None, ["[role=dialog] a[href^=tel]","[role=dialog] nav ul","[role=dialog] input[type=search]"]),
 "pdp_m_purchase": ("/equipment/cybex-smith-machine-5340", None, "fieldset", ["main fieldset label >> nth=0","dd[aria-live=polite]","main button:has-text('Buy now')"]),
 "list_m_01": ("/equipment", None, None, ["main button:has-text('Filters')","main article >> nth=0"]),
}
async def run(ctx, sp, out):
    pg=await ctx.new_page()
    for name,(path,act,scroll,sels) in sp.items():
        await pg.goto(B+path, wait_until="networkidle"); await pg.wait_for_timeout(300)
        if act=="MENU": await pg.get_by_role("button",name="Open menu").click(); await pg.wait_for_timeout(450)
        elif act: await pg.get_by_label(act).click()
        if scroll:
            await pg.evaluate(f"(()=>{{const e=document.querySelector({scroll!r});scrollTo(0,e.getBoundingClientRect().top+scrollY-110)}})()"); await pg.wait_for_timeout(350)
        vw,vh=await pg.evaluate("[innerWidth,innerHeight]")
        res=[]
        for s in sels:
            bb=await pg.locator(s).bounding_box()
            if not bb: res.append(None); print("MISS",name,s); continue
            cx=min(max(bb['x']+bb['width']-6,12),vw-12); cy=min(max(bb['y']+6,12),vh-12)
            res.append([round(cx/vw*100,1), round(cy/vh*100,1)])
        out[name]=res
    await pg.close()
async def main():
    out={}
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        d=await b.new_context(viewport={"width":1440,"height":900}, reduced_motion="reduce"); await d.add_init_script(SEED)
        await run(d,specs,out)
        m=await b.new_context(viewport={"width":375,"height":812}, reduced_motion="reduce", is_mobile=True, has_touch=True); await m.add_init_script(SEED)
        await run(m,mspecs,out)
        await b.close()
    json.dump(out,open("/home/claude/qa/boxes.json","w"),indent=0); print(json.dumps(out))
asyncio.run(main())
