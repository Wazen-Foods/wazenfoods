# يبني صفحة balad-breakfast.html (في جذر الموقع) من template.html + البيانات في هذا الملف.
#   python3 _tools/balad_breakfast/build.py             <- يولّد ../../balad-breakfast.html
#   python3 _tools/balad_breakfast/build.py --preview   <- ويولّد أيضاً preview.html (صور وCSS وخط مضمّنة للمعاينة فقط)
# لا تعدّل balad-breakfast.html يدوياً: أي تعديل فيه يضيع عند إعادة البناء. عدّل هذا الملف أو template.html.
import json, base64, re, sys, urllib.parse, pathlib

HERE = pathlib.Path(__file__).parent          # _tools/balad_breakfast
ROOT = HERE.parent.parent                     # جذر الموقع
PHONE = "962797999094"

BOX = dict(id="box", name="بوكس البلد", price=10, serves=3)
BOX_CONTENTS = [  # (qty, item) — from claude/wazen-balad-breakfast-brief.md
    ("2", "ساندويش لبنة ومكدوس"),
    ("2", "ساندويش مفركة بطاطا حرة"),
    ("1", "ساندويش جبنة وزعتر أخضر ورق"),
    ("+", "ميني بان كيك بنكهة عربية: دبس التمر بالطحينية"),
    ("+", "ميني مفن بالزعتر"),
]
# (slug, name, price, description — inferred from the photos, owner to verify)
SANDWICHES = [
    ("mekdous", "ساندويش لبنة ومكدوس", 1.5, "لبنة · مكدوس · بندورة · مكوّن سرّي مقرمش"),
    ("mafraka", "ساندويش مفركة بطاطا حرة", 1.5, "مفركة بطاطا حرة · خس · صوص"),
    ("jebneh", "ساندويش جبنة وزعتر أخضر ورق", 1.5, "جبنة بيضاء · بندورة · زيتون أسود · زعتر أخضر ورق"),
]
assert len(SANDWICHES) == 3 and all(p == 1.5 for _, _, p, _ in SANDWICHES)
assert BOX["price"] == 10

def fmt(n): return ("%g" % n)

def wa(text): return f"https://wa.me/{PHONE}?text=" + urllib.parse.quote(text, safe="")

def item_msg(name, price, tomorrow=False):
    t = f"مرحباً وازن، بدي {'أحجز' if tomorrow else 'أطلب'} من فطور البلد:\n- {name} × 1 ({fmt(price)} د)\n"
    t += "الفرع: شفا بدران / شارع مكة\nالاستلام: من الفرع / توصيل\nالعنوان: \n"
    if tomorrow: t += "الموعد: بكرة الساعة: \n"
    t += "بدك مشروب مع الطلب؟ اكتبه هون: "
    return wa(t)

WA_ICON = ('<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.5-.3z"/></svg>')

contents = "\n".join(
    f'    <li><span class="q">{q}</span><span>{n}</span></li>' for q, n in BOX_CONTENTS)

cards = []
for slug, name, price, desc in SANDWICHES:
    cards.append(f'''   <article class="card">
    <div class="ph"><img src="assets/images/balad/{slug}.jpg" width="800" height="800" alt="{name} من وازن" loading="lazy" onerror="this.style.display='none'"></div>
    <div class="body"><h3>{name}</h3><p class="d">{desc}</p>
     <div class="foot"><span class="p">{fmt(price)} <small>د</small></span>
      <a class="btn btn-primary" href="{item_msg(name, price)}" aria-label="اطلب {name} عبر واتساب">{WA_ICON}اطلب الآن</a></div>
    </div>
   </article>''')

# Other breakfast boxes — menu prices from Wazen-Menu-2.pdf; Nov offers (until 30 Nov) from claude/wazen-jumaa-wazen-offers.md
# (name, contents, serves, menu_price, offer_price or None)
BOX_IMG = {"بوكس الأنتيم": "intim", "بوكس أصحاب": "ashab", "بوكس رواق": "rawaq", "بوكس دلال": "dalal", "بوكس النشامى": "nashama"}
MORE_BOXES = [
    ("بوكس الأنتيم", "2 لفة بيض وهاش · 2 مفن بيض · 2 هاش براون · 4 بان كيك", "يكفي شخصين", 6.9, 5),
    ("بوكس أصحاب", "4 توست منوّع (أومليت، حلوم، قشقوان، تيركي وجبنة) · 3 هاش براون · 4 بان كيك · 3 قهوة", "", 8.9, None),
    ("بوكس رواق", "3 لفات بيض وهاش · 3 قطع كاساديا · 3 هاش براون · 4 بان كيك · 3 قهوة", "", 8.9, None),
    ("بوكس دلال", "مفن بيض · لفة بيض وهاش · توست حلوم · 3 قطع كاساديا · هاش براون · 4 بان كيك · 4 قهوة", "", 10.9, None),
    ("بوكس النشامى", "8 توست تيركي · 10 ميني راب · 10 ميني بان كيك مع ديب شوكولاتة · 5 هاش براون · 5 ميني مفن حلو", "يكفي 3 أشخاص", 12, 8),
]
def other_msg(name):
    return wa(f"مرحباً وازن، بدي أطلب {name} (من صفحة فطور البلد).\nالفرع: شفا بدران / شارع مكة\nالاستلام: من الفرع / توصيل\nالعنوان: ")
mcards = []
for name, desc, serves, reg, off in MORE_BOXES:
    if off:
        price = (f'<div class="pr off-deal"><span class="now">{fmt(off)} د</span><s><span class="vh">بدلاً من </span>{fmt(reg)} د</s></div>'
                 f'<span class="deal off-deal">عرض حتى 30 نوفمبر</span>'
                 f'<div class="pr off-reg"><span class="now">{fmt(reg)} د</span></div>')
    else:
        price = f'<div class="pr"><span class="now">{fmt(reg)} د</span></div>'
    img = BOX_IMG[name]
    mcards.append(f'''   <article class="mbox"><div class="mph"><img src="assets/images/balad/box-{img}.jpg" width="600" height="600" alt="{name} من وازن" loading="lazy" onerror="this.style.display='none'"></div><div class="mbody"><h3>{name}</h3>{f'<span class="serves">{serves}</span>' if serves else ''}<p class="d">{desc}</p>{price}
    <a class="btn btn-teal" href="{other_msg(name)}" aria-label="اطلب {name} عبر واتساب">{WA_ICON}اطلب</a></div></article>''')
more_html = f'''<section id="more" aria-labelledby="more-h" style="padding-bottom:28px">
 <div class="wrap">
  <div class="sec-head"><h2 id="more-h">بدك تجرب غيره؟</h2><p>تصفّح بوكسات الفطور الثانية من وازن.</p></div>
  <div class="more-strip" tabindex="0" role="region" aria-label="بوكسات الفطور الثانية، مرّر لرؤية المزيد">
{chr(10).join(mcards)}
  </div>
 </div>
</section>

<section id="menus" aria-labelledby="menus-h" style="padding-top:12px">
 <div class="wrap">
  <div class="sec-head"><h2 id="menus-h">شوف المنيو كامل</h2><p>فطور، برغر، سلطات وبوكسات اللمّة. اختار فرعك.</p></div>
  <div class="menu-cards">
   <a class="mcard" href="https://wazenfoods.com/menu.html"><span class="mt">منيو الشفا</span><span class="ms">فرع شفا بدران · جلسات وقائمة كاملة</span><span class="btn btn-teal">تصفّح المنيو</span></a>
   <a class="mcard" href="https://wazenfoods.com/meccah_street_menu.html"><span class="mt">منيو شارع مكة</span><span class="ms">فرع شارع مكة · استلام وتوصيل</span><span class="btn btn-teal">تصفّح المنيو</span></a>
  </div>
 </div>
</section>'''
gen_wa = wa("مرحباً وازن، بدي أطلب من فطور البلد:\n")

share = "https://wa.me/?text=" + urllib.parse.quote("شو رأيك نفطر سوا؟ فطور البلد من وازن 😋\nhttps://wazenfoods.com/balad-breakfast.html", safe="")

html = (HERE / "template.html").read_text(encoding="utf-8")
rep = {
    "BOX_PRICE": fmt(BOX["price"]), "SAND_PRICE": fmt(1.5),
    "BOX_WA": item_msg(BOX["name"], BOX["price"]),
    "BOX_TMRW_WA": item_msg(BOX["name"], BOX["price"], tomorrow=True),
    "BOX_CONTENTS": contents, "CARDS": "\n".join(cards), "MORE": more_html, "GEN_WA": gen_wa,
    "WA_ICON": WA_ICON, "SHARE_WA": share,
}
for k, v in rep.items(): html = html.replace(f"%%{k}%%", v)
assert "%%" not in html, re.findall(r"%%\w+%%", html)
(ROOT / "balad-breakfast.html").write_text(html, encoding="utf-8")
print("ok", ROOT / "balad-breakfast.html", len(html))

# ---- معاينة اختيارية: ملف واحد قائم بذاته (للمراجعة قبل الرفع فقط، لا يُرفع)
if "--preview" in sys.argv:
    MIME = {".jpg": "image/jpeg", ".png": "image/png"}
    def inline_img(m):
        p = ROOT / m.group(1)
        if not p.exists(): return m.group(0)
        return 'src="data:%s;base64,%s"' % (MIME[p.suffix], base64.b64encode(p.read_bytes()).decode())
    prev = re.sub(r'src="(assets/images/[^"]+)"', inline_img, html).replace(' loading="lazy"', "")
    css = (ROOT / "assets/css/balad-breakfast.css").read_text(encoding="utf-8")
    font = ROOT / "assets/fonts/HekayaFF-Light.ttf"
    css = css.replace("url(../fonts/HekayaFF-Light.ttf)", "url(data:font/ttf;base64," + base64.b64encode(font.read_bytes()).decode() + ")")
    js = (ROOT / "assets/js/balad-breakfast.js").read_text(encoding="utf-8")
    prev = prev.replace('<link rel="stylesheet" href="assets/css/balad-breakfast.css">', "<style>" + css + "</style>")
    prev = prev.replace('<script src="assets/js/balad-breakfast.js"></script>', "<script>" + js + "</script>")
    (HERE / "preview.html").write_text(prev, encoding="utf-8")
    print("preview", HERE / "preview.html", len(prev))
