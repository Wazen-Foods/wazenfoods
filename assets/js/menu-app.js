/* وازن — تطبيق المنيو مع سلة واتساب (menu-app.js)
   الإعدادات الخاصة بكل فرع موجودة في ملف الـ HTML داخل window.WAZEN_MENU */
(function () {
  "use strict";
  var C = window.WAZEN_MENU, lang = "ar", DATA = [], INDEX = {}, cart = {}, mealFlags = {}, form = { mode: "pickup", address: "", notes: "" }, query = "";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var T = {
    ar: { title: "منيو وازن", branch: "فرع ", lang: "English", home: "الرئيسية", search: "دوّر على صنف…", popular: "الأكثر طلباً", popSub: "اللي بيطلبوه زباينّا أكثر شي",
      price: "", sandwich: "ساندويش", meal: "وجبة", "Wazen Meal": "وجبة وازن", small: "صغير", medium: "متوسط", large: "كبير", litre: "لتر", "with Ice Cream": "مع بوظة",
      cur: " د", add: "أضف ", toCart: " للسلة", added: "انضاف للسلة", isNew: "جديد", offer: "عرض", insteadOf: "بدلاً من ", offerNote: "عرض جمعة وازن · للطلب المباشر · يومياً حتى 5 ديسمبر",
      wmTitle: "وجبة وازن:", wmText: " حوّل أي وجبة لوجبة وازن بإضافة 1.25 د. بتضيف سلطة، وبتبدّل البطاطا المقلية بودجز مشوي أو خضار سوتيه، والمشروب الغازي بعصير برتقال أو ليموناضة.",
      mkMealAdd: "حوّلها لوجبة", mkMealDesc: "بتضيف: قهوة سوداء + هاش براون", mealTag: "وجبة (قهوة سوداء + هاش براون)", save: "وقّر ",
      empty: "ما لقينا صنف بهالاسم. جرّب كلمة ثانية.", cart: "سلتك", viewCart: "شوف السلة", wa: "اطلب عبر واتساب", call: "اتصل", close: "إغلاق",
      cartEmpty: "السلة فاضية. اضغط + على أي صنف.", total: "المجموع", fee: "تُضاف أجور التوصيل حسب المنطقة.", feePick: "الاستلام من فرع ", how: "كيف بدك طلبك؟", pickup: "استلام من الفرع", delivery: "توصيل",
      address: "عنوان التوصيل", addressPh: "المنطقة، الشارع، أقرب معلم", notes: "ملاحظات (اختياري)", notesPh: "بدون بصل، حار، وقت الاستلام…", needAddr: "اكتب عنوان التوصيل.",
      send: "ابعث الطلب على واتساب", clear: "فضّي السلة", less: "أنقص ", more: "زِد ", mkMeal: "خليها وجبة", mkWazen: "خليها وجبة وازن", missing: "ناقصك شي؟", addBtn: "أضف",
      boxTitle: "جمعة؟ البوكس أوفر", days: "باقي {n} يوم", lastDay: "آخر يوم", promo: "جمعة وازن:", promoTxt: " عروض يومياً حتى 5 ديسمبر · ", promoGo: "شوف كل العروض",
      promoExt: "العروض ممدّدة حتى 5 ديسمبر", promoExtBtn: "شوفها ←", ltoPill: "لفترة محدودة", dealWord: "خصم", share: "نسخ رابط الصنف", copied: "اننسخ الرابط", zoomHint: "قرّب الصورة بإصبعين", spicy: "حار", healthy: "صحي", review: "راجع طلبك وأرسله", itemsN: "أصناف", searchLbl: "بحث",
      items: "أصناف" },
    en: { title: "Wazen Menu", branch: "", lang: "العربية", home: "Home", search: "Search the menu…", popular: "Most ordered", popSub: "What our guests order most",
      price: "", sandwich: "Sandwich", meal: "Meal", "Wazen Meal": "Wazen Meal", small: "Small", medium: "Medium", large: "Large", litre: "Litre", "with Ice Cream": "With ice cream",
      cur: " JD", add: "Add ", toCart: " to cart", added: "Added to cart", isNew: "New", offer: "Offer", insteadOf: "instead of ", offerNote: "Jumaa Wazen offer · direct orders only · daily until December 5",
      wmTitle: "Wazen Meal:", wmText: " turn any meal into a Wazen Meal for an extra 1.25 JD. Add a salad, replace fries with grilled wedges or sautéed veggies, and replace the soft drink with orange juice or lemonade.",
      mkMealAdd: "Make it a meal", mkMealDesc: "Adds: black coffee + hash browns", mealTag: "Meal (black coffee + hash browns)", save: "Save ",
      empty: "No items match. Try another word.", cart: "Your cart", viewCart: "View cart", wa: "Order on WhatsApp", call: "Call", close: "Close",
      cartEmpty: "Your cart is empty. Tap + on any item.", total: "Total", fee: "Delivery fee is added depending on your area.", feePick: "Pickup from ", how: "How would you like your order?", pickup: "Pickup", delivery: "Delivery",
      address: "Delivery address", addressPh: "Area, street, nearest landmark", notes: "Notes (optional)", notesPh: "No onions, spicy, pickup time…", needAddr: "Please enter the delivery address.",
      send: "Send order on WhatsApp", clear: "Empty cart", less: "Less ", more: "More ", mkMeal: "Make it a meal", mkWazen: "Make it a Wazen Meal", missing: "Anything missing?", addBtn: "Add",
      boxTitle: "Sharing? The box is better value", days: "{n} days left", lastDay: "Last day", promo: "Jumaa Wazen:", promoTxt: " daily offers until December 5 · ", promoGo: "See all offers",
      promoExt: "By popular request, we extended the offers until December 5!", promoExtBtn: "Tap here to see the offers ←",
      items: "items", ltoPill: "Limited time", dealWord: "OFF", share: "Copy item link", copied: "Link copied", zoomHint: "Pinch to zoom", spicy: "Spicy", healthy: "Healthy", review: "Review & send", itemsN: "items", searchLbl: "Search" }
  };
  function track(name, params) {
    try { params = params || {}; if (window.gtag) window.gtag("event", name, params); (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, params)); } catch (e) {}
  }
  function t(k) { return T[lang][k] != null ? T[lang][k] : k; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function num(n) { return String(Math.round(n * 100) / 100); }
  function money(n, l) { return num(n) + T[l || lang].cur; }
  function ltoOn() { return !!(C.lto && Date.now() <= new Date(C.lto.end + "T23:59:59+03:00").getTime()); }
  function offersOn() { return Date.now() <= new Date(C.offersEnd + "T23:59:59+03:00").getTime(); }
  function slug(s) { return s.replace(/[^a-zA-Z0-9]+/g, "-"); }

  /* ---------- البيانات ---------- */
  function build(raw) {
    var on = offersOn();
    DATA = raw.sections.map(function (s) {
      var en = s.title.en, ov = (C.sectionTitles || {})[en] || {};
      return { id: en, title: { ar: ov.ar || s.title.ar, en: ov.en || en }, note: s.note || null, items: s.items.map(function (i) { return { src: i, tag: i.new ? "new" : null }; }) };
    });
    if (ltoOn()) {
      var L = C.lto;
      DATA.push({ id: L.id, lto: true, title: L.title, note: null, items: L.items.map(function (x) {
        var pr = {}; pr.price = String(x.price);
        return { src: { name: x.name, description: x.desc, prices: pr }, tag: "new", img: x.img || "assets/images/menu/Balad/none.jpg" };
      }) });
    }
    (C.extras || []).forEach(function (x) {
      if (x.enabled === false) return;
      var sec = DATA.filter(function (s) { return s.id === x.section; })[0]; if (!sec) return;
      var it = { src: x.item, tag: x.tag, img: x.img };
      if (x.first) sec.items.unshift(it); else sec.items.push(it);
    });
    if (C.sectionOrder) DATA.sort(function (a, b) { var x = C.sectionOrder.indexOf(a.id), y = C.sectionOrder.indexOf(b.id); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y); });
    INDEX = {};
    DATA.forEach(function (sec) {
      sec.items = sec.items.map(function (w) {
        var i = w.src, id = sec.id + "/" + i.name.en, prices = [];
        Object.keys(i.prices).forEach(function (k) { var v = parseFloat(i.prices[k]); if (!isNaN(v)) prices.push({ k: k, v: v }); });
        var item = { id: id, sec: sec.id, name: i.name, desc: i.description || {}, prices: prices, tag: w.tag,
          feature: !!(C.featured && C.featured.indexOf(id) > -1), healthy: !!((C.healthySecs && C.healthySecs.indexOf(sec.id) > -1) || (C.healthyIds && C.healthyIds.indexOf(id) > -1)), spicy: !!(C.spicyIds && C.spicyIds.indexOf(id) > -1),
          img: (C.imgOverrides && C.imgOverrides[id]) || w.img || (C.imgBase + sec.id + "/" + i.name.en + ".jpg") };
        if (on && C.offers && C.offers[id] != null && prices.length === 1) { item.was = prices[0].v; prices[0].v = C.offers[id]; }
        INDEX[id] = item; return item;
      });
    });
  }
  function priceOf(id, k) { var it = INDEX[id]; if (!it) return null; var p = it.prices.filter(function (x) { return x.k === k; })[0]; return p ? p.v : null; }

  /* ---------- السلة ---------- */
  function loadCart() {
    try { var s = JSON.parse(store.get(C.storageKey) || "{}"); cart = s.cart || {}; mealFlags = s.mealFlags || {}; form = s.form || form; } catch (e) { cart = {}; mealFlags = {}; }
    Object.keys(cart).forEach(function (key) { var p = key.split("||"); if (priceOf(p[0], p[1]) == null || !(cart[key] > 0)) delete cart[key]; });
    Object.keys(mealFlags).forEach(function (key) { if (!(cart[key] > 0)) delete mealFlags[key]; });
  }
  function save() { store.set(C.storageKey, JSON.stringify({ cart: cart, mealFlags: mealFlags, form: form })); }
  function mealUpgradable(id) { return !!(C.mealUpgrade && C.mealUpgrade.ids && C.mealUpgrade.ids.indexOf(id) > -1); }
  function lines() {
    return Object.keys(cart).map(function (key) {
      var p = key.split("||"), it = INDEX[p[0]], v = priceOf(p[0], p[1]), qty = cart[key];
      var mealOn = !!mealFlags[key] && mealUpgradable(p[0]), mealAdd = mealOn ? (C.mealUpgrade.price || 0) : 0;
      return { key: key, it: it, k: p[1], qty: qty, unit: v, mealOn: mealOn, mealAdd: mealAdd, sum: (v + mealAdd) * qty };
    });
  }
  function totals() { var q = 0, s = 0; lines().forEach(function (l) { q += l.qty; s += l.sum; }); return { qty: q, sum: Math.round(s * 100) / 100 }; }
  function change(key, d) { cart[key] = (cart[key] || 0) + d; if (cart[key] <= 0) { delete cart[key]; delete mealFlags[key]; } save(); sync(); }
  function vLabel(k) { return k === "price" ? "" : t(k); }
  function message() {
    var L = T.ar, out = ["مرحباً وازن، بدي أطلب من فرع " + C.branch.ar + ":"];
    lines().forEach(function (l) {
      var v = l.k === "price" ? "" : " (" + L[l.k] + ")";
      out.push("• " + l.qty + " × " + l.it.name.ar.trim() + v + (l.mealOn ? " + " + L.mealTag : "") + " — " + money(l.sum, "ar") + (l.it.was != null ? " (عرض جمعة وازن)" : ""));
    });
    var tt = totals();
    if (form.mode === "delivery") { out.push("المجموع: " + money(tt.sum, "ar") + " (تُضاف أجور التوصيل)"); out.push("الطريقة: توصيل"); out.push("العنوان: " + form.address.trim()); }
    else { out.push("المجموع: " + money(tt.sum, "ar")); out.push("الطريقة: استلام من فرع " + C.branch.ar); }
    if (form.notes.trim()) out.push("ملاحظات: " + form.notes.trim());
    return out.join("\n");
  }
  function waUrl(text) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text); }

  /* ---------- العرض ---------- */
  function priceHTML(v) { return '<span class="vp"><b>' + num(v) + '</b><small>' + T[lang].cur.trim() + "</small></span>"; }
  function itemHTML(it, pfx) {
    var d = (it.desc[lang] || "").replace(/\s*\n\s*/g, " · ").trim(), chips = "";
    var m = d.match(/\s*\(([^)]*\d[^)]*)\)\s*\.?$/);
    if (m && /كالوري|calor/i.test(m[1])) { d = d.slice(0, m.index).trim(); chips = m[1].split(/[،,]/).map(function (c) { return '<span class="chip cal">' + esc(c.trim()) + "</span>"; }).join(""); }
    var tags = (it.tag === "new" ? '<span class="tag">' + t("isNew") + "</span>" : "") + (it.was != null ? '<span class="tag off">' + t("offer") + "</span>" : "") +
      (it.spicy ? '<span class="tag hot">' + t("spicy") + "</span>" : "") + (it.healthy ? '<span class="tag ok">' + t("healthy") + "</span>" : "");
    var discBadge = "", saveNote = "";
    if (it.was != null) {
      var pct = Math.round((it.was - it.prices[0].v) / it.was * 100);
      discBadge = '<span class="deal-ribbon" aria-hidden="true"><small>' + t("dealWord") + "</small><b>" + pct + "%</b></span>";
      saveNote = '<p class="save-note">' + t("save") + money(it.was - it.prices[0].v) + "</p>";
    }
    var name = it.name[lang].trim();
    var buy = it.prices.map(function (p) {
      var key = it.id + "||" + p.k, lbl = vLabel(p.k);
      return '<div class="vrow" data-key="' + esc(key) + '"><span class="vinfo">' + (lbl ? '<span class="vl">' + esc(lbl) + "</span>" : "") + priceHTML(p.v) +
        (it.was != null ? '<s><span class="vh">' + t("insteadOf") + "</span>" + money(it.was) + "</s>" : "") + "</span>" +
        '<button type="button" class="v" data-key="' + esc(key) + '" aria-label="' + esc(t("add") + name + (lbl ? " (" + lbl + ")" : "") + t("toCart") + "، " + money(p.v)) + '"><span class="plus" aria-hidden="true">+</span><span class="vt">' + t("addBtn") + "</span></button>" +
        '<span class="stp" hidden><button type="button" data-dec="' + esc(key) + '" aria-label="' + esc(t("less") + name) + '">−</button><span class="q" aria-live="polite">0</span><button type="button" data-inc="' + esc(key) + '" aria-label="' + esc(t("more") + name) + '">+</button></span></div>';
    }).join("");
    var isFeat = !!it.feature, imgSize = isFeat ? 480 : 112;
    return '<article class="item' + (isFeat ? " feature" : "") + (it.was != null ? " deal" : "") + '" id="' + pfx + slug(it.id) + '" data-id="' + esc(it.id) + '">' +
      discBadge + '<div class="ph"><img src="' + esc(encodeURI(it.img)) + '" alt="' + esc(name) + '" width="' + imgSize + '" height="' + imgSize + '" loading="lazy" decoding="async"></div>' +
      '<div class="body"><h3><button type="button" class="open" data-open aria-haspopup="dialog">' + esc(name) + "</button>" + tags + "</h3>" + (d ? '<p class="desc">' + esc(d) + "</p>" : "") + (chips ? '<div class="chips">' + chips + "</div>" : "") +
      saveNote + (it.was != null ? '<p class="onote">' + t("offerNote") + "</p>" : "") + '<div class="buy">' + buy + "</div></div></article>";
  }
  function match(it) { if (!query) return true; var q = query.toLowerCase(); return [it.name.ar, it.name.en, it.desc.ar, it.desc.en].some(function (s) { return s && s.toLowerCase().indexOf(q) > -1; }); }
  var ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    wrap: '<path d="M4 9c4-6 12-6 16 0l-3 11H7z"/><path d="M8 12h8"/>',
    burger: '<path d="M4 11a8 6 0 0 1 16 0z"/><path d="M3 15h18M5 15c0 3 2 4 4 4h6c2 0 4-1 4-4"/>',
    sand: '<path d="M3 17l9-12 9 12z"/><path d="M7 13h10"/>',
    leaf: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15"/><path d="M5 19c3-5 6-8 10-10"/>',
    heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.4 3 4 3s3-1 4-3M9 9.5h.01M15 9.5h.01"/>',
    cup: '<path d="M5 8h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M17 9h2a2 2 0 0 1 0 5h-2M8 3v2M12 3v2"/>',
    glass: '<path d="M6 4h12l-1.5 16h-9z"/><path d="M7 10h10"/>',
    cake: '<path d="M4 20h16v-6a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4z"/><path d="M12 10V6M12 4v.01M4 15c2 2 4 2 8 0s6-2 8 0"/>',
    spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    fries: '<path d="M6 10l1.5 10h9L18 10z"/><path d="M8 10V4M12 10V3M16 10V5"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || "") + "</svg>"; }
  function tabOf(secId) { var r = null; (C.tabs || []).forEach(function (tb) { if (tb.secs.indexOf(secId) > -1) r = tb; }); return r; }
  function render() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("#ttl").innerHTML = t("title") + "<small>" + t("branch") + esc(C.branch[lang]) + (lang === "en" ? " branch" : "") + "</small>";
    $("#lang").textContent = t("lang"); $("#home").setAttribute("aria-label", t("home"));
    $("#q").placeholder = t("search"); $("#q").setAttribute("aria-label", t("search")); $("#sbtn").setAttribute("aria-label", t("searchLbl"));
    var html = "", secs = [], tabsSeen = {}, navTabs = [];
    DATA.forEach(function (s) { var its = s.items.filter(match); if (its.length) secs.push({ id: s.id, cls: "", title: s.title[lang], items: its, pfx: "i-", raw: s }); });
    secs.forEach(function (s) {
      var sid = "sec-" + slug(s.id), notes = "", tb = tabOf(s.id), tid = tb ? tb.id : s.id;
      if (!tabsSeen[tid]) { tabsSeen[tid] = 1; navTabs.push({ tid: tid, go: sid, label: tb ? tb[lang] : s.title, icon: tb ? tb.icon : "" }); }
      if (s.raw) {
        if (s.raw && s.raw.lto && C.lto.note) notes += '<p class="note">' + esc(C.lto.note[lang]) + "</p>"; else if (C.sectionNotes && C.sectionNotes[s.id]) notes += '<p class="note">' + esc(C.sectionNotes[s.id][lang]) + "</p>";
        if (s.raw.note) notes += '<p class="note">' + esc(s.raw.note[lang]) + "</p>";
        if (s.items.some(function (i) { return i.prices.some(function (p) { return p.k === "Wazen Meal"; }); })) notes += '<p class="note"><b>' + t("wmTitle") + "</b>" + t("wmText") + "</p>";
      }
      var headerSrc = C.sectionHeaders && C.sectionHeaders[s.id];
      var header = '<div class="sec-head' + (headerSrc ? " has-img" : "") + '">' + (headerSrc ? '<img class="sec-img"' + (C.sectionHeaderPos && C.sectionHeaderPos[s.id] ? ' style="object-position:' + C.sectionHeaderPos[s.id] + '"' : "") + ' src="' + esc(encodeURI(headerSrc)) + '" alt="" loading="lazy" decoding="async">' : "") +
        '<div class="sec-txt">' + (s.raw && s.raw.lto ? '<span class="lto-pill">' + t("ltoPill") + "</span>" : "") + '<p class="sec-title" aria-hidden="true">' + esc(s.title) + '</p><p class="sec-count">' + s.items.length + " " + t("itemsN") + "</p></div></div>";
      html += '<section class="sec' + s.cls + '" id="' + sid + '" data-tab="' + esc(tid) + '" aria-labelledby="h-' + sid + '"><div class="wrap">' + header + '<h2 id="h-' + sid + '" class="sr-only">' + esc(s.title) + "</h2>" +
        (s.sub ? '<p class="sec-sub">' + s.sub + "</p>" : "") + notes + '<div class="grid">' + s.items.map(function (i) { return itemHTML(i, s.pfx); }).join("") + "</div></div></section>";
    });
    $("#nav").innerHTML = navTabs.map(function (n) { return '<button type="button" data-go="' + n.go + '" data-tab="' + esc(n.tid) + '">' + (n.icon ? icon(n.icon) : "") + "<span>" + esc(n.label) + "</span></button>"; }).join("");
    $("#menu").innerHTML = html || '<p class="empty">' + t("empty") + "</p>";
    Array.prototype.forEach.call(document.querySelectorAll("#menu .ph img"), function (img) { img.addEventListener("error", function () { var a = img.closest(".item"); if (a) a.classList.add("noimg"); var ph = img.closest(".ph"); if (ph) ph.remove(); }); });
    promo(); ltoBanner(); watch(); sync();
  }
  function ltoBanner() {
    var w = $("#lto-wrap"); if (!w) return;
    if (!ltoOn() || query) { w.hidden = true; return; }
    w.hidden = false; $("#lto-t").textContent = C.lto.banner[lang]; $("#lto-b").textContent = C.lto.banner.btn[lang];
  }
  function promo() {
    var wrap = $("#promo-wrap"), el = $("#promo"); if (!wrap || !el) return;
    if (!offersOn() || !C.offersUrl) { wrap.hidden = true; return; }
    wrap.hidden = false; el.href = C.offersUrl;
    $("#promo-t").textContent = t("promoExt");
    $("#promo-b").textContent = t("promoExtBtn");
  }
  var io;
  function watch() {
    if (io) io.disconnect(); if (!("IntersectionObserver" in window)) return;
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        Array.prototype.forEach.call(document.querySelectorAll("#nav button"), function (b) {
          var on = b.getAttribute("data-tab") === e.target.getAttribute("data-tab"); b.setAttribute("aria-current", on ? "true" : "false");
          if (on) { var n = $("#nav"); n.scrollTo({ left: b.offsetLeft - n.clientWidth / 2 + b.clientWidth / 2, behavior: "auto" }); }
        });
      });
    }, { rootMargin: "-130px 0px -70% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll(".sec"), function (s) { io.observe(s); });
  }

  /* تحديث الأزرار والشريط والسلة */
  function sync() {
    Array.prototype.forEach.call(document.querySelectorAll(".vrow"), function (r) {
      var n = cart[r.getAttribute("data-key")] || 0;
      $(".v", r).hidden = n > 0; $(".stp", r).hidden = !(n > 0); $(".q", r).textContent = n; r.classList.toggle("on", n > 0);
    });
    var tt = totals(), has = tt.qty > 0;
    $("#bar-cart").hidden = !has; $("#bar-wa").hidden = has; $("#bar-call").hidden = has;
    $("#bar-cart").innerHTML = '<span class="cb-sum"><span class="badge">' + tt.qty + '</span><span class="cb-t"><b>' + money(tt.sum) + '</b><small>' + tt.qty + " " + t("itemsN") + '</small></span></span><span class="cb-go">' + t("review") + " ←</span>";
    $("#bar-wa").innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.8-4.2-.1-.2-1.1-1.5-1.1-2.9 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.1.1.3 0 .5l-.3.4-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>' + t("wa");
    $("#bar-call-t").textContent = t("call"); $("#bar-call").setAttribute("aria-label", t("call"));
    $("#bar-wa").href = waUrl("مرحباً وازن، بدي أطلب من فرع " + C.branch.ar + ".");
    if ($("#cart").open) cartRender();
  }
  function upsells() {
    var ls = lines(), out = "", secQty = {}, has = {};
    ls.forEach(function (l) { has[l.it.id] = 1; if (l.k === "sandwich") secQty[l.it.sec] = (secQty[l.it.sec] || 0) + l.qty; });
    var box = "";
    (C.boxSuggest || []).forEach(function (b) {
      var it = INDEX[b.box]; if (!it || has[b.box] || (secQty[b.section] || 0) < b.min) return;
      box += '<div class="sug-row"><span><b>' + esc(it.name[lang].trim()) + "</b> · " + money(it.prices[0].v) + "<br>" + esc((it.desc[lang] || "").replace(/\s*\n\s*/g, " · ")) + '</span><button type="button" data-add="' + esc(b.box + "||price") + '">' + t("addBtn") + "</button></div>";
    });
    if (box) out += '<div class="sug"><h3>' + t("boxTitle") + "</h3>" + box + "</div>";
    var add = "";
    if (ls.some(function (l) { return l.k === "sandwich"; })) (C.addons || []).forEach(function (key) {
      var p = key.split("||"), it = INDEX[p[0]], v = priceOf(p[0], p[1]); if (!it || v == null || has[p[0]]) return;
      add += '<div class="sug-row"><span>' + esc(it.name[lang].trim()) + (vLabel(p[1]) ? " (" + vLabel(p[1]) + ")" : "") + " · " + money(v) + '</span><button type="button" data-add="' + esc(key) + '">' + t("addBtn") + "</button></div>";
    });
    if (add) out += '<div class="sug"><h3>' + t("missing") + "</h3>" + add + "</div>";
    return out;
  }
  function cartRender() {
    var ls = lines(), tt = totals(), b = $("#cart-b"), f = $("#cart-f");
    $("#cart-t").textContent = t("cart"); $("#cart-x").setAttribute("aria-label", t("close"));
    if (!ls.length) { b.innerHTML = '<p class="cart-empty">' + t("cartEmpty") + "</p>"; f.hidden = true; return; }
    f.hidden = false;
    var keep = document.activeElement && document.activeElement.id, h = "";
    ls.forEach(function (l) {
      var nm = l.it.name[lang].trim(), up = "", to = l.k === "sandwich" ? "meal" : l.k === "meal" ? "Wazen Meal" : null, tv = to ? priceOf(l.it.id, to) : null;
      if (tv != null) up = '<button type="button" class="up" data-up="' + esc(l.key) + '" data-to="' + esc(l.it.id + "||" + to) + '">' + t(to === "meal" ? "mkMeal" : "mkWazen") + " +" + money(tv - l.unit) + "</button>";
      var mealChk = "";
      if (mealUpgradable(l.it.id)) {
        mealChk = '<label class="meal-add"><input type="checkbox" data-mealkey="' + esc(l.key) + '"' + (l.mealOn ? " checked" : "") + '> <span><b>' + t("mkMealAdd") + "</b> +" + money(C.mealUpgrade.price) + "<br><small>" + t("mkMealDesc") + "</small></span></label>";
      }
      h += '<div class="line"><div class="line-top"><div class="line-n">' + esc(nm) + "<small>" + (vLabel(l.k) ? esc(vLabel(l.k)) + " · " : "") + money(l.unit) + (l.it.was != null ? " · " + t("offer") : "") + "</small></div>" +
        '<div class="step"><button type="button" data-dec="' + esc(l.key) + '" aria-label="' + esc(t("less") + nm) + '">−</button><span>' + l.qty + '</span><button type="button" data-inc="' + esc(l.key) + '" aria-label="' + esc(t("more") + nm) + '">+</button></div>' +
        '<div class="line-p">' + money(l.sum) + "</div></div>" + up + mealChk + "</div>";
    });
    h += upsells();
    h += "<fieldset><legend>" + t("how") + '</legend><div class="seg"><input type="radio" name="mode" id="m-p" value="pickup"' + (form.mode !== "delivery" ? " checked" : "") + '><label for="m-p">' + t("pickup") + '</label><input type="radio" name="mode" id="m-d" value="delivery"' + (form.mode === "delivery" ? " checked" : "") + '><label for="m-d">' + t("delivery") + "</label></div></fieldset>";
    if (form.mode === "delivery") h += '<div class="fld"><label class="lbl" for="addr">' + t("address") + '</label><textarea id="addr" autocomplete="street-address" placeholder="' + esc(t("addressPh")) + '" aria-describedby="addr-e">' + esc(form.address) + '</textarea><p class="err" id="addr-e" role="alert" hidden>' + t("needAddr") + "</p></div>";
    h += '<div class="fld"><label class="lbl" for="notes">' + t("notes") + '</label><textarea id="notes" placeholder="' + esc(t("notesPh")) + '">' + esc(form.notes) + '</textarea></div><p style="text-align:center;margin:8px 0 0"><button type="button" class="clear" id="clear">' + t("clear") + "</button></p>";
    var sc = b.scrollTop; b.innerHTML = h; b.scrollTop = sc;
    $("#tot-l").textContent = t("total"); $("#tot-v").textContent = money(tt.sum);
    $("#fee").textContent = form.mode === "delivery" ? t("fee") : t("feePick") + C.branch[lang] + ".";
    $("#send").textContent = t("send"); $("#send").href = waUrl(message());
    if (keep && document.getElementById(keep)) document.getElementById(keep).focus();
  }
  var toastT;
  function toast(msg) { var el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove("show"); }, 1400); }

  /* ---------- نافذة تكبير الصنف ---------- */
  var zid = null;
  function fullSrc(src) { return src.indexOf("assets/images/menu/") === 0 ? src.replace("assets/images/menu/", "assets/images/menu-full/") : src; }
  function urlItem(id) {
    try { var u = new URL(location.href); if (id) u.searchParams.set("item", slug(id)); else u.searchParams.delete("item"); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) {}
  }
  function closeZoom() { var d = $("#zoom"); if (d.close) d.close(); else d.removeAttribute("open"); }
  function shareItem() {
    var url; try { var u = new URL(location.href); u.searchParams.set("item", slug(zid)); url = u.toString(); } catch (e) { return; }
    var done = function () { toast(t("copied")); };
    if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) navigator.share({ url: url, title: INDEX[zid].name[lang].trim() }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, done); else done();
  }
  function openZoom(id) {
    var it = INDEX[id]; if (!it) return;
    var card = document.getElementById("i-" + slug(id)), hasImg = !(card && card.classList.contains("noimg"));
    var tmp = document.createElement("div"); tmp.innerHTML = itemHTML(it, "z-");
    var art = tmp.firstChild, ph = art.querySelector(".ph"); if (ph) ph.remove();
    art.classList.add("zart"); art.classList.remove("noimg");
    var ob = art.querySelector(".open"); if (ob) ob.replaceWith(document.createTextNode(ob.textContent));
    var stage = hasImg ? '<div class="z-stage" id="z-stage"><img id="z-img" alt="' + esc(it.name[lang].trim()) + '" draggable="false"></div><p class="z-hint">' + t("zoomHint") + "</p>" : "";
    $("#z-b").innerHTML = stage; $("#z-b").appendChild(art);
    $("#zoom").setAttribute("aria-label", it.name[lang].trim()); $("#z-share").setAttribute("aria-label", t("share")); $("#z-x").setAttribute("aria-label", t("close"));
    var d = $("#zoom"); zid = id; sync(); if (d.showModal) d.showModal(); else d.setAttribute("open", "");
    d.scrollTop = 0; var zi = $(".z-in", d); if (zi) zi.scrollTop = 0;
    if (hasImg) {
      var im = $("#z-img"), full = fullSrc(it.img), tried = false;
      im.onerror = function () { if (!tried && it.img !== full) { tried = true; im.src = encodeURI(it.img); } else { var s = $("#z-stage"); if (s) s.remove(); var hnt = $(".z-hint"); if (hnt) hnt.remove(); } };
      im.src = encodeURI(full); pinch($("#z-stage"), im);
    }
    urlItem(id); track("view_item", { item_id: id });
  }
  function pinch(st, im) {
    var s = 1, x = 0, y = 0, pts = {}, d0 = 0, s0 = 1, lastTap = 0;
    function put() { var mx = Math.max(0, (st.clientWidth * s - st.clientWidth) / 2), my = Math.max(0, (st.clientHeight * s - st.clientHeight) / 2); x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y)); im.style.transform = "translate(" + x + "px," + y + "px) scale(" + s + ")"; st.classList.toggle("zoomed", s > 1.02); }
    function dist() { var k = Object.keys(pts); return Math.hypot(pts[k[0]].x - pts[k[1]].x, pts[k[0]].y - pts[k[1]].y); }
    st.addEventListener("pointerdown", function (e) { pts[e.pointerId] = { x: e.clientX, y: e.clientY }; try { st.setPointerCapture(e.pointerId); } catch (er) {} if (Object.keys(pts).length === 2) { d0 = dist(); s0 = s; } });
    st.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) return; var n = Object.keys(pts).length;
      if (n === 2) { pts[e.pointerId] = { x: e.clientX, y: e.clientY }; s = Math.max(1, Math.min(5, s0 * dist() / d0)); put(); }
      else if (s > 1) { x += e.clientX - pts[e.pointerId].x; y += e.clientY - pts[e.pointerId].y; pts[e.pointerId] = { x: e.clientX, y: e.clientY }; put(); }
    });
    function up(e) { if (!pts[e.pointerId]) return; delete pts[e.pointerId]; if (s < 1.05) { s = 1; x = 0; y = 0; put(); }
      if (e.type === "pointerup" && Object.keys(pts).length === 0) { var now = Date.now(); if (now - lastTap < 300) { if (s > 1) { s = 1; x = 0; y = 0; } else s = 2.5; put(); lastTap = 0; } else lastTap = now; } }
    st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up);
    st.addEventListener("wheel", function (e) { e.preventDefault(); s = Math.max(1, Math.min(5, s * Math.exp(-e.deltaY * 0.002))); if (s === 1) { x = 0; y = 0; } put(); }, { passive: false });
  }
  function openFromUrl() {
    try { var p = new URL(location.href).searchParams.get("item"); if (!p) return;
      var id = Object.keys(INDEX).filter(function (k) { return slug(k) === p; })[0]; if (id) { var c = document.getElementById("i-" + slug(id)); if (c) c.scrollIntoView(); openZoom(id); } } catch (e) {}
  }

  function scrollToHash() {
    try {
      var h = location.hash ? location.hash.slice(1) : "";
      if (!h) return;
      var el = document.getElementById(h);
      if (el) el.scrollIntoView();
    } catch (e) {}
  }

  /* ---------- الأحداث ---------- */
  function bind() {
    $("#lang").addEventListener("click", function () { lang = lang === "ar" ? "en" : "ar"; store.set("lang", lang); render(); });
    $("#q").addEventListener("input", function (e) { query = e.target.value.trim(); render(); });
    $("#nav").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var s = document.getElementById(b.getAttribute("data-go")); if (s) s.scrollIntoView(); });
    $("#bar-wa").addEventListener("click", function () { track("click_whatsapp_empty_cart"); });
    function buyClick(e) {
      var b = e.target.closest(".v");
      if (b) { var k = b.getAttribute("data-key"); change(k, 1); if (!e.target.closest("#zoom")) toast(t("added")); var p = k.split("||"); track("add_to_cart", { item_id: p[0], value: priceOf(p[0], p[1]), currency: "JOD" }); var st = $(".stp button[data-inc]", b.parentNode); if (st) st.focus(); return true; }
      var d = e.target.closest("[data-inc],[data-dec]"); if (!d) return false;
      if (d.hasAttribute("data-inc")) change(d.getAttribute("data-inc"), 1); else change(d.getAttribute("data-dec"), -1);
      var row = d.closest(".vrow"); if (row) { var nb = $(((cart[row.getAttribute("data-key")] || 0) > 0 ? ".stp button[data-inc]" : ".v"), row); if (nb) nb.focus(); }
      return true;
    }
    $("#menu").addEventListener("click", function (e) {
      if (buyClick(e)) return;
      var art = e.target.closest(".item"); if (art) openZoom(art.getAttribute("data-id"));
    });
    $("#zoom").addEventListener("click", function (e) { if (e.target === $("#zoom") || e.target.closest("#z-x")) { closeZoom(); return; } if (e.target.closest("#z-share")) { shareItem(); return; } buyClick(e); });
    $("#zoom").addEventListener("close", function () { zid = null; urlItem(null); });
    (function () { var h = $("#z-handle"), y0 = null; h.addEventListener("pointerdown", function (e) { y0 = e.clientY; h.setPointerCapture(e.pointerId); }); h.addEventListener("pointerup", function (e) { if (y0 != null && e.clientY - y0 > 60) closeZoom(); y0 = null; }); })();
    $("#sbtn").addEventListener("click", function () { var bar = $("#sbar"), open = bar.hidden; bar.hidden = !open; this.setAttribute("aria-expanded", open ? "true" : "false"); if (open) $("#q").focus(); else { $("#q").value = ""; if (query) { query = ""; render(); } } });
    $("#bar-cart").addEventListener("click", function () { var d = $("#cart"); var tt = totals(); track("view_cart", { value: tt.sum, items: tt.qty, currency: "JOD" }); cartRender(); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); });
    $("#cart-x").addEventListener("click", function () { $("#cart").close(); });
    $("#cart").addEventListener("click", function (e) {
      if (e.target === $("#cart")) { $("#cart").close(); return; }
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-inc")) change(b.getAttribute("data-inc"), 1);
      else if (b.hasAttribute("data-dec")) change(b.getAttribute("data-dec"), -1);
      else if (b.hasAttribute("data-add")) change(b.getAttribute("data-add"), 1);
      else if (b.hasAttribute("data-up")) { var to = b.getAttribute("data-to"); cart[to] = (cart[to] || 0) + 1; change(b.getAttribute("data-up"), -1); }
      else if (b.id === "clear") { cart = {}; save(); sync(); }
    });
    $("#cart").addEventListener("change", function (e) {
      if (e.target.name === "mode") { form.mode = e.target.value; save(); cartRender(); }
      else if (e.target.hasAttribute("data-mealkey")) { mealFlags[e.target.getAttribute("data-mealkey")] = e.target.checked; save(); sync(); }
    });
    $("#cart").addEventListener("input", function (e) {
      if (e.target.id === "addr") { form.address = e.target.value; if (form.address.trim()) $("#addr-e").hidden = true; }
      else if (e.target.id === "notes") form.notes = e.target.value; else return;
      save(); $("#send").href = waUrl(message());
    });
    $("#send").addEventListener("click", function (e) {
      if (form.mode === "delivery" && !form.address.trim()) { e.preventDefault(); $("#addr-e").hidden = false; $("#addr").focus(); return; }
      var tt = totals(); track("send_whatsapp_order", { value: tt.sum, items: tt.qty, mode: form.mode, currency: "JOD" });
    });
  }

  function init() {
    var saved = store.get("lang"); lang = saved === "en" ? "en" : "ar";
    bind();
    fetch(C.data).then(function (r) { return r.json(); }).then(function (raw) {
      build(raw); loadCart(); render(); openFromUrl(); scrollToHash();
      setTimeout(scrollToHash, 250);
      setTimeout(scrollToHash, 700);
    })
      .catch(function () { $("#menu").innerHTML = '<p class="empty">تعذّر تحميل المنيو. جرّب تحديث الصفحة أو اتصل بنا: <bdi dir="ltr">' + C.phone + "</bdi></p>"; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
