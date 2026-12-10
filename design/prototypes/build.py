"""Static Gate 3 prototypes (not part of the app). Run: python3 design/prototypes/build.py /tmp/menu-full.json
Writes design/prototypes/*.html that load photos from public/ and fonts from node_modules/."""
import json, sys, html, os
OUT = os.path.dirname(os.path.abspath(__file__))
data = json.load(open(sys.argv[1]))
R = '../..'  # repo root from this folder
T = {
 'tr': dict(dir='ltr', search='Yemek veya içecek ara…', illus='Temsili', illusLong='Temsili fotoğraf', note='Fotoğraflar temsilidir, restoranın kendi yemekleri değildir.', cats='Kategoriler', waiter='Garsona göster', waiterNote='Sipariş verirken bu adı gösterebilirsiniz.', credit='Fotoğraf', source='kaynak', results='sonuç', cancel='Vazgeç', concept='Konsept', back='Menü', allergen='Alerjen bilgisi henüz doğrulanmadı. Lütfen personele sorun.'),
 'en': dict(dir='ltr', search='Search food or drinks…', illus='Illustrative', illusLong='Illustrative photo', note='Photos are illustrative, not the restaurant’s own dishes.', cats='Categories', waiter='Show your waiter', waiterNote='Show this name when you order.', credit='Photo', source='source', results='results', cancel='Cancel', concept='Concept', back='Menu', allergen='Allergen information is not verified yet. Please ask staff.'),
 'ar': dict(dir='rtl', search='ابحث عن طبق أو مشروب…', illus='توضيحية', illusLong='صورة توضيحية', note='الصور توضيحية وليست من أطباق المطعم.', cats='الأقسام', waiter='أرِه للنادل', waiterNote='يمكنك إظهار هذا الاسم عند الطلب.', credit='تصوير', source='المصدر', results='نتائج', cancel='إلغاء', concept='نموذج', back='القائمة', allergen='معلومات مسببات الحساسية غير مؤكدة بعد. يرجى سؤال الموظفين.'),
}
def price(p, lang):
    pr = p['price']
    if not pr or not pr.get('amount'): return ''
    n = f"{pr['amount']:,}".replace(',', '.' if lang == 'tr' else ',')
    return f'₺{n}' if lang != 'ar' else f'{n} ₺'
CSS = f"""
@font-face{{font-family:Archivo;src:url({R}/node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2) format('woff2');font-weight:100 900;font-stretch:62% 125%}}
@font-face{{font-family:Archivo;src:url({R}/node_modules/@fontsource-variable/archivo/files/archivo-latin-ext-standard-normal.woff2) format('woff2');font-weight:100 900;font-stretch:62% 125%;unicode-range:U+0100-02AF,U+1E00-1EFF,U+20A0-20C0}}
@font-face{{font-family:Naskh;src:url({R}/node_modules/@fontsource-variable/noto-naskh-arabic/files/noto-naskh-arabic-arabic-wght-normal.woff2) format('woff2');font-weight:400 700}}
@font-face{{font-family:Alexandria;src:url({R}/node_modules/@fontsource-variable/alexandria/files/alexandria-arabic-wght-normal.woff2) format('woff2');font-weight:100 900}}
:root{{--ink:#0d0c0b;--surface:#181614;--surface2:#221f1c;--line:#2e2a26;--cream:#f4ecdf;--muted:#b3aa9e;--subtle:#8f877c;--brand:#e2231a;--brandtext:#ff5a4c}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{background:var(--ink);color:var(--cream);font-family:Archivo,system-ui,sans-serif;font-size:15px;-webkit-font-smoothing:antialiased}}
[dir=rtl] body,[dir=rtl] {{font-family:Naskh,Archivo,sans-serif}}
[dir=rtl] .h{{font-family:Alexandria,Archivo,sans-serif}}
a{{color:inherit;text-decoration:none}}
.top{{position:sticky;top:0;z-index:5;background:rgba(13,12,11,.96);border-bottom:1px solid var(--line)}}
.bar{{height:56px;display:flex;align-items:center;gap:8px;padding:0 8px 0 16px}}
[dir=rtl] .bar{{padding:0 16px 0 8px}}
.wm{{font-family:Archivo;font-weight:800;font-stretch:62%;font-size:20px;letter-spacing:.01em;line-height:1;direction:ltr}}
.wm small{{display:block;font-weight:600;font-stretch:100%;font-size:8.5px;letter-spacing:.42em;color:var(--muted);margin-top:4px}}
.wm i{{color:var(--brand);font-style:normal}}
.badge{{font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--brandtext);border:1px solid rgba(255,90,76,.6);padding:2px 4px}}
.sp{{flex:1}}
.ib{{width:44px;height:44px;display:grid;place-items:center;color:var(--muted)}}
.lang{{display:flex}} .lang a{{min-width:36px;height:44px;display:grid;place-items:center;font-family:Archivo;font-weight:700;font-size:13px;color:var(--muted)}}
.lang a.on{{color:var(--cream);box-shadow:inset 0 -2px var(--brand)}}
.search{{margin:14px 16px 0;height:48px;border-radius:12px;background:var(--surface);border:1px solid var(--line);display:flex;align-items:center;gap:10px;padding:0 14px;color:var(--subtle)}}
.grid{{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:14px 16px}}
.tile{{background:var(--surface);border-radius:14px;overflow:hidden;border:1px solid var(--line)}}
.tile .ph{{aspect-ratio:4/3}} .tile.wide{{grid-column:span 2}} .tile.wide .ph{{aspect-ratio:21/8}}
.tile b{{display:block;padding:10px 12px 12px;font-size:16px;font-weight:700}}
.ph{{position:relative;background:var(--surface2);overflow:hidden}} .ph img{{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(1.06) contrast(1.03)}}
.tag{{position:absolute;inset-inline-start:6px;bottom:6px;font-size:10px;font-weight:600;background:rgba(13,12,11,.78);color:var(--cream);padding:2px 6px;border-radius:6px}}
.note{{padding:0 16px;color:var(--subtle);font-size:12px;line-height:1.5}}
.pills{{display:flex;gap:8px;overflow-x:auto;padding:8px 16px 10px;scrollbar-width:none}}
.pill{{flex:none;height:36px;display:flex;align-items:center;gap:6px;padding:0 14px;border-radius:999px;border:1px solid var(--line);font-size:14px;font-weight:600;color:var(--muted);white-space:nowrap}}
.pill.on{{background:var(--brand);border-color:var(--brand);color:#fff}}
.pill.cat{{color:var(--cream);background:var(--surface2)}}
.title{{display:flex;align-items:center;gap:4px}} .title .h{{font-size:19px;font-weight:700}}
.sec{{padding:16px 16px 4px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}}
[dir=rtl] .sec{{letter-spacing:0;font-size:15px}}
.list{{display:grid;gap:10px;padding:0 16px}}
.card{{display:flex;gap:12px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px;min-height:128px}}
.card .tx{{flex:1;min-width:0;display:flex;flex-direction:column}}
.card .nm{{font-size:16px;font-weight:700;line-height:1.3}}
.card .orig{{font-size:12px;color:var(--subtle);margin-top:2px}}
.card .ds{{font-size:13px;color:var(--muted);line-height:1.4;margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}
.card .pr{{margin-top:auto;padding-top:8px;font-family:Archivo;font-weight:800;font-size:18px;color:var(--brandtext)}}
.card .ph{{width:104px;height:104px;border-radius:10px;flex:none}}
.card.nophoto{{min-height:0}}
.detail .ph{{aspect-ratio:4/3}}
.close{{position:absolute;top:12px;inset-inline-end:12px;width:40px;height:40px;border-radius:50%;background:rgba(13,12,11,.75);display:grid;place-items:center}}
.dbody{{padding:16px}}
.dbody .h{{font-size:24px;font-weight:700;line-height:1.2}}
.dprice{{display:inline-block;margin-top:10px;font-family:Archivo;font-weight:800;font-size:24px;color:#fff;background:var(--brand);padding:4px 12px;border-radius:8px}}
.dds{{margin-top:12px;color:var(--muted);line-height:1.55}}
.waiter{{margin-top:16px;background:var(--cream);color:var(--ink);border-radius:14px;padding:14px 16px}}
.waiter small{{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#b81c15}}
.waiter b{{display:block;font-size:22px;margin-top:4px}}
.fine{{margin-top:14px;font-size:12px;color:var(--subtle);line-height:1.5}}
.fine u{{text-underline-offset:2px}}
.sheetbg{{position:fixed;inset:0;background:rgba(0,0,0,.6)}}
.sheet{{position:fixed;left:0;right:0;bottom:0;background:var(--surface);border-radius:20px 20px 0 0;padding:8px 16px 24px;border-top:1px solid var(--line)}}
.grab{{width:40px;height:4px;border-radius:4px;background:var(--line);margin:4px auto 12px}}
.srow{{display:flex;align-items:center;gap:12px;height:60px;border-bottom:1px solid var(--line);font-size:16px;font-weight:600}}
.srow .ph{{width:48px;height:48px;border-radius:10px}}
.srow.on{{color:var(--brandtext)}}
.crumb{{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--brandtext);margin-bottom:2px}}
"""
ICON = {
 'search': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 'back': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m15 18-6-6 6-6"/></svg>',
 'x': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 'grid': '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
}
e = html.escape
def img(src, lang, cls='ph', tag=True, extra=''):
    if not src: return ''
    t = f'<span class="tag">{T[lang]["illus"]}</span>' if tag else ''
    return f'<div class="{cls}" {extra}><img src="{R}/public{src}" alt="">{t}</div>'
def langs(lang):
    return '<nav class="lang">' + ''.join(f'<a class="{"on" if l==lang else ""}">{s}</a>' for l, s in [('tr','TR'),('en','EN'),('ar','ع')]) + '</nav>'
def page(lang, body, title):
    return f'<!doctype html><html lang="{lang}" dir="{T[lang]["dir"]}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><style>{CSS}</style></head><body>{body}</body></html>'
def brandbar(lang):
    return f'<div class="bar"><div class="wm">THEONE<i>’</i>S<small>DIGITAL MENU</small></div><span class="badge">{T[lang]["concept"]}</span><span class="sp"></span><a class="ib">{ICON["search"]}</a>{langs(lang)}</div>'
def home(lang):
    tiles = ''.join(f'<a class="tile{" wide" if i==len(data)-1 and len(data)%2 else ""}">{img(g["image"].replace("-1600","-960") if g["image"] else None, lang)}<b class="h">{e(g["name"][lang])}</b></a>' for i, g in enumerate(data))
    body = f'<header class="top">{brandbar(lang)}</header><div class="search">{ICON["search"]}<span>{T[lang]["search"]}</span></div><div class="grid">{tiles}</div><p class="note">{T[lang]["note"]}</p>'
    return page(lang, body, 'home')
def card(p, lang, crumb=None):
    o = f'<span class="orig">{e(p["name"]["tr"])}</span>' if lang != 'tr' and p['name']['tr'] != p['name'][lang] else ''
    d = f'<span class="ds">{e(p["desc"][lang])}</span>' if p['desc'] else ''
    c = f'<span class="crumb">{e(crumb)}</span>' if crumb else ''
    ph = img(p['image'], lang) if p['image'] else ''
    return f'<a class="card{"" if ph else " nophoto"}"><span class="tx">{c}<span class="nm">{e(p["name"][lang])}</span>{o}{d}<span class="pr">{price(p, lang)}</span></span>{ph}</a>'
def category(lang, gid='breakfast', active=0):
    g = next(x for x in data if x['id'] == gid)
    pills = f'<a class="pill cat">{ICON["grid"]}{T[lang]["cats"]}</a>' + ''.join(f'<a class="pill{" on" if i==active else ""}">{e(s["name"][lang])}</a>' for i, s in enumerate(g['sections']))
    secs = ''.join(f'<h2 class="sec h">{e(s["name"][lang])}</h2><div class="list">{"".join(card(p, lang) for p in s["products"])}</div>' for s in g['sections'])
    bar = f'<div class="bar"><a class="ib" style="margin-inline-start:-12px">{ICON["back"] if lang!="ar" else ICON["back"].replace("m15 18-6-6 6-6","m9 18 6-6-6-6")}</a><h1 class="h" style="font-size:19px;font-weight:700">{e(g["name"][lang])}</h1><span class="sp"></span><a class="ib">{ICON["search"]}</a>{langs(lang)}</div>'
    return page(lang, f'<header class="top">{bar}<nav class="pills">{pills}</nav></header>{secs}<div style="height:40px"></div>', 'category')
def find(pid):
    for g in data:
        for s in g['sections']:
            for p in s['products']:
                if p['id'] == pid: return g, s, p
def detail(lang, pid):
    g, s, p = find(pid)
    o = f'<p style="color:var(--subtle);font-size:13px;margin-top:4px">{e(p["name"]["tr"])}</p>' if lang != 'tr' else ''
    big = p['image'].replace('-640', '-960')
    if not os.path.exists(os.path.join(OUT, R, 'public' + big)): big = p['image']
    credit = f'<p class="fine">{T[lang]["illusLong"]} · {T[lang]["credit"]}: {e(p["credit"])} · <u>{e(p["lic"])}</u> · <u>{T[lang]["source"]}</u></p>'
    body = f'<div class="detail"><div class="ph" style="aspect-ratio:4/3"><img src="{R}/public{big}" alt=""><span class="tag" style="font-size:11px">{T[lang]["illusLong"]}</span><a class="close">{ICON["x"]}</a></div><div class="dbody"><p class="crumb">{e(g["name"][lang])} · {e(s["name"][lang])}</p><h1 class="h">{e(p["name"][lang])}</h1>{o}<span class="dprice">{price(p, lang)}</span><p class="dds">{e(p["desc"][lang]) if p["desc"] else ""}</p><div class="waiter"><small>{T[lang]["waiter"]}</small><b>{e(p["name"]["tr"])}</b><p style="font-size:13px;margin-top:2px">{T[lang]["waiterNote"]}</p></div><p class="fine">{T[lang]["allergen"]}</p>{credit}</div></div>'
    return page(lang, body, 'detail')
def search(lang, q='tost'):
    hits = [(g, s, p) for g in data for s in g['sections'] for p in s['products'] if q in p['name']['tr'].lower() or q in p['name'][lang].lower()]
    bar = f'<div class="bar" style="gap:10px;padding:0 16px"><div class="search" style="margin:0;flex:1;height:42px;color:var(--cream)">{ICON["search"]}<span>{q}</span></div><a style="color:var(--muted);font-weight:600">{T[lang]["cancel"]}</a></div>'
    body = f'<header class="top">{bar}</header><p class="sec h">{len(hits)} {T[lang]["results"]}</p><div class="list">{"".join(card(p, lang, crumb=s["name"][lang]) for g, s, p in hits)}</div>'
    return page(lang, body, 'search')
def sheet(lang):
    rows = ''.join(f'<a class="srow{" on" if g["id"]=="breakfast" else ""}">{img(g["image"].replace("-1600","-480") if g["image"] else None, lang, tag=False)}<span class="h">{e(g["name"][lang])}</span></a>' for g in data)
    return page(lang, category(lang).split('<body>')[1].split('</body>')[0] + f'<div class="sheetbg"></div><div class="sheet"><div class="grab"></div><p class="sec h" style="padding:0 0 4px">{T[lang]["cats"]}</p>{rows}</div>', 'sheet')
files = {'home-tr': home('tr'), 'home-ar': home('ar'), 'home-en': home('en'), 'category-tr': category('tr'), 'category-ar': category('ar'), 'category-en': category('en'),
         'detail-tr': detail('tr', 'kasarli-tost'), 'detail-ar': detail('ar', 'kasarli-tost'), 'search-tr': search('tr'), 'categories-sheet-tr': sheet('tr')}
for k, v in files.items(): open(os.path.join(OUT, k + '.html'), 'w').write(v)
print(list(files))
