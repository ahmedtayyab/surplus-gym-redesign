import sys, asyncio
from playwright.async_api import async_playwright
BASE="http://localhost:4173"
async def main(pages, widths, outdir, full=True):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        for w in widths:
            ctx = await b.new_context(viewport={"width":w,"height":900 if w>=768 else 812}, device_scale_factor=1, reduced_motion="reduce")
            pg = await ctx.new_page()
            errs=[]
            pg.on("console", lambda m: errs.append(m.text) if m.type=="error" else None)
            pg.on("pageerror", lambda e: errs.append(str(e)))
            for name,path in pages:
                await pg.goto(BASE+path, wait_until="networkidle")
                await pg.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)}")
                await pg.wait_for_timeout(400)
                await pg.screenshot(path=f"{outdir}/{name}_{w}.png", full_page=full)
                ov = await pg.evaluate("document.documentElement.scrollWidth - innerWidth")
                print(name, w, "overflow" if ov>0 else "ok", ov, errs[-3:] if errs else "")
            await ctx.close()
        await b.close()
if __name__=="__main__":
    import json
    pages=json.loads(sys.argv[1]); widths=json.loads(sys.argv[2]); out=sys.argv[3]
    asyncio.run(main(pages,widths,out, len(sys.argv)<5))
