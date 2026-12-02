import asyncio, json, html
from playwright.async_api import async_playwright
P="/home/claude/surplus-app/public"; OUT=P+"/portfolio-assets"
cmp=json.load(open('/tmp/cmp.json'))
F=f"""<style>
@font-face{{font-family:IS;src:url(file://{P}/fonts/instrument-serif-latin-400-normal.woff2)}}
@font-face{{font-family:ISi;src:url(file://{P}/fonts/instrument-serif-latin-400-italic.woff2)}}
@font-face{{font-family:Inter;font-weight:100 900;src:url(file://{P}/fonts/inter-latin-wght-normal.woff2)}}
*{{box-sizing:border-box;margin:0}} body{{font-family:Inter;background:#f3f1ec;color:#111318}}
.d{{font-family:IS;font-weight:400;letter-spacing:-.01em}} em{{font-family:ISi;font-style:normal}}
.mono{{font-family:'DejaVu Sans Mono',monospace;font-size:13px;letter-spacing:.02em;color:#555}}
.frame{{position:relative;border:1px solid rgba(0,0,0,.12);border-radius:8px;overflow:hidden;background:#fff;box-shadow:0 30px 60px -30px rgba(0,0,0,.45)}}
.phone{{border:7px solid #1a1b1f;border-radius:30px;overflow:hidden;background:#fff;box-shadow:0 30px 60px -30px rgba(0,0,0,.55)}}
.bar{{height:26px;background:#ecebe6;border-bottom:1px solid rgba(0,0,0,.1);display:flex;gap:6px;align-items:center;padding:0 10px}} .bar i{{width:9px;height:9px;border-radius:9px;background:rgba(0,0,0,.15)}}
img{{display:block;width:100%}}
.m{{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;color:#fff;font:700 14px Inter;display:grid;place-items:center;box-shadow:0 0 0 2px #fff}}
.issue{{background:#d7261e}} .fix{{background:#0f7b5f}}
ol{{list-style:none;padding:0;display:grid;gap:8px;margin-top:16px}} li{{display:flex;gap:10px;font-size:16px;line-height:1.45}} li b{{flex:none;width:22px;height:22px;border-radius:50%;color:#fff;font-size:12px;display:grid;place-items:center;margin-top:1px}}
</style>"""
def shot(s, kind, w):
    mk="".join(f'<span class="m {kind}" style="left:{m["x"]}%;top:{m["y"]}%">{i+1}</span>' for i,m in enumerate(s["markers"]))
    src=P+s["src"]
    inner=f'<div style="position:relative"><img src="file://{src}">{mk}</div>'
    box=f'<div class="phone" style="width:{min(w,330)}px;margin:0 auto">{inner}</div>' if s["device"]=="mobile" else f'<div class="frame">{inner}</div>'
    leg="".join(f'<li><b class="{kind}">{i+1}</b><span>{html.escape(m["text"])}</span></li>' for i,m in enumerate(s["markers"]))
    return box, leg
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg=await b.new_page(viewport={"width":1600,"height":900}, device_scale_factor=1)
        async def render(h, path, full=True, w=1600, hgt=900):
            await pg.set_viewport_size({"width":w,"height":hgt})
            open("/home/claude/qa/_render.html","w").write(h)
            await pg.goto("file:///home/claude/qa/_render.html", wait_until="load"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=path, full_page=full, type="png" if path.endswith("png") else "jpeg", **({} if path.endswith("png") else {"quality":88}))
        for c in cmp:
            ob,ol_=shot(c["original"],"issue",700); rb,rl=shot(c["redesign"],"fix",700)
            h=f"""<html><head>{F}</head><body style="padding:56px 64px;width:1600px">
            <p class="mono">NEXIVOLOGICS · SURPLUS GYM &amp; FITNESS REDESIGN · {html.escape(c['area'].upper())}</p>
            <h1 class="d" style="font-size:56px;margin:10px 0 36px">{html.escape(c['title'])}</h1>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start">
              <div><p style="font-weight:600;margin-bottom:12px;display:flex;gap:8px;align-items:center"><span style="width:10px;height:10px;border-radius:9px;background:#d7261e"></span>Original</p>{ob}<ol>{ol_}</ol></div>
              <div><p style="font-weight:600;margin-bottom:12px;display:flex;gap:8px;align-items:center"><span style="width:10px;height:10px;border-radius:9px;background:#0f7b5f"></span>Redesign</p>{rb}<ol>{rl}</ol></div>
            </div>
            <p style="margin-top:36px;padding-top:18px;border-top:1px solid rgba(0,0,0,.12);font-size:15px;color:#444"><b>Expected impact —</b> {html.escape(c['impact']['user'])} {html.escape(c['impact']['business'])}</p>
            <p class="mono" style="margin-top:14px;font-size:12px">Independent concept, not affiliated with Surplus Gym &amp; Fitness. Real screenshots: original captured 3 Dec 2026; redesign from the implemented build.</p>
            </body></html>"""
            await render(h, f"{OUT}/annotated/{c['id']}.png")
            # plain side-by-side (no markers)
            if c["original"]["device"]=="desktop" and c["redesign"]["w"]/c["redesign"]["h"]>1.4:
                h2=f"""<html><head>{F}</head><body style="padding:48px;width:1600px;background:#111318;color:#f3f1ec">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px"><div><p class="mono" style="color:#bbb;margin-bottom:10px">BEFORE</p><div class="frame"><img src="file://{P+c['original']['src']}"></div></div>
                <div><p class="mono" style="color:#7fd1a0;margin-bottom:10px">AFTER</p><div class="frame"><img src="file://{P+c['redesign']['src']}"></div></div></div>
                <p class="d" style="font-size:40px;margin-top:28px">{html.escape(c['title'])}</p></body></html>"""
                await render(h2, f"{OUT}/comparisons/{c['id']}-before-after.jpg")
        hero=P+"/redesigned-screenshots/home_d_hero.webp"; ph=P+"/redesigned-screenshots/pdp_m_01.webp"; orig=P+"/original-screenshots/home_d_01.jpg"
        def cover(w,h,title_size,phone_w,show_orig=True):
            return f"""<html><head>{F}</head><body style="width:{w}px;height:{h}px;overflow:hidden;position:relative;background:#f3f1ec">
            <div style="position:absolute;left:{int(w*.05)}px;top:{int(h*.08)}px;width:{int(w*.33)}px">
              <p class="mono">NEXIVOLOGICS · UI/UX CASE STUDY</p>
              <h1 class="d" style="font-size:{title_size}px;line-height:.98;margin-top:18px">Surplus Gym &amp; Fitness — a shop you can <em>actually search.</em></h1>
              <p style="margin-top:22px;font-size:{max(15,int(title_size*.22))}px;line-height:1.5;color:#444">Audit, design system and full redesign of a used commercial gym-equipment store.</p>
              <p class="mono" style="margin-top:18px;font-size:12px">Independent concept · not affiliated</p></div>
            <div style="position:absolute;right:{int(w*.1)}px;top:{int(h*.1)}px;width:{int(w*.5)}px" class="frame"><div class="bar"><i></i><i></i><i></i></div><img src="file://{hero}"></div>
            {f'<div style="position:absolute;left:{int(w*.05)}px;bottom:{int(h*.07)}px;width:{int(w*.26)}px;opacity:.95"><p class="mono" style="font-size:11px;margin-bottom:6px">BEFORE</p><div class="frame"><img src="file://{orig}"></div></div>' if show_orig else ''}
            <div style="position:absolute;right:{int(w*.04)}px;bottom:-{int(h*.12)}px;width:{phone_w}px" class="phone"><img src="file://{ph}"></div>
            </body></html>"""
        await render(cover(1920,1080,76,300), f"{OUT}/cover.jpg", full=False, w=1920, hgt=1080)
        await render(cover(1200,630,40,150,False), f"{OUT}/social-share.jpg", full=False, w=1200, hgt=630)
        await render(cover(1200,900,46,210), f"{OUT}/thumbnail.jpg", full=False, w=1200, hgt=900)
        ds=P+"/redesigned-screenshots/ds_d_buttons.webp"
        await render(f"""<html><head>{F}</head><body style="padding:56px;width:1600px"><p class="mono">DESIGN SYSTEM · LIVE COMPONENTS</p><h1 class="d" style="font-size:56px;margin:8px 0 28px">Buttons, states &amp; hierarchy</h1><div class="frame"><img src="file://{ds}"></div></body></html>""", f"{OUT}/design-system/buttons-preview.jpg")
        await b.close()
asyncio.run(main())
