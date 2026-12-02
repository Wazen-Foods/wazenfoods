#!/usr/bin/env python3
"""فاحص الموقع: يتأكد أن كل مسار محلي مذكور في الصفحات والـCSS موجود فعلاً،
ويعرض الأصناف التي بلا صور، والملفات التي لا يستخدمها أي شيء.

التشغيل (من أي مكان):   python3 -I _tools/check_site.py
يرجع رقم خروج 1 إذا وُجد مسار مكسور (الأصناف بلا صور والملفات غير المستخدمة مجرد تنبيه).
"""
import json, pathlib, re, sys
from urllib.parse import unquote

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKIP_DIRS = {"_tools", "docs", ".git"}
# مراجع اختيارية متعمَّدة (الصفحة تعمل بدونها) — أضف هنا أي مسار تريد أن يتجاهله الفاحص
OPTIONAL_REFS = set()
IGNORED_PREFIX = ("http:", "https:", "tel:", "mailto:", "data:", "javascript:", "#", "//", "%%")
OWN_DOMAIN = "https://wazenfoods.com"     # الروابط المطلقة لموقعنا تُفحص أيضاً كأنها مسارات محلية


def files(*suffixes):
    for p in sorted(ROOT.rglob("*")):
        if p.is_file() and p.suffix.lower() in suffixes and not (set(p.relative_to(ROOT).parts) & SKIP_DIRS):
            yield p


def local_refs(text, kind):
    if kind == "html":
        pats = [r'(?:src|href|data-src)\s*=\s*["\']([^"\']+)["\']', r'url\(\s*["\']?([^)"\']+)["\']?\s*\)',
                r'content\s*=\s*["\'](https://wazenfoods\.com[^"\']*)["\']']
    else:
        pats = [r'url\(\s*["\']?([^)"\']+)["\']?\s*\)']
    text = re.sub(r"data:[a-z/+.-]+;base64,[A-Za-z0-9+/=]+", "data:", text)       # لا تفحص الصور المضمّنة
    for pat in pats:
        for m in re.finditer(pat, text):
            ref = m.group(1).strip()
            if ref.startswith(OWN_DOMAIN):
                ref = ref[len(OWN_DOMAIN):] or "/"
            if ref and not ref.startswith(IGNORED_PREFIX):
                yield ref


referenced, broken = set(), []
for page in files(".html", ".css"):
    text = page.read_text(encoding="utf-8", errors="ignore")
    for ref in local_refs(text, "html" if page.suffix == ".html" else "css"):
        path = unquote(ref.split("#")[0].split("?")[0])
        if not path:
            continue
        target = (ROOT / path.lstrip("/")) if path.startswith("/") else (page.parent / path)
        try:
            rel = target.resolve().relative_to(ROOT).as_posix()
        except ValueError:
            broken.append((page.relative_to(ROOT).as_posix(), ref, "خارج مجلد الموقع"))
            continue
        referenced.add(rel)
        if rel in OPTIONAL_REFS:
            continue
        if target.is_dir():
            if not (target / "index.html").exists():
                broken.append((page.relative_to(ROOT).as_posix(), ref, "مجلد بلا index.html"))
        elif not target.exists():
            broken.append((page.relative_to(ROOT).as_posix(), ref, "غير موجود"))

# ---- صفحات المنيو: الإعدادات داخل window.WAZEN_MENU في الصفحة، والصور تُشتق من ملف JSON
MENU_PAGES = ["menu.html", "meccah_street_menu.html"]
no_photo, no_full = [], []
for page in MENU_PAGES:
    html = (ROOT / page).read_text(encoding="utf-8")
    page_refs = set(re.findall(r'["\'](assets/[^"\'<>]+\.(?:jpg|png|json))["\']', html))   # كل المسارات المكتوبة في إعدادات الصفحة
    for rel in sorted(page_refs):
        referenced.add(rel)
        referenced.add(rel.replace("assets/images/menu/", "assets/images/menu-full/"))   # نافذة التكبير
        if not (ROOT / rel).exists():
            broken.append((page, rel, "غير موجود"))
    m_data = re.search(r'data:\s*"([^"]+)"', html)
    m_base = re.search(r'imgBase:\s*"([^"]+)"', html)
    if not (m_data and m_base):
        broken.append((page, "window.WAZEN_MENU", "لا يوجد data أو imgBase"))
        continue
    overrides = dict(re.findall(r'"([^"]+/[^"]+)":\s*"(assets/[^"]+)"', html))
    for s in json.loads((ROOT / m_data.group(1)).read_text(encoding="utf-8"))["sections"]:
        for it in s["items"]:
            key = f'{s["title"]["en"]}/{it["name"]["en"]}'
            rel = overrides.get(key) or f'{m_base.group(1)}{key}.jpg'
            referenced.add(rel)
            full = rel.replace("assets/images/menu/", "assets/images/menu-full/")
            referenced.add(full)
            if not (ROOT / rel).exists():
                no_photo.append(f"{page}: {key}")
            elif not (ROOT / full).exists():
                no_full.append(f"{page}: {key}")
for rel in ("assets/js/menu-app.js", "assets/css/menu-app.css", "assets/images/common/wazen-logo.png"):
    referenced.add(rel)
    if not (ROOT / rel).exists():
        broken.append(("menu pages", rel, "غير موجود"))

# ---- ملفات داخل assets لا يشير إليها أحد
unused = [p.relative_to(ROOT).as_posix() for p in sorted((ROOT / "assets").rglob("*"))
          if p.is_file() and p.relative_to(ROOT).as_posix() not in referenced]

print(f"الصفحات والأنماط المفحوصة: {sum(1 for _ in files('.html', '.css'))}")
print(f"\n❌ مسارات مكسورة: {len(broken)}")
for page, ref, why in broken:
    print(f"   {page}  ->  {ref}   ({why})")
print(f"\nℹ️  أصناف في المنيو بلا صورة (تظهر صورة placeholder): {len(no_photo)}")
for x in no_photo:
    print("   ", x)
print(f"\nℹ️  أصناف صورتها موجودة لكن بلا نسخة كبيرة في menu-full (نافذة التكبير تستخدم الصغيرة): {len(no_full)}")
for x in no_full:
    print("   ", x)
print(f"\nℹ️  ملفات داخل assets لا يستخدمها أي شيء: {len(unused)}")
for x in unused:
    print("   ", x)
sys.exit(1 if broken else 0)
