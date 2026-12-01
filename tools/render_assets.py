"""Render the downloadable guide PDFs and the social share image.
Run from the project root: python3 tools/render_assets.py   (then node build.mjs)"""
import asyncio, json, pathlib, subprocess, html
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
S = ROOT / "src/static"
F = S / "assets/fonts"
data = json.loads(subprocess.check_output(["node", "-e", "import('./src/config.mjs').then(m=>console.log(JSON.stringify({d:m.downloads,s:m.site})))"], cwd=ROOT))
fonts = f"""@font-face{{font-family:C;font-weight:600;src:url('file://{F}/cormorant-garamond-latin-600-normal.woff2')}}
@font-face{{font-family:Z;font-weight:500;src:url('file://{F}/cinzel-latin-500-normal.woff2')}}
@font-face{{font-family:I;font-weight:100 900;src:url('file://{F}/inter-latin-wght-normal.woff2')}}"""
emb = f"file://{S}/assets/img/brand/phoenix-logo-dark-bg.svg"
site = data["s"]
legal = f"Phoenix Accountancy is a trading name of {site['legalEntity']}. Registered in England and Wales, company number {site['companyNumber']}."
def doc(d):
    items = "".join(f"<li><span></span>{html.escape(i)}</li>" for i in d["items"])
    return f"""<html><head><style>{fonts} @page{{size:A4;margin:0}} body{{margin:0;width:210mm;height:297mm;font-family:I;color:#1c1f24;position:relative}}
header{{background:#0B0E13;color:#F3EFE6;padding:14mm 18mm 12mm;border-bottom:2px solid #D4A653;display:flex;justify-content:space-between;align-items:center}}
.b{{display:flex;gap:4mm;align-items:center;color:#D4A653;font-family:Z;letter-spacing:.16em}} .b img{{height:16mm}} .b small{{display:block;font-size:7px;letter-spacing:.38em;margin-top:1.5mm}}
.t{{font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:#D4A653}}
main{{padding:14mm 18mm}} h1{{font-family:C;font-weight:600;font-size:34px;margin:0 0 3mm}} p.l{{color:#555;font-size:11px;margin:0 0 8mm}}
ul{{list-style:none;padding:0;margin:0}} li{{display:flex;gap:4mm;align-items:flex-start;padding:3.4mm 0;border-bottom:1px solid #e6dcc8;font-size:11.5px}} li span{{flex:none;width:4mm;height:4mm;border:1px solid #9a7a3d;margin-top:.5mm}}
.n{{margin-top:8mm;padding:4mm 5mm;border-left:2px solid #D4A653;background:#faf6ee;font-size:9.5px;color:#444}}
footer{{position:absolute;left:18mm;right:18mm;bottom:12mm;font-size:7.5px;color:#777;border-top:1px solid #e6dcc8;padding-top:3mm}}</style></head><body>
<header><div class="b"><img src="{emb}"></div><div class="t">{html.escape(d['topic'])} · Checklist</div></header>
<main><h1>{html.escape(d['title'])}</h1><p class="l">{html.escape(d['desc'])}</p><ul>{items}</ul>
<p class="n">This checklist is general guidance and may not cover every situation. Please contact us for advice on your circumstances. Existing clients: share documents securely through the client portal. <b>Draft: awaiting approval by Phoenix Accountancy.</b></p></main>
<footer>{html.escape(legal)}</footer></body></html>"""
OG = f"""<html><head><style>{fonts} body{{margin:0;width:1200px;height:630px;background:radial-gradient(ellipse at 80% 40%,#1a1f27,#0B0E13 60%);font-family:I;color:#F3EFE6;position:relative;overflow:hidden}}
.b{{position:absolute;left:80px;top:70px;display:flex;gap:18px;align-items:center;color:#D4A653;font-family:Z;font-size:34px;letter-spacing:.16em}} .b img{{height:120px}} .b small{{display:block;font-size:13px;letter-spacing:.42em;margin-top:8px;border-top:1px solid #53432D;padding-top:8px}}
h1{{position:absolute;left:80px;bottom:110px;margin:0;font-family:C;font-weight:600;font-size:76px;line-height:1.05}} h1 span{{display:block;color:#D4A653}}
.l{{position:absolute;right:-80px;top:-40px;width:2px;height:800px;background:#D4A653;transform:rotate(28deg);opacity:.8}}
p{{position:absolute;left:80px;bottom:60px;margin:0;font-size:18px;color:#BDBAB4}}</style></head><body><div class="l"></div>
<div class="b"><img src="{emb}"></div><h1>Your Success.<span>Our Commitment.</span></h1><p>Accounting · Tax Advisory · Business Support · London</p></body></html>"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1200, "height": 630})
        tmp = ROOT / "tools/_tmp.html"
        for d in data["d"]:
            tmp.write_text(doc(d)); await pg.goto(f"file://{tmp}"); await pg.wait_for_timeout(300)
            out = S / d["file"]; out.parent.mkdir(parents=True, exist_ok=True)
            await pg.pdf(path=str(out), format="A4", print_background=True); print("pdf", out.name)
        tmp.write_text(OG); await pg.goto(f"file://{tmp}"); await pg.wait_for_timeout(400)
        await pg.screenshot(path=str(S / "assets/img/og-default.jpg"), type="jpeg", quality=86); tmp.unlink()
        await b.close()
asyncio.run(main())
