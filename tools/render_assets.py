"""Render the placeholder lending criteria sheet PDF and the social share image.
Run from the project root: python3 tools/render_assets.py   (then node build.mjs)"""
import asyncio, json, pathlib, subprocess, html
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
S = ROOT / "src/static"; F = S / "assets/fonts"
d = json.loads(subprocess.check_output(["node", "-e", "import('./src/config.mjs').then(m=>console.log(JSON.stringify({p:m.products.map(x=>x.name),c:m.compliance,s:m.site})))"], cwd=ROOT))
fonts = f"""@font-face{{font-family:C;font-weight:600;src:url('file://{F}/cormorant-garamond-latin-600-normal.woff2')}}
@font-face{{font-family:I;font-weight:100 900;src:url('file://{F}/inter-latin-wght-normal.woff2')}}"""
logo = f"file://{S}/assets/img/brand/phoenix-logo-dark-bg.svg"
rows = "".join(f"<tr><td>{html.escape(p)}</td><td>£[X] – £[Y]</td><td>[X]%</td><td>[X]–[Y] months</td><td>[X]% pm</td></tr>" for p in d["p"])
SHEET = f"""<html><head><style>{fonts} @page{{size:A4;margin:0}} body{{margin:0;width:210mm;height:297mm;font-family:I;color:#1c1f24;position:relative}}
header{{background:#0B0E13;padding:12mm 18mm 10mm;border-bottom:2px solid #D4A653;display:flex;justify-content:space-between;align-items:flex-end}} header img{{height:20mm}}
.t{{font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:#D4A653}} main{{padding:12mm 18mm}} h1{{font-family:C;font-weight:600;font-size:32px;margin:0 0 2mm}}
.ph{{display:inline-block;border:1px dashed #9a7a3d;color:#7a5f2c;font-size:8px;letter-spacing:.16em;padding:3px 7px;text-transform:uppercase;margin:2mm 0 8mm}}
table{{width:100%;border-collapse:collapse;font-size:10px}} th,td{{text-align:left;padding:7px 6px;border-bottom:1px solid #e6dcc8}} th{{font-size:7.5px;letter-spacing:.14em;text-transform:uppercase;color:#666;font-weight:600}} td:first-child{{font-family:C;font-size:14px;font-weight:600}}
footer{{position:absolute;left:18mm;right:18mm;bottom:12mm;font-size:7.5px;line-height:1.6;color:#555;border-top:1px solid #e6dcc8;padding-top:3mm}}</style></head><body>
<header><img src="{logo}"><div class="t">Lending criteria · For intermediary use</div></header>
<main><h1>Lending criteria summary</h1><span class="ph">Placeholder document: figures to be confirmed</span>
<table><tr><th>Product</th><th>Loan size</th><th>Max LTV</th><th>Term</th><th>Rates from</th></tr>{rows}</table>
<p style="font-size:10px;margin-top:8mm">Enquiries: {html.escape(d['s']['email']['display'])} · {html.escape(d['s']['phone']['display'])} · phoenix-capital.uk</p></main>
<footer>{html.escape(d['c']['businessPurpose'])} {html.escape(d['c']['risk'])}<br>{html.escape(d['c']['legalLine'])}</footer></body></html>"""
OG = f"""<html><head><style>{fonts} body{{margin:0;width:1200px;height:630px;background:radial-gradient(ellipse at 80% 40%,#1a1f27,#0B0E13 60%);font-family:I;color:#F3EFE6;position:relative;overflow:hidden}}
img{{position:absolute;left:80px;top:60px;height:130px}} h1{{position:absolute;left:80px;bottom:110px;margin:0;font-family:C;font-weight:600;font-size:74px;line-height:1.05}} h1 span{{display:block;color:#D4A653}}
.l{{position:absolute;right:-60px;top:-40px;width:2px;height:800px;background:#D4A653;transform:rotate(28deg);opacity:.8}} p{{position:absolute;left:80px;bottom:60px;margin:0;font-size:18px;color:#BDBAB4}}</style></head>
<body><div class="l"></div><img src="{logo}"><h1>Decisive capital<span>for property and business.</span></h1><p>Bridging · Refurbishment · Development · Auction · Commercial · Business loans</p></body></html>"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1200, "height": 630}); tmp = ROOT / "tools/_tmp.html"
        tmp.write_text(SHEET); await pg.goto(f"file://{tmp}"); await pg.wait_for_timeout(400)
        (S / "assets/docs").mkdir(parents=True, exist_ok=True)
        await pg.pdf(path=str(S / "assets/docs/phoenix-capital-criteria-sheet.pdf"), format="A4", print_background=True)
        tmp.write_text(OG); await pg.goto(f"file://{tmp}"); await pg.wait_for_timeout(400)
        await pg.screenshot(path=str(S / "assets/img/og-default.jpg"), type="jpeg", quality=86); tmp.unlink(); await b.close()
asyncio.run(main()); print("rendered criteria sheet and og image")
