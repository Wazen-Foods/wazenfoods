# موقع وازن — wazenfoods.com

موقع ثابت (HTML/CSS/JS بدون أي أدوات بناء لمعظم الصفحات). كل شيء يُرفع كما هو إلى الاستضافة، والنطاق في ملف `CNAME`.

## هيكل المجلدات

```
Wazen_Site/
├── index.html                  الصفحة الرئيسية
├── branches.html               صفحة الفروع
├── menu.html                   منيو فرع شفا بدران
├── meccah_street_menu.html     منيو فرع شارع مكة
├── balad-breakfast.html        فطور البلد  ← مولَّدة تلقائياً، لا تُعدَّل يدوياً
├── breakfast.html              ┐
├── paper_menu.html             ├ صفحات محوَّلة من ملفات PDF (لا تُعدَّل يدوياً)
├── subscriptions.html          ┘
├── meccah_street_menu.pdf      نسخة PDF من منيو شارع مكة
├── NovemberOffers/             صفحة العروض (index.html + images + fonts) — مستقلة بذاتها
├── CNAME
│
├── assets/
│   ├── css/    home.css · balad-breakfast.css · menu.css · branches.css
│   ├── js/     home.js · balad-breakfast.js · menu.js
│   ├── data/   menu.json · meccah_street_menu.json      ← أصناف المنيو وأسعارها
│   ├── fonts/  HekayaFF-Light.ttf (الرئيسية وفطور البلد) · FFHekaya-Light.ttf (المنيو والفروع)
│   └── images/
│       ├── common/   الشعار، الأيقونة، placeholder، أيقونة الخريطة
│       ├── home/     صور الصفحة الرئيسية
│       ├── balad/    صور صفحة فطور البلد
│       └── menu/<القسم>/<الصنف>.jpg    صور أصناف المنيو
│
├── _tools/
│   ├── balad_breakfast/   build.py + template.html (مصدر صفحة فطور البلد)
│   └── check_site.py      فاحص الروابط والصور
└── docs/                  ملاحظات الصفحات (الرئيسية، صفحة العروض)
```

> اسم أي صفحة عامة لم يتغير، فكل الروابط المنشورة (إنستغرام، QR، واتساب) ما زالت تعمل.

## أين أعدّل؟

| أريد أن… | الملف |
|---|---|
| أغيّر سعر صنف أو اسمه أو وصفه، أو أضيف/أحذف صنفاً | `assets/data/menu.json` (شفا بدران) أو `assets/data/meccah_street_menu.json` (شارع مكة) |
| أضيف صورة لصنف | أنشئ `assets/images/menu/<اسم القسم>/<اسم الصنف>.jpg` — الاسمان **بالإنجليزية كما هما حرفياً في ملف JSON**، والامتداد `jpg` بحروف صغيرة. الصنف بلا صورة تظهر له صورة `placeholder` تلقائياً |
| أضيف قسماً جديداً للمنيو | أضفه في ملف JSON، وأنشئ مجلداً بنفس اسمه الإنجليزي داخل `assets/images/menu/` |
| أغيّر تصميم صفحة المنيو | `assets/css/menu.css` (التصميم) و`assets/js/menu.js` (طريقة العرض، مشتركة بين المنيوين). كل صفحة منيو تحدد ملف بياناتها وعنوانها في وسوم `data-*` داخل `<body>` |
| أغيّر تاريخ انتهاء بنر العروض في الرئيسية أو أُظهر/أخفي بنر فطور البلد | `assets/js/home.js` (`END` و`BALAD_READY`) |
| أغيّر ألوان أو تنسيق الرئيسية | `assets/css/home.css` (والنص في `index.html`) |
| أغيّر بوكسات/أسعار/وصف فطور البلد | `_tools/balad_breakfast/build.py` ثم شغّل `python3 _tools/balad_breakfast/build.py` فتُولَّد `balad-breakfast.html` |
| أغيّر نص أو تصميم صفحة فطور البلد | `_tools/balad_breakfast/template.html` و`assets/css/balad-breakfast.css`، ثم أعد التوليد كما فوق. تاريخ انتهاء عروض نوفمبر داخل الصفحة في `assets/js/balad-breakfast.js` ونص «عرض حتى 30 نوفمبر» في `build.py` |
| أعدّل صفحة العروض | `NovemberOffers/index.html` مباشرة، وتفاصيلها في `docs/november-offers.md` |
| أعدّل صفحة محوَّلة من PDF (`breakfast` / `paper_menu` / `subscriptions`) | لا يمكن يدوياً: عدّل ملف PDF الأصلي ثم أعد تحويله بأداة pdf2htmlEX واستبدل الصفحة |
| أغيّر الفروع أو أوقات الدوام | `branches.html` |

## قبل الرفع

```
python3 -I _tools/check_site.py
```

يتأكد أن كل صورة وCSS وخط وملف بيانات مذكور في الصفحات موجود فعلاً، ويعرض الأصناف التي بلا صور والملفات التي لا يستخدمها أحد. إذا كان عدد «المسارات المكسورة» صفراً فالموقع سليم.

## ملاحظات

- الاستضافة حساسة لحالة الأحرف: `Latte.JPG` غير `Latte.jpg`. اكتب أسماء الصور كما في JSON تماماً.
- المسارات في الصفحات نسبية، فيمكن فتح الموقع محلياً (مثلاً `python3 -m http.server` من هذا المجلد) ومعاينته قبل الرفع.
- مجلدا `_tools` و`docs` للتطوير فقط ولا تحتاجهما الصفحات؛ يمكن عدم رفعهما.
