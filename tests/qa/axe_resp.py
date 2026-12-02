import asyncio, json
from playwright.async_api import async_playwright
BASE="http://localhost:4173"
AXE=open('/home/claude/surplus-app/node_modules/axe-core/axe.min.js').read()
routes=["/","/equipment","/equipment?cat=stretch&sold=1","/equipment/cybex-smith-machine-5340","/equipment/hoist-linear-leg-press","/checkout/life-fitness-pro-2-bicep-curl?f=regional&card=1","/order-confirmed","/wish-list","/wish-list?tab=request","/sell","/contact","/policies","/nope","/design-system"]
widths=[320,375,390,768,1024,1280,1440,1920]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
    res={"axe":{},"overflow":[],"errors":[],"targets":[]}
    for w in widths:
      ctx=await b.new_context(viewport={"width":w,"height":900}, reduced_motion="reduce"); pg=await ctx.new_page()
      errs=[]; pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
      for r in routes:
        await pg.goto(BASE+r, wait_until="networkidle")
        ov=await pg.evaluate("document.documentElement.scrollWidth-innerWidth")
        if ov>0:
          culprit=await pg.evaluate("[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(-3).map(e=>e.tagName+'.'+String(e.className).slice(0,60))")
          res["overflow"].append([w,r,ov,culprit])
        if w in (390,1440):
          await pg.add_script_tag(content=AXE)
          a=await pg.evaluate("async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']});return r.violations.map(v=>[v.id,v.impact,v.nodes.length,v.nodes.slice(0,2).map(n=>n.target.join(' '))])}")
          if a: res["axe"][f"{w}{r}"]=a
          small=await pg.evaluate("[...document.querySelectorAll('a,button,input,select,textarea,[role=tab]')].filter(e=>{const s=getComputedStyle(e);if(s.visibility=='hidden'||s.display=='none')return false;const b=e.getBoundingClientRect();return b.width>0&&b.height>0&&(b.height<24||b.width<24)&&!e.closest('p,li p,dd,.sr-only')&&!(e.tagName=='INPUT'&&['radio','checkbox'].includes(e.type))}).slice(0,6).map(e=>e.tagName+':'+(e.innerText||e.getAttribute('aria-label')||'').slice(0,30)+':'+Math.round(e.getBoundingClientRect().height))")
          if small: res["targets"].append([w,r,small])
      if errs: res["errors"].append([w,errs[:5]])
      await ctx.close()
    await b.close()
    print(json.dumps(res,indent=1))
asyncio.run(main())
