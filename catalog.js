/* Braina Home — Interactive Custom-Quote Catalog & Drawer (catalog.js)
 * Pure Vanilla JavaScript — 100% compatible with GitHub Pages (no backend required).
 * Reads products & categories from products.js (window.BRAINA_PRODUCTS / window.BRAINA_CATEGORIES).
 * Syncs automatically with the site's active language (AR RTL / EN LTR / TR LTR).
 * Sends formatted quote requests via WhatsApp to +905396506456.
 */
(function () {
  'use strict';

  var DEFAULT_WA_NUMBER = '905396506456';
  var SHOWROOM_PHONES = [
    { key: 'main',   display: '+90 539 650 64 56', wa: '905396506456' },
    { key: 'second', display: '+90 545 336 06 91', wa: '905453360691' },
    { key: 'third',  display: '+90 555 101 80 00', wa: '905551018000' }
  ];
  var STORAGE_KEY = 'braina-quote-cart-v1';
  var WA_STORAGE_KEY = 'braina-quote-wa-v1';
  var PAGE_SIZE = 16;

  /* ---------------------------------------------------------
   * Localized UI dictionary (Arabic / English / Turkish)
   * --------------------------------------------------------- */
  var UI = {
    ar: {
      navLink: 'كتالوج التفصيل',
      headerQuote: 'قائمة التسعير',
      floatQuote: 'قائمة التسعير',
      eyebrow: 'تفصيل حسب الطلب — بدون سعر ثابت',
      title: 'كتالوج التفصيل والتسعير',
      subtitle: 'اختر الموديل الذي يعجبك وحدّد المقاس والخامة والملاحظات، ثم أرسل قائمتك عبر واتساب لتحصل على تسعيرة مخصصة من ورشة ومعرض Braina Home.',
      openQuoteBtn: 'عرض قائمة التسعير',
      searchPlaceholder: 'ابحث باسم الموديل أو الرمز أو التصنيف...',
      allCategory: 'الكل',
      showing: function (shown, total) { return 'عرض ' + shown + ' من ' + total + ' موديل'; },
      loadMore: function (remaining) { return 'عرض المزيد (' + remaining + ' متبقٍ)'; },
      empty: 'لا توجد موديلات مطابقة للبحث الحالي.',
      quoteBadge: 'تسعير مخصص',
      customizeBtn: 'خصّص وأضف للتسعير',
      step1Title: '1. اختر وخصّص الموديلات',
      step1Text: 'تصفح التصنيفات وأدخل المقاسات والخامات والملاحظات المناسبة لمساحتك.',
      step2Title: '2. أرسل قائمة التسعير',
      step2Text: 'تُجمع كافة القطع برسالة واتساب منسّقة وتُرسل مباشرة لفريقنا.',
      step3Title: '3. اعتماد السعر والتنفيذ',
      step3Text: 'نؤكد السعر النهائي وموعد التسليم، ثم يمكنك تأكيد الطلب بدفعة مقدمة.',
      // Modal
      pricingLabel: 'طلب تفصيل وتسعير (بدون سعر ثابت)',
      dimsLabel: 'المقاس المطلوب (اختياري)',
      width: 'العرض (سم)',
      height: 'الارتفاع (سم)',
      depth: 'العمق (سم)',
      dimNotePlaceholder: 'أو اكتب ملاحظة مقاس (مثال: على كامل الجدار 320×260 سم)',
      materialLabel: 'الخامة / التشطيب',
      colorPlaceholder: 'اللون المفضل أو كود اللون (اختياري — مثال: أخضر مخملي / جوزي / رخام أسود)',
      qtyLabel: 'الكمية',
      notesLabel: 'ملاحظات إضافية (اختياري)',
      notesPlaceholder: 'مثال: تعديل عدد الأدراج، إضافة إضاءة LED مخفية، فتح الباب لليمين...',
      refTitle: 'صورة مرجعية (اختياري)',
      refUrlPlaceholder: 'رابط صورة مرجعية (Google Drive / Pinterest / Instagram...)',
      refUrlHint: 'يمكنك لصق رابط أي تصميم يعجبك، أو تفعيل الخيار التالي لإرسال الصورة مباشرة في واتساب.',
      refAttachLabel: 'لدي صورة مرجعية سأرفقها مباشرة في واتساب',
      refInvalidUrl: 'يرجى إدخال رابط يبدأ بـ http:// أو https:// أو ترك الحقل فارغاً.',
      shareBtnLabel: 'مشاركة رابط الموديل',
      shareCopiedToast: 'تم نسخ رابط الموديل للمشاركة ✓',
      prevModelLabel: 'الموديل السابق',
      nextModelLabel: 'الموديل التالي',
      workshopTitle: 'مدة التصنيع والمعاينة في المعرض',
      workshopText: 'مدة التصنيع التقريبية 15–30 يوم عمل بعد اعتماد التصميم والمقاس. تتوفر المعاينة ورفع المقاس في معرضنا: Altınşehir Mah. Canberk Sok. 21/A, Ümraniye / İstanbul.',
      waSelectLabel: 'اختر رقم واتساب المعرض',
      waPhoneLabels: { main: 'الرقم الرئيسي', second: 'الرقم الثاني', third: 'الرقم الثالث' },
      addToQuoteBtn: 'أضف إلى قائمة التسعير',
      viewQuoteNow: 'فتح القائمة',
      addedToast: 'تمت إضافة القطعة إلى قائمة التسعير ✓',
      // Drawer
      drawerTitle: 'قائمة طلب التسعير',
      drawerEmptyTitle: 'قائمة التسعير فارغة حالياً',
      drawerEmptyText: 'اضغط على أي قطعة من الكتالوج لتخصيص المقاس والخامة وإضافتها هنا.',
      drawerBrowseBtn: 'تصفح الكتالوج',
      itemQty: 'الكمية',
      itemDims: 'المقاس',
      itemMaterial: 'الخامة',
      itemColor: 'اللون',
      itemRefLink: 'صورة مرجعية',
      itemRefAttach: 'سأرفق الصورة المرجعية مباشرة في واتساب',
      itemNotesPlaceholder: 'ملاحظات القطعة (يمكن التعديل مباشرة)...',
      customerNamePlaceholder: 'الاسم (اختياري)',
      customerCityPlaceholder: 'المدينة / الحي (اختياري — مثال: عمرانية، إسطنبول)',
      removeLabel: 'حذف القطعة',
      drawerNote: function (displayNum) { return 'سيتم إرسال القائمة برسالة منسقة عبر واتساب إلى الرقم \u2066' + displayNum + '\u2069 لتحديد السعر النهائي وموعد التنفيذ.'; },
      depositNote: 'ملاحظة: لا يتم خصم أي مبلغ الآن. بعد اعتماد السعر النهائي معكم، يمكن استكمال دفع العربون لاحقاً عبر رابط دفع آمن.',
      sendWaBtn: 'طلب تسعيرة عبر واتساب',
      copyBtn: 'نسخ الرسالة',
      clearBtn: 'مسح القائمة',
      copiedToast: 'تم نسخ تفاصيل الطلب بنجاح ✓',
      copyErrorToast: 'تعذر النسخ التلقائي — يرجى استخدام زر واتساب.',
      clearConfirm: 'هل تريد إفراغ جميع القطع من قائمة التسعير؟',
      longUrlToast: 'القائمة طويلة — تم نسخ النص أيضاً احتياطياً لتتمكن من لصقه في واتساب.',
      // WhatsApp message labels
      waGreeting: 'مرحباً Braina Home، أرغب بطلب تسعيرة تفصيل للقطع التالية:',
      waCustomer: 'العميل',
      waLocation: 'المنطقة / المدينة',
      waCode: 'الرمز',
      waCategory: 'التصنيف',
      waQty: 'الكمية',
      waDims: 'المقاس',
      waMaterial: 'الخامة',
      waColor: 'اللون',
      waNotes: 'ملاحظات',
      waRefLink: 'رابط الصورة المرجعية',
      waModelLink: 'رابط الموديل',
      waTargetNumber: 'رقم المعرض',
      waRefAttachAlert: 'سأرفق الصورة المرجعية هنا مباشرة في واتساب',
      waTotalItems: 'إجمالي الأصناف',
      waTotalUnits: 'إجمالي القطع',
      waClosing: 'يرجى تزويدنا بالتسعيرة التقريبية ومدة التنفيذ المتوقعة. شكراً لكم.',
      materials: {
        velvet: 'مخمل',
        wood: 'خشب',
        marble: 'رخام',
        metal: 'معدن',
        custom: 'حسب الاتفاق'
      }
    },
    en: {
      navLink: 'Custom Catalog',
      headerQuote: 'Quote List',
      floatQuote: 'Quote List',
      eyebrow: 'Made to order — No fixed price',
      title: 'Custom Order & Quote Catalog',
      subtitle: 'Select any design, specify your dimensions, material, and notes, then send your list via WhatsApp for a tailored quote from Braina Home.',
      openQuoteBtn: 'Open Quote List',
      searchPlaceholder: 'Search by model name, code, or category...',
      allCategory: 'All',
      showing: function (shown, total) { return 'Showing ' + shown + ' of ' + total + ' models'; },
      loadMore: function (remaining) { return 'Load more (' + remaining + ' remaining)'; },
      empty: 'No models match your current search.',
      quoteBadge: 'Custom quote',
      customizeBtn: 'Customize & Add to Quote',
      step1Title: '1. Choose & Customize',
      step1Text: 'Browse categories and enter dimensions, materials, and details for your space.',
      step2Title: '2. Send Quote List',
      step2Text: 'All selected pieces are formatted cleanly into one WhatsApp message.',
      step3Title: '3. Approve & Produce',
      step3Text: 'We confirm final pricing and lead time, followed by optional deposit confirmation.',
      pricingLabel: 'Custom-quote item (no fixed price)',
      dimsLabel: 'Desired dimensions (optional)',
      width: 'Width (cm)',
      height: 'Height (cm)',
      depth: 'Depth (cm)',
      dimNotePlaceholder: 'Or add a sizing note (e.g., full wall 320×260 cm)',
      materialLabel: 'Material / Finish',
      colorPlaceholder: 'Preferred color or code (optional — e.g., emerald velvet / walnut / black marble)',
      qtyLabel: 'Quantity',
      notesLabel: 'Additional notes (optional)',
      notesPlaceholder: 'e.g., adjust drawer layout, add warm LED strips, hinge side...',
      refTitle: 'Reference image (optional)',
      refUrlPlaceholder: 'Reference image URL (Google Drive / Pinterest / Instagram...)',
      refUrlHint: 'Paste a link to an inspiration photo, or check the box below to send it directly on WhatsApp.',
      refAttachLabel: 'I have a reference image and will attach it directly on WhatsApp',
      refInvalidUrl: 'Please enter a valid link starting with http:// or https://, or leave it empty.',
      shareBtnLabel: 'Share model link',
      shareCopiedToast: 'Model link copied ✓',
      prevModelLabel: 'Previous model',
      nextModelLabel: 'Next model',
      workshopTitle: 'Production Lead Time & Showroom Visit',
      workshopText: 'Estimated production is 15–30 business days after design & measurement approval. In-person viewing & measuring available at Altınşehir Mah. Canberk Sok. 21/A, Ümraniye / Istanbul.',
      waSelectLabel: 'Choose showroom WhatsApp number',
      waPhoneLabels: { main: 'Main number', second: 'Second number', third: 'Third number' },
      addToQuoteBtn: 'Add to Quote List',
      viewQuoteNow: 'View List',
      addedToast: 'Added to your quote list ✓',
      drawerTitle: 'Quote Request List',
      drawerEmptyTitle: 'Your quote list is empty',
      drawerEmptyText: 'Tap any catalog piece to specify your size and material preferences.',
      drawerBrowseBtn: 'Browse Catalog',
      itemQty: 'Qty',
      itemDims: 'Size',
      itemMaterial: 'Material',
      itemColor: 'Color',
      itemRefLink: 'Reference link',
      itemRefAttach: 'Will attach reference image directly on WhatsApp',
      itemNotesPlaceholder: 'Item notes (editable)...',
      customerNamePlaceholder: 'Your name (optional)',
      customerCityPlaceholder: 'City / District (optional — e.g., Ümraniye, Istanbul)',
      removeLabel: 'Remove item',
      drawerNote: function (displayNum) { return 'Your formatted list will be sent via WhatsApp to ' + displayNum + ' for final pricing and production schedule.'; },
      depositNote: 'Note: No payment is charged now. Once you approve the final quote, a secure deposit payment link can be completed in Phase 2.',
      sendWaBtn: 'Request Quote on WhatsApp',
      copyBtn: 'Copy Text',
      clearBtn: 'Clear List',
      copiedToast: 'Quote summary copied ✓',
      copyErrorToast: 'Could not auto-copy — please use the WhatsApp button.',
      clearConfirm: 'Remove all items from your quote list?',
      longUrlToast: 'Long list detected — summary was also copied so you can paste it in WhatsApp.',
      waGreeting: 'Hello Braina Home, I would like to request a custom quote for the following items:',
      waCustomer: 'Name',
      waLocation: 'City / District',
      waCode: 'Code',
      waCategory: 'Category',
      waQty: 'Quantity',
      waDims: 'Dimensions',
      waMaterial: 'Material',
      waColor: 'Color',
      waNotes: 'Notes',
      waRefLink: 'Reference image link',
      waModelLink: 'Model link',
      waTargetNumber: 'Showroom number',
      waRefAttachAlert: 'I will attach the reference image directly here in WhatsApp',
      waTotalItems: 'Total line items',
      waTotalUnits: 'Total units',
      waClosing: 'Please share the estimated quote and lead time. Thank you.',
      materials: {
        velvet: 'Velvet',
        wood: 'Wood',
        marble: 'Marble',
        metal: 'Metal',
        custom: 'To be agreed'
      }
    },
    tr: {
      navLink: 'Özel Katalog',
      headerQuote: 'Teklif Listesi',
      floatQuote: 'Teklif Listesi',
      eyebrow: 'Ölçüye özel üretim — Sabit fiyat yok',
      title: 'Özel Tasarım ve Teklif Kataloğu',
      subtitle: 'Beğendiğiniz modeli seçin; ölçü, malzeme ve notlarınızı belirleyip WhatsApp üzerinden Braina Home ekibinden özel fiyat teklifi alın.',
      openQuoteBtn: 'Teklif Listesini Aç',
      searchPlaceholder: 'Model adı, kodu veya kategori ara...',
      allCategory: 'Tümü',
      showing: function (shown, total) { return total + ' modelden ' + shown + ' tanesi gösteriliyor'; },
      loadMore: function (remaining) { return 'Daha fazla göster (' + remaining + ' kaldı)'; },
      empty: 'Aramanızla eşleşen model bulunamadı.',
      quoteBadge: 'Özel teklif',
      customizeBtn: 'Özelleştir ve Listeye Ekle',
      step1Title: '1. Modeli Seç ve Özelleştir',
      step1Text: 'Kategorileri inceleyin; mekânınıza uygun ölçü, malzeme ve detayları girin.',
      step2Title: '2. Teklif Listesini Gönder',
      step2Text: 'Tüm seçimleriniz düzenli bir WhatsApp mesajı olarak hazırlanıp gönderilir.',
      step3Title: '3. Fiyat Onayı ve Üretim',
      step3Text: 'Kesin fiyat ve teslim süresi onaylandıktan sonra kapora ile üretime geçilir.',
      pricingLabel: 'Özel teklif ürünü (sabit fiyat yoktur)',
      dimsLabel: 'İstenen ölçü (isteğe bağlı)',
      width: 'Genişlik (cm)',
      height: 'Yükseklik (cm)',
      depth: 'Derinlik (cm)',
      dimNotePlaceholder: 'Veya ölçü notu yazın (örn. tüm duvar 320×260 cm)',
      materialLabel: 'Malzeme / Yüzey',
      colorPlaceholder: 'Tercih edilen renk (isteğe bağlı — örn. zümrüt kadife / ceviz / siyah mermer)',
      qtyLabel: 'Adet',
      notesLabel: 'Ek notlar (isteğe bağlı)',
      notesPlaceholder: 'Örn. çekmece düzeni, gizli LED aydınlatma, kapak yönü...',
      refTitle: 'Referans görsel (isteğe bağlı)',
      refUrlPlaceholder: 'Referans görsel linki (Google Drive / Pinterest / Instagram...)',
      refUrlHint: 'İlham görselinin bağlantısını yapıştırabilir veya doğrudan WhatsApp’tan göndermek için aşağıyı işaretleyebilirsiniz.',
      refAttachLabel: 'Elimde referans görsel var, doğrudan WhatsApp’ta ekleyeceğim',
      refInvalidUrl: 'Lütfen http:// veya https:// ile başlayan geçerli bir link girin ya da boş bırakın.',
      shareBtnLabel: 'Model linkini paylaş',
      shareCopiedToast: 'Model linki kopyalandı ✓',
      prevModelLabel: 'Önceki model',
      nextModelLabel: 'Sonraki model',
      workshopTitle: 'Üretim Süresi & Showroom Ziyareti',
      workshopText: 'Tasarım ve ölçü onayından sonra tahmini üretim süresi 15–30 iş günüdür. Mağazada inceleme ve ölçü alma imkânı: Altınşehir Mah. Canberk Sok. 21/A, Ümraniye / İstanbul.',
      waSelectLabel: 'Mağaza WhatsApp numarasını seçin',
      waPhoneLabels: { main: 'Ana numara', second: 'İkinci numara', third: 'Üçüncü numara' },
      addToQuoteBtn: 'Teklif Listesine Ekle',
      viewQuoteNow: 'Listeyi Gör',
      addedToast: 'Teklif listenize eklendi ✓',
      drawerTitle: 'Teklif Talep Listesi',
      drawerEmptyTitle: 'Teklif listeniz şu an boş',
      drawerEmptyText: 'Ölçü ve malzeme tercihinizi girmek için katalogdan bir modele dokunun.',
      drawerBrowseBtn: 'Kataloğa Git',
      itemQty: 'Adet',
      itemDims: 'Ölçü',
      itemMaterial: 'Malzeme',
      itemColor: 'Renk',
      itemRefLink: 'Referans link',
      itemRefAttach: 'Referans görseli doğrudan WhatsApp’ta ekleyeceğim',
      itemNotesPlaceholder: 'Ürün notları (düzenlenebilir)...',
      customerNamePlaceholder: 'Adınız (isteğe bağlı)',
      customerCityPlaceholder: 'İlçe / Şehir (isteğe bağlı — örn. Ümraniye, İstanbul)',
      removeLabel: 'Ürünü sil',
      drawerNote: function (displayNum) { return 'Listeniz ' + displayNum + ' numaralı WhatsApp hattımıza düzenli bir mesaj olarak gönderilir.'; },
      depositNote: 'Not: Şu an ödeme alınmaz. Fiyat onaylandıktan sonra bir sonraki aşamada güvenli ödeme linki ile kapora ödenebilir.',
      sendWaBtn: 'WhatsApp ile Teklif İste',
      copyBtn: 'Metni Kopyala',
      clearBtn: 'Listeyi Temizle',
      copiedToast: 'Teklif özeti kopyalandı ✓',
      copyErrorToast: 'Otomatik kopyalanamadı — lütfen WhatsApp butonunu kullanın.',
      clearConfirm: 'Teklif listesindeki tüm ürünler silinsin mi?',
      longUrlToast: 'Liste uzun — WhatsApp’a yapıştırmak için metin ayrıca kopyalandı.',
      waGreeting: 'Merhaba Braina Home, aşağıdaki ürünler için özel ölçü fiyat teklifi almak istiyorum:',
      waCustomer: 'Ad Soyad',
      waLocation: 'İlçe / Şehir',
      waCode: 'Kod',
      waCategory: 'Kategori',
      waQty: 'Adet',
      waDims: 'Ölçü',
      waMaterial: 'Malzeme',
      waColor: 'Renk',
      waNotes: 'Notlar',
      waRefLink: 'Referans görsel linki',
      waModelLink: 'Model linki',
      waTargetNumber: 'Mağaza numarası',
      waRefAttachAlert: 'Referans görseli doğrudan burada WhatsApp’ta paylaşacağım',
      waTotalItems: 'Toplam kalem',
      waTotalUnits: 'Toplam adet',
      waClosing: 'Tahmini fiyat ve üretim süresi hakkında bilgi verebilir misiniz? Teşekkürler.',
      materials: {
        velvet: 'Kadife',
        wood: 'Ahşap',
        marble: 'Mermer',
        metal: 'Metal',
        custom: 'Görüşmeye göre'
      }
    }
  };

  /* ---------------------------------------------------------
   * State & Data
   * --------------------------------------------------------- */
  var categories = Array.isArray(window.BRAINA_CATEGORIES) ? window.BRAINA_CATEGORIES : [];
  var products = Array.isArray(window.BRAINA_PRODUCTS) ? window.BRAINA_PRODUCTS : [];
  var catMap = {};
  categories.forEach(function (c) { catMap[c.id] = c; });

  var state = {
    lang: getLang(),
    activeCategory: 'all',
    search: '',
    visibleCount: PAGE_SIZE,
    selectedProduct: null,
    selectedMaterial: 'custom',
    cart: loadCart(),
    selectedWa: loadSelectedWa(),
    customerName: '',
    customerCity: ''
  };

  function getLang() {
    var htmlLang = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    var q = new URLSearchParams(location.search).get('lang');
    if (q && UI[q]) return q;
    var saved = '';
    try { saved = (localStorage.getItem('braina-lang') || '').slice(0, 2).toLowerCase(); } catch (e) {}
    if (UI[htmlLang]) return htmlLang;
    if (UI[saved]) return saved;
    return 'ar';
  }
  function loadSelectedWa() {
    try {
      var saved = localStorage.getItem(WA_STORAGE_KEY);
      if (saved && SHOWROOM_PHONES.some(function (p) { return p.wa === saved; })) return saved;
    } catch (e) {}
    return DEFAULT_WA_NUMBER;
  }
  function saveSelectedWa(wa) {
    state.selectedWa = wa;
    try { localStorage.setItem(WA_STORAGE_KEY, wa); } catch (e) {}
  }
  function activePhoneObj() {
    for (var i = 0; i < SHOWROOM_PHONES.length; i++) {
      if (SHOWROOM_PHONES[i].wa === state.selectedWa) return SHOWROOM_PHONES[i];
    }
    return SHOWROOM_PHONES[0];
  }
  function modelShareUrl(code) {
    var base = location.href.split('#')[0];
    return base + '#catalog=' + encodeURIComponent(code);
  }
  function normalizeForSearch(s) {
    return String(s || '').toLowerCase().replace(/[\s\-_#]/g, '');
  }
  function t() { return UI[state.lang] || UI.ar; }
  function pick(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.ar || obj.en || obj.tr || '';
  }
  function safeImgUrl(path) {
    return encodeURI(path || '');
  }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  function validHttpUrl(u) {
    if (!u) return true;
    try {
      var parsed = new URL(u);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch (e) {
      return false;
    }
  }

  /* ---------------------------------------------------------
   * localStorage persistence
   * --------------------------------------------------------- */
  function loadCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }
  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch (e) {
      /* ignore quota / privacy errors */
    }
  }
  function totalUnits() {
    return state.cart.reduce(function (sum, item) {
      return sum + Math.max(1, parseInt(item.quantity, 10) || 1);
    }, 0);
  }

  /* ---------------------------------------------------------
   * DOM helpers
   * --------------------------------------------------------- */
  function $(id) { return document.getElementById(id); }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('bh-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
    }, 2900);
  }

  function pulseBadges() {
    ['bh-q-header-btn', 'bh-q-float-btn', 'bh-cat-open-quote'].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.classList.remove('bh-q-pulse');
      void el.offsetWidth;
      el.classList.add('bh-q-pulse');
    });
  }

  function updateBadges() {
    var count = totalUnits();
    document.querySelectorAll('[data-bh-quote-count]').forEach(function (el) {
      el.textContent = String(count);
    });
  }

  /* ---------------------------------------------------------
   * Filtering & Catalog Grid Rendering
   * --------------------------------------------------------- */
  function filteredProducts() {
    var q = state.search.trim().toLowerCase();
    var qNorm = normalizeForSearch(q);
    return products.filter(function (p) {
      if (state.activeCategory !== 'all' && p.category !== state.activeCategory) return false;
      if (!q) return true;
      var cat = catMap[p.category];
      var hay = [
        p.code,
        p.id,
        p.name && p.name.ar,
        p.name && p.name.en,
        p.name && p.name.tr,
        cat && cat.title && cat.title.ar,
        cat && cat.title && cat.title.en,
        cat && cat.title && cat.title.tr
      ].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1 || (qNorm && normalizeForSearch(hay).indexOf(qNorm) !== -1);
    });
  }

  function categoryCount(catId) {
    if (catId === 'all') return products.length;
    var n = 0;
    for (var i = 0; i < products.length; i++) {
      if (products[i].category === catId) n++;
    }
    return n;
  }

  function renderFilters() {
    var box = $('bh-cat-filters');
    if (!box) return;
    var tr = t();
    var frag = document.createDocumentFragment();

    function makeChip(id, label, count) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'bh-cat-chip';
      b.setAttribute('aria-pressed', state.activeCategory === id ? 'true' : 'false');
      var txt = document.createElement('span');
      txt.textContent = label;
      var badge = document.createElement('span');
      badge.className = 'bh-cat-chip-count';
      badge.textContent = String(count);
      b.appendChild(txt);
      b.appendChild(badge);
      b.addEventListener('click', function () {
        state.activeCategory = id;
        state.visibleCount = PAGE_SIZE;
        renderFilters();
        renderGrid();
      });
      return b;
    }

    frag.appendChild(makeChip('all', tr.allCategory, categoryCount('all')));
    categories.forEach(function (c) {
      var cnt = categoryCount(c.id);
      if (cnt > 0) frag.appendChild(makeChip(c.id, pick(c.title), cnt));
    });

    box.innerHTML = '';
    box.appendChild(frag);
  }

  function renderGrid() {
    var grid = $('bh-cat-grid');
    var empty = $('bh-cat-empty');
    var meta = $('bh-cat-meta');
    var moreWrap = $('bh-cat-more-wrap');
    var moreBtn = $('bh-cat-more-btn');
    if (!grid) return;

    var tr = t();
    var list = filteredProducts();
    var slice = list.slice(0, state.visibleCount);

    if (meta) meta.textContent = tr.showing(slice.length, list.length);
    if (empty) {
      empty.textContent = tr.empty;
      empty.hidden = list.length > 0;
    }

    var frag = document.createDocumentFragment();
    slice.forEach(function (p) {
      var cat = catMap[p.category];
      var card = document.createElement('article');
      card.className = 'bh-prod-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', pick(p.name));

      var media = document.createElement('div');
      media.className = 'bh-prod-media';
      var img = document.createElement('img');
      img.src = safeImgUrl(p.image);
      img.alt = pick(p.name);
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);

      var code = document.createElement('span');
      code.className = 'bh-prod-code';
      code.textContent = p.code;
      media.appendChild(code);

      var tag = document.createElement('span');
      tag.className = 'bh-prod-quote-tag';
      tag.textContent = tr.quoteBadge;
      media.appendChild(tag);

      var body = document.createElement('div');
      body.className = 'bh-prod-body';

      var catEl = document.createElement('span');
      catEl.className = 'bh-prod-cat';
      catEl.textContent = cat ? pick(cat.title) : '';

      var titleEl = document.createElement('h3');
      titleEl.className = 'bh-prod-title';
      titleEl.textContent = pick(p.name);

      var hintEl = document.createElement('p');
      hintEl.className = 'bh-prod-hint';
      hintEl.textContent = pick(p.priceHint);

      var cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'bh-prod-cta';
      cta.textContent = tr.customizeBtn;

      body.appendChild(catEl);
      body.appendChild(titleEl);
      body.appendChild(hintEl);
      body.appendChild(cta);

      card.appendChild(media);
      card.appendChild(body);

      function openHandler() { openConfigurator(p); }
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
      cta.addEventListener('click', function (e) {
        e.stopPropagation();
        openHandler();
      });

      frag.appendChild(card);
    });

    grid.innerHTML = '';
    grid.appendChild(frag);

    var remaining = list.length - slice.length;
    if (moreWrap && moreBtn) {
      moreWrap.hidden = remaining <= 0;
      moreBtn.textContent = tr.loadMore(remaining);
    }
  }

  /* ---------------------------------------------------------
   * Configurator Modal
   * --------------------------------------------------------- */
  function renderMaterialChips(product) {
    var box = $('bh-m-materials');
    if (!box) return;
    var tr = t();
    var allMatKeys = ['velvet', 'wood', 'marble', 'metal', 'custom'];
    var preferred = Array.isArray(product.materials) ? product.materials : allMatKeys;
    var ordered = preferred.slice();
    allMatKeys.forEach(function (k) {
      if (ordered.indexOf(k) === -1) ordered.push(k);
    });

    box.innerHTML = '';
    ordered.forEach(function (key) {
      var label = tr.materials[key] || key;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bh-mat-chip';
      btn.textContent = label;
      btn.setAttribute('data-mat', key);
      btn.setAttribute('aria-pressed', state.selectedMaterial === key ? 'true' : 'false');
      btn.addEventListener('click', function () {
        state.selectedMaterial = key;
        box.querySelectorAll('.bh-mat-chip').forEach(function (el) {
          el.setAttribute('aria-pressed', el.getAttribute('data-mat') === key ? 'true' : 'false');
        });
      });
      box.appendChild(btn);
    });
  }

  function modalProductList() {
    var list = filteredProducts();
    if (state.selectedProduct && !list.some(function (x) { return x.id === state.selectedProduct.id; })) {
      return products;
    }
    return list;
  }

  function preloadAdjacentImages(product) {
    var list = modalProductList();
    var idx = list.findIndex(function (x) { return x.id === product.id; });
    if (idx === -1) return;
    [idx - 1, idx + 1].forEach(function (i) {
      var target = list[i];
      if (target && target.image) {
        var pre = new Image();
        pre.src = safeImgUrl(target.image);
      }
    });
  }

  function stepModal(delta) {
    if (!state.selectedProduct) return;
    var list = modalProductList();
    if (list.length < 2) return;
    var idx = list.findIndex(function (x) { return x.id === state.selectedProduct.id; });
    if (idx === -1) return;
    var next = list[(idx + delta + list.length) % list.length];
    openConfigurator(next);
  }

  function openConfigurator(product) {
    var modal = $('bh-custom-modal');
    if (!modal || !product) return;

    state.selectedProduct = product;
    state.selectedMaterial = 'custom';
    var cat = catMap[product.category];

    $('bh-m-code').textContent = product.code;
    $('bh-m-cat').textContent = cat ? pick(cat.title) : '';
    $('bh-m-img').src = safeImgUrl(product.image);
    $('bh-m-img').alt = pick(product.name);
    $('bh-m-title').textContent = pick(product.name);
    $('bh-m-desc').textContent = pick(product.description);
    $('bh-m-price-hint').textContent = pick(product.priceHint);

    // Toggle prev/next visibility when browsing filtered list
    var hasMultiple = modalProductList().length > 1;
    if ($('bh-m-prev')) $('bh-m-prev').hidden = !hasMultiple;
    if ($('bh-m-next')) $('bh-m-next').hidden = !hasMultiple;

    // Reset form fields
    $('bh-m-w').value = '';
    $('bh-m-h').value = '';
    $('bh-m-d').value = '';
    $('bh-m-dim-note').value = '';
    $('bh-m-color').value = '';
    $('bh-m-qty').value = '1';
    $('bh-m-notes').value = '';
    $('bh-m-ref-url').value = '';
    $('bh-m-ref-attach').checked = false;
    $('bh-m-ref-error').hidden = true;

    renderMaterialChips(product);
    preloadAdjacentImages(product);

    if (typeof modal.showModal === 'function' && !modal.open) modal.showModal();
    else if (!modal.hasAttribute('open')) modal.setAttribute('open', '');
  }

  function shareCurrentModel() {
    var p = state.selectedProduct;
    if (!p) return;
    var url = modelShareUrl(p.code);
    var tr = t();
    if (navigator.share) {
      navigator.share({
        title: 'Braina Home — ' + pick(p.name),
        text: p.code + ' — ' + pick(p.name),
        url: url
      }).catch(function () { /* user cancelled */ });
      return;
    }
    copyToClipboard(url).then(function (ok) {
      showToast(ok ? tr.shareCopiedToast : url);
    });
  }

  function closeConfigurator() {
    var modal = $('bh-custom-modal');
    if (!modal) return;
    if (typeof modal.close === 'function' && modal.open) modal.close();
    else modal.removeAttribute('open');
  }

  function handleAddToQuote(e) {
    e.preventDefault();
    var p = state.selectedProduct;
    if (!p) return;

    var tr = t();
    var refUrl = $('bh-m-ref-url').value.trim();
    var refErr = $('bh-m-ref-error');
    if (refUrl && !validHttpUrl(refUrl)) {
      refErr.textContent = tr.refInvalidUrl;
      refErr.hidden = false;
      $('bh-m-ref-url').focus();
      return;
    }
    refErr.hidden = true;

    var qty = Math.max(1, parseInt($('bh-m-qty').value, 10) || 1);
    var w = $('bh-m-w').value.trim();
    var h = $('bh-m-h').value.trim();
    var d = $('bh-m-d').value.trim();
    var dimNote = $('bh-m-dim-note').value.trim();
    var color = $('bh-m-color').value.trim();
    var notes = $('bh-m-notes').value.trim();
    var attachOnWa = $('bh-m-ref-attach').checked;

    var item = {
      uid: Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      productId: p.id,
      code: p.code,
      category: p.category,
      image: p.image,
      name: p.name,
      width: w,
      height: h,
      depth: d,
      dimNote: dimNote,
      materialKey: state.selectedMaterial || 'custom',
      color: color,
      quantity: qty,
      notes: notes,
      refUrl: refUrl,
      refAttachOnWa: attachOnWa
    };

    state.cart.push(item);
    saveCart();
    updateBadges();
    pulseBadges();
    renderDrawer();
    closeConfigurator();
    showToast(tr.addedToast);
  }

  /* ---------------------------------------------------------
   * Quote Cart Drawer
   * --------------------------------------------------------- */
  function formatDimensions(item) {
    var parts = [];
    if (item.width || item.height || item.depth) {
      var w = item.width || '?';
      var h = item.height || '?';
      var d = item.depth || '?';
      parts.push(w + ' × ' + h + ' × ' + d + ' cm');
    }
    if (item.dimNote) parts.push(item.dimNote);
    return parts.join(' — ');
  }

  function openDrawer() {
    renderDrawer();
    $('bh-drawer-backdrop').classList.add('open');
    $('bh-quote-drawer').classList.add('open');
    $('bh-quote-drawer').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    $('bh-drawer-backdrop').classList.remove('open');
    $('bh-quote-drawer').classList.remove('open');
    $('bh-quote-drawer').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderDrawer() {
    var body = $('bh-drawer-body');
    var foot = $('bh-drawer-foot');
    if (!body || !foot) return;

    var tr = t();
    body.innerHTML = '';

    if (state.cart.length === 0) {
      foot.hidden = true;
      var empty = document.createElement('div');
      empty.className = 'bh-drawer-empty';
      empty.innerHTML =
        '<div class="bh-drawer-empty-icon">' +
          '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>' +
            '<rect x="9" y="3" width="6" height="4" rx="1"/>' +
            '<line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>' +
          '</svg>' +
        '</div>' +
        '<strong>' + esc(tr.drawerEmptyTitle) + '</strong>' +
        '<p style="margin:0;font-size:.86rem;">' + esc(tr.drawerEmptyText) + '</p>';
      var browse = document.createElement('button');
      browse.type = 'button';
      browse.className = 'bh-btn-ghost';
      browse.textContent = tr.drawerBrowseBtn;
      browse.addEventListener('click', function () {
        closeDrawer();
        var sec = $('catalog');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      });
      empty.appendChild(browse);
      body.appendChild(empty);
      return;
    }

    foot.hidden = false;

    state.cart.forEach(function (item, idx) {
      var cat = catMap[item.category];
      var card = document.createElement('div');
      card.className = 'bh-q-item';

      var dims = formatDimensions(item);
      var matLabel = tr.materials[item.materialKey] || item.materialKey || tr.materials.custom;

      var specLines = [];
      specLines.push('<strong>' + esc(tr.itemMaterial) + ':</strong> ' + esc(matLabel) + (item.color ? ' (' + esc(item.color) + ')' : ''));
      if (dims) specLines.push('<strong>' + esc(tr.itemDims) + ':</strong> ' + esc(dims));

      var refHtml = '';
      if (item.refUrl && validHttpUrl(item.refUrl)) {
        refHtml += '<div class="bh-q-item-ref">🔗 ' + esc(tr.itemRefLink) + ': <a href="' + esc(item.refUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(item.refUrl) + '</a></div>';
      }
      if (item.refAttachOnWa) {
        refHtml += '<div class="bh-q-item-ref">📷 ' + esc(tr.itemRefAttach) + '</div>';
      }

      card.innerHTML =
        '<div class="bh-q-item-top">' +
          '<img class="bh-q-item-thumb" src="' + esc(safeImgUrl(item.image)) + '" alt="' + esc(pick(item.name)) + '">' +
          '<div class="bh-q-item-info">' +
            '<p class="bh-q-item-name">' + esc(pick(item.name)) + '</p>' +
            '<div class="bh-q-item-meta">' + esc(item.code) + (cat ? ' · ' + esc(pick(cat.title)) : '') + '</div>' +
            '<div class="bh-q-item-spec">' + specLines.join('<br>') + '</div>' +
          '</div>' +
          '<button type="button" class="bh-q-item-remove" aria-label="' + esc(tr.removeLabel) + '" title="' + esc(tr.removeLabel) + '">&times;</button>' +
        '</div>' +
        refHtml +
        '<div class="bh-q-item-controls">' +
          '<span style="font-size:.82rem;color:rgba(237,230,218,.78);">' + esc(tr.itemQty) + '</span>' +
          '<div class="bh-qty-control">' +
            '<button type="button" data-step="-1" aria-label="-">−</button>' +
            '<input type="number" min="1" value="' + esc(item.quantity) + '" aria-label="' + esc(tr.itemQty) + '">' +
            '<button type="button" data-step="1" aria-label="+">+</button>' +
          '</div>' +
        '</div>';

      var notesEl = document.createElement('textarea');
      notesEl.className = 'bh-q-item-notes';
      notesEl.placeholder = tr.itemNotesPlaceholder;
      notesEl.value = item.notes || '';
      notesEl.addEventListener('input', function () {
        state.cart[idx].notes = notesEl.value;
        saveCart();
      });
      card.appendChild(notesEl);

      card.querySelector('.bh-q-item-remove').addEventListener('click', function () {
        state.cart.splice(idx, 1);
        saveCart();
        updateBadges();
        renderDrawer();
      });

      var qtyInput = card.querySelector('.bh-qty-control input');
      function setQty(next) {
        var v = Math.max(1, parseInt(next, 10) || 1);
        state.cart[idx].quantity = v;
        qtyInput.value = String(v);
        saveCart();
        updateBadges();
      }
      card.querySelector('[data-step="-1"]').addEventListener('click', function () { setQty(state.cart[idx].quantity - 1); });
      card.querySelector('[data-step="1"]').addEventListener('click', function () { setQty(state.cart[idx].quantity + 1); });
      qtyInput.addEventListener('change', function () { setQty(qtyInput.value); });

      body.appendChild(card);
    });

    // Optional customer name & location inputs
    var cust = document.createElement('div');
    cust.className = 'bh-drawer-customer';
    var nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.className = 'bh-input';
    nameInput.placeholder = tr.customerNamePlaceholder;
    nameInput.value = state.customerName;
    nameInput.addEventListener('input', function () { state.customerName = nameInput.value; });

    var cityInput = document.createElement('input');
    cityInput.type = 'text';
    cityInput.className = 'bh-input';
    cityInput.placeholder = tr.customerCityPlaceholder;
    cityInput.value = state.customerCity;
    cityInput.addEventListener('input', function () { state.customerCity = cityInput.value; });

    cust.appendChild(nameInput);
    cust.appendChild(cityInput);
    body.appendChild(cust);
  }

  /* ---------------------------------------------------------
   * WhatsApp Quote Message Builder
   * --------------------------------------------------------- */
  function buildWhatsAppMessage() {
    var tr = t();
    var phone = activePhoneObj();
    var lines = [];
    lines.push(tr.waGreeting);
    lines.push(tr.waTargetNumber + ': ' + phone.display);
    lines.push('━━━━━━━━━━━━━━━━');

    if (state.customerName.trim()) {
      lines.push(tr.waCustomer + ': ' + state.customerName.trim());
    }
    if (state.customerCity.trim()) {
      lines.push(tr.waLocation + ': ' + state.customerCity.trim());
    }
    if (state.customerName.trim() || state.customerCity.trim()) {
      lines.push('━━━━━━━━━━━━━━━━');
    }

    state.cart.forEach(function (item, idx) {
      var cat = catMap[item.category];
      var matLabel = tr.materials[item.materialKey] || item.materialKey || tr.materials.custom;
      var dims = formatDimensions(item);

      lines.push((idx + 1) + ') ' + pick(item.name));
      lines.push('   • ' + tr.waCode + ': ' + item.code);
      if (cat) lines.push('   • ' + tr.waCategory + ': ' + pick(cat.title));
      lines.push('   • ' + tr.waQty + ': ' + (Math.max(1, parseInt(item.quantity, 10) || 1)));
      if (dims) lines.push('   • ' + tr.waDims + ': ' + dims);
      lines.push('   • ' + tr.waMaterial + ': ' + matLabel);
      if (item.color) lines.push('   • ' + tr.waColor + ': ' + item.color);
      if (item.notes && item.notes.trim()) lines.push('   • ' + tr.waNotes + ': ' + item.notes.trim());
      if (item.refUrl && item.refUrl.trim()) {
        lines.push('   • ' + tr.waRefLink + ': ' + item.refUrl.trim());
      }
      if (item.refAttachOnWa) {
        lines.push('   • 📷 ' + tr.waRefAttachAlert);
      }
      lines.push('   • ' + tr.waModelLink + ': ' + modelShareUrl(item.code));
      lines.push('');
    });

    lines.push('━━━━━━━━━━━━━━━━');
    lines.push(tr.waTotalItems + ': ' + state.cart.length);
    lines.push(tr.waTotalUnits + ': ' + totalUnits());
    lines.push('');
    lines.push(tr.waClosing);

    return lines.join('\n');
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  /* ---------------------------------------------------------
   * Quote Submission + Phase 2 Deposit Payment Placeholder
   * --------------------------------------------------------- */
  function handleQuoteSubmit() {
    if (state.cart.length === 0) return;
    var tr = t();
    var phone = activePhoneObj();
    var message = buildWhatsAppMessage();
    var encoded = encodeURIComponent(message);
    var waUrl = 'https://wa.me/' + phone.wa + '?text=' + encoded;

    // =========================================================================
    // [PHASE 2 PLACEHOLDER] — DEPOSIT / ADVANCE PAYMENT INTEGRATION HOOK
    // -------------------------------------------------------------------------
    // After the showroom approves the custom quote with the customer, replace
    // or extend this flow with a backend endpoint / payment gateway link such as:
    //   • PayTR (iFrame / Link API) — Turkey TRY / Card installments
    //   • iyzico (Checkout Form / Payment Link)
    //   • Custom payment link generated by Braina Home sales team
    //
    // Example future hook:
    //   var payload = {
    //     lang: state.lang,
    //     customer: { name: state.customerName, city: state.customerCity },
    //     items: state.cart,
    //     depositPercent: 30, // e.g., 30% deposit after quote approval
    //     paymentProvider: null // 'paytr' | 'iyzico' | 'custom_link'
    //   };
    //   // fetch('https://api.brainahome.com/quotes/create', { method: 'POST', body: JSON.stringify(payload) })
    //   //   .then(res => res.json())
    //   //   .then(data => { if (data.paymentUrl) window.location.href = data.paymentUrl; });
    // =========================================================================

    if (waUrl.length > 6000) {
      copyToClipboard(message);
      showToast(tr.longUrlToast);
    }

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  /* ---------------------------------------------------------
   * Language Sync (AR / EN / TR)
   * --------------------------------------------------------- */
  function applyLanguage() {
    state.lang = getLang();
    var tr = t();

    var setText = function (id, val) {
      var el = $(id);
      if (el) el.textContent = val;
    };
    var setPh = function (id, val) {
      var el = $(id);
      if (el) el.placeholder = val;
    };

    setText('bh-nav-catalog', tr.navLink);
    setText('bh-q-header-label', tr.headerQuote);
    setText('bh-q-float-label', tr.floatQuote);
    setText('bh-cat-eyebrow', tr.eyebrow);
    setText('bh-cat-title', tr.title);
    setText('bh-cat-subtitle', tr.subtitle);
    setText('bh-cat-open-quote-label', tr.openQuoteBtn);
    setPh('bh-cat-search', tr.searchPlaceholder);

    setText('bh-step-1-title', tr.step1Title);
    setText('bh-step-1-text', tr.step1Text);
    setText('bh-step-2-title', tr.step2Title);
    setText('bh-step-2-text', tr.step2Text);
    setText('bh-step-3-title', tr.step3Title);
    setText('bh-step-3-text', tr.step3Text);

    // Modal labels
    setText('bh-m-price-label', tr.pricingLabel);
    setText('bh-m-dims-label', tr.dimsLabel);
    setText('bh-m-w-label', tr.width);
    setText('bh-m-h-label', tr.height);
    setText('bh-m-d-label', tr.depth);
    setPh('bh-m-dim-note', tr.dimNotePlaceholder);
    setText('bh-m-mat-label', tr.materialLabel);
    setPh('bh-m-color', tr.colorPlaceholder);
    setText('bh-m-qty-label', tr.qtyLabel);
    setText('bh-m-notes-label', tr.notesLabel);
    setPh('bh-m-notes', tr.notesPlaceholder);
    setText('bh-m-ref-title', tr.refTitle);
    setPh('bh-m-ref-url', tr.refUrlPlaceholder);
    setText('bh-m-ref-hint', tr.refUrlHint);
    setText('bh-m-ref-attach-label', tr.refAttachLabel);
    setText('bh-m-submit', tr.addToQuoteBtn);
    setText('bh-m-open-list', tr.viewQuoteNow);
    setText('bh-m-workshop-title', tr.workshopTitle);
    setText('bh-m-workshop-text', tr.workshopText);
    if ($('bh-m-share')) {
      $('bh-m-share').setAttribute('aria-label', tr.shareBtnLabel);
      $('bh-m-share').setAttribute('title', tr.shareBtnLabel);
    }
    if ($('bh-m-prev')) $('bh-m-prev').setAttribute('aria-label', tr.prevModelLabel);
    if ($('bh-m-next')) $('bh-m-next').setAttribute('aria-label', tr.nextModelLabel);

    // Drawer labels & WA selector
    setText('bh-drawer-title-text', tr.drawerTitle);
    setText('bh-wa-select-label', tr.waSelectLabel);
    var waSel = $('bh-wa-select');
    if (waSel) {
      waSel.innerHTML = '';
      SHOWROOM_PHONES.forEach(function (ph) {
        var opt = document.createElement('option');
        opt.value = ph.wa;
        opt.textContent = ph.display + ' — ' + (tr.waPhoneLabels[ph.key] || ph.key);
        if (ph.wa === state.selectedWa) opt.selected = true;
        waSel.appendChild(opt);
      });
    }
    setText('bh-drawer-note', tr.drawerNote(activePhoneObj().display));
    setText('bh-deposit-notice', tr.depositNote);
    setText('bh-wa-submit-label', tr.sendWaBtn);
    setText('bh-copy-quote', tr.copyBtn);
    setText('bh-clear-quote', tr.clearBtn);

    if (state.selectedProduct) {
      var cat = catMap[state.selectedProduct.category];
      setText('bh-m-cat', cat ? pick(cat.title) : '');
      setText('bh-m-title', pick(state.selectedProduct.name));
      setText('bh-m-desc', pick(state.selectedProduct.description));
      setText('bh-m-price-hint', pick(state.selectedProduct.priceHint));
      renderMaterialChips(state.selectedProduct);
    }

    renderFilters();
    renderGrid();
    renderDrawer();
    updateBadges();
  }

  /* ---------------------------------------------------------
   * Init & Event Wiring
   * --------------------------------------------------------- */
  function init() {
    if (!$('catalog')) return;

    var search = $('bh-cat-search');
    if (search) {
      search.addEventListener('input', function () {
        state.search = search.value;
        state.visibleCount = PAGE_SIZE;
        renderGrid();
      });
    }

    var moreBtn = $('bh-cat-more-btn');
    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        state.visibleCount += PAGE_SIZE;
        renderGrid();
      });
    }

    // Open quote drawer triggers
    ['bh-q-header-btn', 'bh-q-float-btn', 'bh-cat-open-quote'].forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener('click', openDrawer);
    });
    var mOpenList = $('bh-m-open-list');
    if (mOpenList) {
      mOpenList.addEventListener('click', function () {
        closeConfigurator();
        openDrawer();
      });
    }

    // Drawer close
    if ($('bh-drawer-close')) $('bh-drawer-close').addEventListener('click', closeDrawer);
    if ($('bh-drawer-backdrop')) $('bh-drawer-backdrop').addEventListener('click', closeDrawer);

    // Drawer footer actions
    if ($('bh-wa-select')) {
      $('bh-wa-select').addEventListener('change', function () {
        saveSelectedWa($('bh-wa-select').value);
        var dn = $('bh-drawer-note');
        if (dn) dn.textContent = t().drawerNote(activePhoneObj().display);
      });
    }
    if ($('bh-wa-submit')) $('bh-wa-submit').addEventListener('click', handleQuoteSubmit);
    if ($('bh-copy-quote')) {
      $('bh-copy-quote').addEventListener('click', function () {
        if (state.cart.length === 0) return;
        copyToClipboard(buildWhatsAppMessage()).then(function (ok) {
          showToast(ok ? t().copiedToast : t().copyErrorToast);
        });
      });
    }
    if ($('bh-clear-quote')) {
      $('bh-clear-quote').addEventListener('click', function () {
        if (state.cart.length === 0) return;
        if (window.confirm(t().clearConfirm)) {
          state.cart = [];
          saveCart();
          updateBadges();
          renderDrawer();
        }
      });
    }

    // Modal controls
    var modal = $('bh-custom-modal');
    if ($('bh-m-close')) $('bh-m-close').addEventListener('click', closeConfigurator);
    if ($('bh-m-share')) $('bh-m-share').addEventListener('click', shareCurrentModel);
    if ($('bh-m-prev')) $('bh-m-prev').addEventListener('click', function () { stepModal(-1); });
    if ($('bh-m-next')) $('bh-m-next').addEventListener('click', function () { stepModal(1); });
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeConfigurator();
      });
      modal.addEventListener('keydown', function (e) {
        var tag = (e.target && e.target.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
        if (e.key === 'ArrowLeft') stepModal(-1);
        if (e.key === 'ArrowRight') stepModal(1);
      });
    }
    var mQtyInput = $('bh-m-qty');
    if ($('bh-m-qty-dec')) {
      $('bh-m-qty-dec').addEventListener('click', function () {
        mQtyInput.value = String(Math.max(1, (parseInt(mQtyInput.value, 10) || 1) - 1));
      });
    }
    if ($('bh-m-qty-inc')) {
      $('bh-m-qty-inc').addEventListener('click', function () {
        mQtyInput.value = String(Math.max(1, (parseInt(mQtyInput.value, 10) || 1) + 1));
      });
    }
    if ($('bh-custom-form')) $('bh-custom-form').addEventListener('submit', handleAddToQuote);

    // Escape closes drawer
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && $('bh-quote-drawer') && $('bh-quote-drawer').classList.contains('open')) {
        closeDrawer();
      }
    });

    // Sync automatically whenever site language changes
    new MutationObserver(function () {
      var nextLang = getLang();
      if (nextLang !== state.lang) applyLanguage();
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang', 'dir']
    });

    applyLanguage();

    // Open model directly when visiting a shared deep link (#catalog=BH-BR-001)
    function checkDeepLink() {
      var h = decodeURIComponent(location.hash || '');
      var m = h.match(/^#catalog=(.+)$/i);
      if (!m) return;
      var codeNorm = normalizeForSearch(m[1]);
      var found = products.find(function (p) {
        return normalizeForSearch(p.code) === codeNorm || normalizeForSearch(p.id) === codeNorm;
      });
      if (found) {
        state.activeCategory = 'all';
        renderFilters();
        renderGrid();
        var sec = $('catalog');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        openConfigurator(found);
      }
    }
    checkDeepLink();
    window.addEventListener('hashchange', checkDeepLink);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
