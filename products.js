/* Braina Home — Custom-Quote Catalog Data (products.js)
 * Built directly from existing images/ folders without modifying or deleting any image.
 * Every product exposes:
 *   id, code, category, image, name {ar,en,tr}, description {ar,en,tr},
 *   pricingType: "custom_quote", priceHint {ar,en,tr}, materials[]
 * NO fixed final prices — all items are custom-made and quoted per order.
 * Edit categories, titles, priceHint, or add new models anytime.
 */
(function (global) {
  'use strict';

  global.BRAINA_CATEGORIES = [
    {
        "id":  "bedroom",
        "code":  "BR",
        "materials":  [
                          "wood",
                          "velvet",
                          "marble",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to dimensions, material \u0026 finish",
                     "ar":  "يُحدَّد السعر حسب المقاس والخامة والتشطيب",
                     "tr":  "Fiyat; ölçü, malzeme ve işçiliğe göre belirlenir"
                 },
        "desc":  {
                     "en":  "Bespoke bedroom crafted to your exact room dimensions and finish preferences using premium woods and fabrics, with optional LED lighting and custom drawer layouts.",
                     "ar":  "تصميم وتفصيل غرفة نوم كاملة حسب مقاسات المساحة وذوقكم من أجود الأخشاب والأقمشة الفاخرة مع إمكانية إضافة إضاءة مخفية وتعديل توزيع الأدراج.",
                     "tr":  "Oda ölçülerinize ve zevkinize özel olarak birinci sınıf ahşap ve kumaşlarla üretilen yatak odası; gizli LED aydınlatma ve özel çekmece düzeni seçenekleriyle."
                 },
        "title":  {
                      "en":  "Bedrooms",
                      "ar":  "غرف النوم",
                      "tr":  "Yatak Odaları"
                  }
    },
    {
        "id":  "kids-room",
        "code":  "KR",
        "materials":  [
                          "wood",
                          "velvet",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to pieces, dimensions \u0026 material",
                     "ar":  "يُحدَّد السعر حسب عدد القطع والمقاس والخامة",
                     "tr":  "Fiyat; parça sayısı, ölçü ve malzemeye göre belirlenir"
                 },
        "desc":  {
                     "en":  "Practical and safe custom kids or youth room built to measure with integrated wardrobes, study desk, and tailored colors and storage.",
                     "ar":  "غرفة أطفال أو شباب عملية وآمنة تُنفَّذ حسب المقاس مع خزائن مدمجة ومكتب دراسة وتخصيص كامل للألوان والتخزين الداخلي.",
                     "tr":  "Gömme dolap, çalışma masası ve kişiye özel renk ile iç depolama seçenekleriyle ölçüye özel üretilen fonksiyonel çocuk ve genç odası."
                 },
        "title":  {
                      "en":  "Kids \u0026 Youth Rooms",
                      "ar":  "غرف الأطفال والشباب",
                      "tr":  "Çocuk ve Genç Odaları"
                  }
    },
    {
        "id":  "dressing-room",
        "code":  "DR",
        "materials":  [
                          "wood",
                          "marble",
                          "metal",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to layout size \u0026 interior fittings",
                     "ar":  "يُحدَّد السعر حسب مساحة الخزانة والتقسيم الداخلي",
                     "tr":  "Fiyat; dolap ölçüsü ve iç aksesuarlara göre belirlenir"
                 },
        "desc":  {
                     "en":  "Made-to-measure dressing room wardrobes and consoles engineered with smart organizers, integrated lighting, and soft-close drawers.",
                     "ar":  "خزائن غرف ملابس ودرسوار مفصّلة على كامل الجدار أو المساحة المتاحة مع تقسيمات ذكية وإضاءة داخلية وأدراج بسحب ناعم.",
                     "tr":  "Akıllı bölme düzeni, iç aydınlatma ve frenli çekmecelerle mekânınıza özel ölçüde üretilen giyinme odası ve dresuar tasarımları."
                 },
        "title":  {
                      "en":  "Dressing Rooms",
                      "ar":  "غرف الملابس والدرسوار",
                      "tr":  "Giyinme Odaları \u0026 Dresuar"
                  }
    },
    {
        "id":  "entryway-unit",
        "code":  "VS",
        "materials":  [
                          "wood",
                          "marble",
                          "metal",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to width, height \u0026 finish",
                     "ar":  "يُحدَّد السعر حسب العرض والارتفاع والخامة",
                     "tr":  "Fiyat; genişlik, yükseklik ve malzemeye göre belirlenir"
                 },
        "desc":  {
                     "en":  "Luxury entryway unit (Vestiyer) tailored to your hallway with dedicated coat and shoe storage, mirrors, and warm ambient lighting.",
                     "ar":  "خزانة مدخل (Vestiyer) فاخرة تُنفَّذ حسب مقاس الممر مع أماكن مخصصة للمعاطف والأحذية ومرايا وإضاءة ترحيبية دافئة.",
                     "tr":  "Antre ölçünüze özel olarak üretilen; portmanto, ayakkabılık, ayna ve sıcak LED aydınlatma detaylı lüks vestiyer ünitesi."
                 },
        "title":  {
                      "en":  "Entryway Units (Vestiyer)",
                      "ar":  "خزائن المدخل (Vestiyer)",
                      "tr":  "Vestiyer \u0026 Antre"
                  }
    },
    {
        "id":  "coffee-bar",
        "code":  "CB",
        "materials":  [
                          "marble",
                          "wood",
                          "metal",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to size, countertop \u0026 wood finish",
                     "ar":  "يُحدَّد السعر حسب المقاس ونوع السطح والخشب",
                     "tr":  "Fiyat; ölçü, tezgâh ve ahşap seçimine göre belirlenir"
                 },
        "desc":  {
                     "en":  "Refined custom coffee bar crafted to fit your corner with durable marble or wood countertop, display shelves, and warm accent lighting.",
                     "ar":  "ركن قهوة أنيق ومفصّل حسب المساحة مع سطح رخام أو خشب مقاوم، أرفف عرض وإضاءة خافتة لإبراز جمال الضيافة.",
                     "tr":  "Dayanıklı mermer veya ahşap tezgâh, sergileme rafları ve sıcak aydınlatma ile alanınıza özel üretilen şık kahve köşesi."
                 },
        "title":  {
                      "en":  "Coffee Bar",
                      "ar":  "ركن القهوة",
                      "tr":  "Kahve Köşesi"
                  }
    },
    {
        "id":  "fireplace",
        "code":  "FP",
        "materials":  [
                          "marble",
                          "wood",
                          "metal",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to wall width, fireplace \u0026 materials",
                     "ar":  "يُحدَّد السعر حسب عرض الجدار ومقاس المدفأة والخامات",
                     "tr":  "Fiyat; duvar genişliği, şömine ve malzemeye göre belirlenir"
                 },
        "desc":  {
                     "en":  "Integrated TV and electric fireplace feature wall tailored to your living space in marble, wood slats, and concealed luxury lighting.",
                     "ar":  "جدار تلفاز متكامل مع مدفأة كهربائية مدمجة يُنفَّذ حسب مقاس الصالة بخامات الرخام والخشب والإضاءة المخفية الفاخرة.",
                     "tr":  "Salon ölçünüze özel olarak mermer, ahşap çıta ve gizli LED aydınlatma ile tasarlanan elektrikli şömineli TV duvarı."
                 },
        "title":  {
                      "en":  "TV \u0026 Fireplace Walls",
                      "ar":  "جدران التلفاز مع مدفأة",
                      "tr":  "TV Ünitesi \u0026 Şömine"
                  }
    },
    {
        "id":  "living-room",
        "code":  "LR",
        "materials":  [
                          "marble",
                          "wood",
                          "velvet",
                          "metal",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to dimensions, details \u0026 materials",
                     "ar":  "يُحدَّد السعر حسب المقاس والتفاصيل والخامات",
                     "tr":  "Fiyat; ölçü, detaylar ve malzemeye göre belirlenir"
                 },
        "desc":  {
                     "en":  "Custom living room cabinetry and TV wall designed to your exact measurements with harmonized marble, wood, and gold or black accents.",
                     "ar":  "تصميم وتنفيذ ديكور الصالة وجدار التلفاز بمقاساتكم الدقيقة مع تناسق الرخام والخشب واللمسات المعدنية الذهبية أو السوداء.",
                     "tr":  "Mermer, ahşap ve altın/siyah metal detayların uyumuyla salonunuza tam ölçüde üretilen TV ünitesi ve salon mobilyası."
                 },
        "title":  {
                      "en":  "Living Rooms \u0026 TV Walls",
                      "ar":  "الصالات وجدران التلفاز",
                      "tr":  "Salon \u0026 TV Üniteleri"
                  }
    },
    {
        "id":  "kitchen",
        "code":  "KT",
        "materials":  [
                          "wood",
                          "marble",
                          "metal",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced per linear meter, finish \u0026 countertop",
                     "ar":  "يُحدَّد السعر حسب المتر الطولي والخامة والسطح",
                     "tr":  "Fiyat; metretül ölçüsü, kapak ve tezgâha göre belirlenir"
                 },
        "desc":  {
                     "en":  "Bespoke kitchen crafted with moisture- and heat-resistant materials, soft-close hardware, and ergonomic layout tailored to your home.",
                     "ar":  "مطبخ مفصّل حسب القياس بخامات مقاومة للرطوبة والحرارة، مفصلات وأدراج هيدروليكية فاخرة وتوزيع عملي يناسب مساحتكم.",
                     "tr":  "Nem ve ısıya dayanıklı malzemeler, frenli mekanizmalar ve ergonomik yerleşimle evinize özel ölçüde üretilen mutfak dolapları."
                 },
        "title":  {
                      "en":  "Kitchens",
                      "ar":  "المطابخ",
                      "tr":  "Mutfaklar"
                  }
    },
    {
        "id":  "dining-room",
        "code":  "DN",
        "materials":  [
                          "marble",
                          "wood",
                          "velvet",
                          "metal",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to size, chair count \u0026 material",
                     "ar":  "يُحدَّد السعر حسب المقاس وعدد الكراسي والخامة",
                     "tr":  "Fiyat; ölçü, sandalye sayısı ve malzemeye göre belirlenir"
                 },
        "desc":  {
                     "en":  "Custom dining table and sideboard console built to your seating count and room size in natural wood or refined marble finishes.",
                     "ar":  "طاولة طعام وكونسول (بوفيه) مفصّلة حسب عدد المقاعد ومساحة الغرفة بلمسات خشب طبيعي أو رخام فاخر وتشطيب متقن.",
                     "tr":  "Kişi sayınıza ve oda ölçünüze göre doğal ahşap veya lüks mermer detaylarla üretilen yemek masası ve konsol takımı."
                 },
        "title":  {
                      "en":  "Dining Rooms",
                      "ar":  "غرف الطعام",
                      "tr":  "Yemek Odaları"
                  }
    },
    {
        "id":  "coffee-table",
        "code":  "CT",
        "materials":  [
                          "marble",
                          "wood",
                          "metal",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to dimensions \u0026 top material",
                     "ar":  "يُحدَّد السعر حسب الأبعاد ونوع الرخام أو الخشب",
                     "tr":  "Fiyat; ölçülere ve tabla malzemesine göre belirlenir"
                 },
        "desc":  {
                     "en":  "Custom coffee table or nesting set proportioned to your sofa, available in natural marble, fine wood, or sculpted metal bases.",
                     "ar":  "طاولة قهوة أو طقم طاولات خدمة بتصميم خاص وأبعاد ملائمة للكنب، متوفرة برخام طبيعي أو خشب أو قواعد معدنية فاخرة.",
                     "tr":  "Oturma grubunuza uygun ölçülerde doğal mermer, seçkin ahşap veya metal ayaklı olarak üretilen orta ve yan sehpa modelleri."
                 },
        "title":  {
                      "en":  "Coffee Tables",
                      "ar":  "طاولات القهوة",
                      "tr":  "Sehpalar"
                  }
    },
    {
        "id":  "chairs",
        "code":  "CH",
        "materials":  [
                          "velvet",
                          "wood",
                          "metal",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to quantity, fabric \u0026 base finish",
                     "ar":  "يُحدَّد السعر حسب الكمية ونوع القماش والأرجل",
                     "tr":  "Fiyat; adet, kumaş türü ve ayak seçimine göre belirlenir"
                 },
        "desc":  {
                     "en":  "Made-to-order dining and accent chairs with your choice of velvet or fabric upholstery and wood or metal leg finishes.",
                     "ar":  "كراسي طعام وجلوس فاخرة تُصنَّع حسب الطلب مع اختيار لون المخمل أو القماش ونوع الأرجل الخشبية أو المعدنية.",
                     "tr":  "Kadife veya kumaş renk seçimi ile ahşap ya da metal ayak alternatifleriyle siparişe özel üretilen yemek ve dekoratif sandalyeler."
                 },
        "title":  {
                      "en":  "Chairs",
                      "ar":  "الكراسي",
                      "tr":  "Sandalyeler"
                  }
    },
    {
        "id":  "makeup-vanity",
        "code":  "MV",
        "materials":  [
                          "wood",
                          "velvet",
                          "marble",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to size, lighting \u0026 mirror spec",
                     "ar":  "يُحدَّد السعر حسب المقاس ونوع الإضاءة والمرآة",
                     "tr":  "Fiyat; ölçü, aydınlatma ve ayna detayına göre belirlenir"
                 },
        "desc":  {
                     "en":  "Elegant custom makeup vanity with illuminated mirror and thoughtfully divided drawers for accessories, matched to your room palette.",
                     "ar":  "تسريحة أنيقة مع مرآة مضاءة وأدراج مقسمة بعناية للإكسسوارات ومستحضرات التجميل، مفصّلة حسب مساحتكم وألوان الغرفة.",
                     "tr":  "Aydınlatmalı ayna ve aksesuarlara özel bölmeli çekmeceleriyle oda renklerinize uyumlu, ölçüye özel makyaj masası."
                 },
        "title":  {
                      "en":  "Makeup Vanities",
                      "ar":  "التسريحات والمرايا",
                      "tr":  "Makyaj Masaları"
                  }
    },
    {
        "id":  "bookcase",
        "code":  "BK",
        "materials":  [
                          "wood",
                          "metal",
                          "marble",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to dimensions, shelves \u0026 finish",
                     "ar":  "يُحدَّد السعر حسب الأبعاد وعدد الأرفف والخامة",
                     "tr":  "Fiyat; ölçü, raf sayısı ve malzemeye göre belirlenir"
                 },
        "desc":  {
                     "en":  "Floor-to-ceiling or custom-sized bookcase and display shelving featuring reinforced shelves and optional integrated lighting.",
                     "ar":  "مكتبة حائطية أو وحدة عرض ديكورية مفصّلة بارتفاع السقف أو حسب الطلب مع أرفف متينة وخيارات إضاءة مخفية.",
                     "tr":  "Tavana kadar veya özel ölçüde, sağlam raflı ve opsiyonel LED aydınlatmalı kitaplık ve dekoratif raf ünitesi."
                 },
        "title":  {
                      "en":  "Bookcases",
                      "ar":  "المكتبات",
                      "tr":  "Kitaplıklar"
                  }
    },
    {
        "id":  "office",
        "code":  "OF",
        "materials":  [
                          "wood",
                          "metal",
                          "marble",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to size, fittings \u0026 materials",
                     "ar":  "يُحدَّد السعر حسب المقاس والتجهيزات والخامات",
                     "tr":  "Fiyat; ölçü, donanım ve malzemeye göre belirlenir"
                 },
        "desc":  {
                     "en":  "Executive or home office furniture built to measure with integrated file storage, hidden cable routing, and a refined finish.",
                     "ar":  "مكتب منزلي أو إداري فاخر مفصّل مع خزائن ملفات ومنافذ كابلات مخفية وتشطيب عملي يعكس الفخامة والتركيز.",
                     "tr":  "Entegre evrak depolama, gizli kablo kanalları ve seçkin yüzeylerle ölçüye özel üretilen ev ve yönetici ofis mobilyaları."
                 },
        "title":  {
                      "en":  "Offices",
                      "ar":  "المكاتب",
                      "tr":  "Ofisler"
                  }
    },
    {
        "id":  "bathroom",
        "code":  "BT",
        "materials":  [
                          "marble",
                          "wood",
                          "metal",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to size, basin \u0026 countertop",
                     "ar":  "يُحدَّد السعر حسب المقاس ونوع المغسلة والسطح",
                     "tr":  "Fiyat; ölçü, lavabo ve tezgâh seçimine göre belirlenir"
                 },
        "desc":  {
                     "en":  "Custom bathroom vanity and storage built with moisture-resistant materials, illuminated mirror, and bespoke marble or quartz top.",
                     "ar":  "وحدة حمام ومغسلة مفصّلة بمواد مقاومة تماماً للرطوبة والماء مع مرايا مضاءة وسطح رخام أو كوارتز حسب الطلب.",
                     "tr":  "Neme tam dayanıklı malzemeler, ışıklı ayna ve özel mermer/kuvars tezgâh ile ölçüye özel üretilen banyo dolabı."
                 },
        "title":  {
                      "en":  "Bathroom Units",
                      "ar":  "خزائن الحمام",
                      "tr":  "Banyo Dolapları"
                  }
    },
    {
        "id":  "laundry-room",
        "code":  "LD",
        "materials":  [
                          "wood",
                          "marble",
                          "custom"
                      ],
        "hint":  {
                     "en":  "Priced according to layout, cabinets \u0026 finish",
                     "ar":  "يُحدَّد السعر حسب المساحة وعدد الخزائن والخامة",
                     "tr":  "Fiyat; alan ölçüsü, dolap sayısı ve malzemeye göre belirlenir"
                 },
        "desc":  {
                     "en":  "Smart custom laundry room cabinetry tailored to neatly house your washer, dryer, linens, and utility essentials.",
                     "ar":  "خزائن غرفة غسيل وتنظيم ذكية تُفصَّل لاستيعاب الغسالة والنشافة وأدوات التنظيف بشكل مرتب وأنيق.",
                     "tr":  "Çamaşır ve kurutma makinenizi düzenli bir şekilde saklayan, temizlik malzemeleri için özel bölmeli çamaşır odası dolapları."
                 },
        "title":  {
                      "en":  "Laundry Rooms",
                      "ar":  "غرف الغسيل",
                      "tr":  "Çamaşır Odaları"
                  }
    }
];

  var catMap = {};
  global.BRAINA_CATEGORIES.forEach(function (c) { catMap[c.id] = c; });

  var rawProducts = [
    {"id":"bedroom-001","code":"BH-BR-001","category":"bedroom","image":"images/bedroom/ahsap (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل الخشب الطبيعي #001","en":"Natural Wood Edition #001","tr":"Doğal Ahşap Seri #001"}},
    {"id":"bedroom-002","code":"BH-BR-002","category":"bedroom","image":"images/bedroom/ahsap (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل الخشب الطبيعي #002","en":"Natural Wood Edition #002","tr":"Doğal Ahşap Seri #002"}},
    {"id":"bedroom-003","code":"BH-BR-003","category":"bedroom","image":"images/bedroom/ahsap (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل الخشب الطبيعي #003","en":"Natural Wood Edition #003","tr":"Doğal Ahşap Seri #003"}},
    {"id":"bedroom-004","code":"BH-BR-004","category":"bedroom","image":"images/bedroom/ahsap (4).jpg","pricingType":"custom_quote","name":{"ar":"موديل الخشب الطبيعي #004","en":"Natural Wood Edition #004","tr":"Doğal Ahşap Seri #004"}},
    {"id":"bedroom-005","code":"BH-BR-005","category":"bedroom","image":"images/bedroom/ahsap (5).jpg","pricingType":"custom_quote","name":{"ar":"موديل الخشب الطبيعي #005","en":"Natural Wood Edition #005","tr":"Doğal Ahşap Seri #005"}},
    {"id":"bedroom-006","code":"BH-BR-006","category":"bedroom","image":"images/bedroom/alina (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل ألينا #006","en":"Alina Series #006","tr":"Alina Serisi #006"}},
    {"id":"bedroom-007","code":"BH-BR-007","category":"bedroom","image":"images/bedroom/alina (1).png","pricingType":"custom_quote","name":{"ar":"موديل ألينا #007","en":"Alina Series #007","tr":"Alina Serisi #007"}},
    {"id":"bedroom-008","code":"BH-BR-008","category":"bedroom","image":"images/bedroom/alina (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل ألينا #008","en":"Alina Series #008","tr":"Alina Serisi #008"}},
    {"id":"bedroom-009","code":"BH-BR-009","category":"bedroom","image":"images/bedroom/alina (2).png","pricingType":"custom_quote","name":{"ar":"موديل ألينا #009","en":"Alina Series #009","tr":"Alina Serisi #009"}},
    {"id":"bedroom-010","code":"BH-BR-010","category":"bedroom","image":"images/bedroom/alina (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل ألينا #010","en":"Alina Series #010","tr":"Alina Serisi #010"}},
    {"id":"bedroom-011","code":"BH-BR-011","category":"bedroom","image":"images/bedroom/çati (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل الروف #011","en":"Attic Suite Edition #011","tr":"Çatı Katı Serisi #011"}},
    {"id":"bedroom-012","code":"BH-BR-012","category":"bedroom","image":"images/bedroom/çati (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل الروف #012","en":"Attic Suite Edition #012","tr":"Çatı Katı Serisi #012"}},
    {"id":"bedroom-013","code":"BH-BR-013","category":"bedroom","image":"images/bedroom/drk (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل دارك لاكجري #013","en":"Dark Luxury Edition #013","tr":"Dark Luxury Seri #013"}},
    {"id":"bedroom-014","code":"BH-BR-014","category":"bedroom","image":"images/bedroom/drk (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل دارك لاكجري #014","en":"Dark Luxury Edition #014","tr":"Dark Luxury Seri #014"}},
    {"id":"bedroom-015","code":"BH-BR-015","category":"bedroom","image":"images/bedroom/fff.jpg","pricingType":"custom_quote","name":{"ar":"غرف النوم #015","en":"Bedrooms #015","tr":"Yatak Odaları #015"}},
    {"id":"bedroom-016","code":"BH-BR-016","category":"bedroom","image":"images/bedroom/gjkgkh.jpg","pricingType":"custom_quote","name":{"ar":"غرف النوم #016","en":"Bedrooms #016","tr":"Yatak Odaları #016"}},
    {"id":"bedroom-017","code":"BH-BR-017","category":"bedroom","image":"images/bedroom/IMG_20250612_191327.jpg","pricingType":"custom_quote","name":{"ar":"غرف النوم #017","en":"Bedrooms #017","tr":"Yatak Odaları #017"}},
    {"id":"bedroom-018","code":"BH-BR-018","category":"bedroom","image":"images/bedroom/kh.jpg","pricingType":"custom_quote","name":{"ar":"غرف النوم #018","en":"Bedrooms #018","tr":"Yatak Odaları #018"}},
    {"id":"bedroom-019","code":"BH-BR-019","category":"bedroom","image":"images/bedroom/komd.png","pricingType":"custom_quote","name":{"ar":"موديل كومودينو #019","en":"Nightstand Accent #019","tr":"Komodin Modeli #019"}},
    {"id":"bedroom-020","code":"BH-BR-020","category":"bedroom","image":"images/bedroom/lef.jpg","pricingType":"custom_quote","name":{"ar":"غرف النوم #020","en":"Bedrooms #020","tr":"Yatak Odaları #020"}},
    {"id":"bedroom-021","code":"BH-BR-021","category":"bedroom","image":"images/bedroom/ml.jpg","pricingType":"custom_quote","name":{"ar":"غرف النوم #021","en":"Bedrooms #021","tr":"Yatak Odaları #021"}},
    {"id":"bedroom-022","code":"BH-BR-022","category":"bedroom","image":"images/bedroom/msafr (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل الضيوف #022","en":"Guest Suite Edition #022","tr":"Misafir Serisi #022"}},
    {"id":"bedroom-023","code":"BH-BR-023","category":"bedroom","image":"images/bedroom/msafr (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل الضيوف #023","en":"Guest Suite Edition #023","tr":"Misafir Serisi #023"}},
    {"id":"bedroom-024","code":"BH-BR-024","category":"bedroom","image":"images/bedroom/msafr (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل الضيوف #024","en":"Guest Suite Edition #024","tr":"Misafir Serisi #024"}},
    {"id":"bedroom-025","code":"BH-BR-025","category":"bedroom","image":"images/bedroom/riva (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل ريفا #025","en":"Riva Series #025","tr":"Riva Serisi #025"}},
    {"id":"bedroom-026","code":"BH-BR-026","category":"bedroom","image":"images/bedroom/riva (1).png","pricingType":"custom_quote","name":{"ar":"موديل ريفا #026","en":"Riva Series #026","tr":"Riva Serisi #026"}},
    {"id":"bedroom-027","code":"BH-BR-027","category":"bedroom","image":"images/bedroom/riva (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل ريفا #027","en":"Riva Series #027","tr":"Riva Serisi #027"}},
    {"id":"kids-room-001","code":"BH-KR-001","category":"kids-room","image":"images/kids-room/852843285_1765496141327818_6833526192177987389_n.webp.jpg","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #001","en":"Kids \u0026 Youth Rooms #001","tr":"Çocuk ve Genç Odaları #001"}},
    {"id":"kids-room-002","code":"BH-KR-002","category":"kids-room","image":"images/kids-room/ASDF (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل أطفال مودرن #002","en":"Modern Kids Suite #002","tr":"Modern Çocuk Odası #002"}},
    {"id":"kids-room-003","code":"BH-KR-003","category":"kids-room","image":"images/kids-room/ASDF (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل أطفال مودرن #003","en":"Modern Kids Suite #003","tr":"Modern Çocuk Odası #003"}},
    {"id":"kids-room-004","code":"BH-KR-004","category":"kids-room","image":"images/kids-room/copilot_image_1796251461038.png","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #004","en":"Kids \u0026 Youth Rooms #004","tr":"Çocuk ve Genç Odaları #004"}},
    {"id":"kids-room-005","code":"BH-KR-005","category":"kids-room","image":"images/kids-room/copilot_image_1796335481324.png","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #005","en":"Kids \u0026 Youth Rooms #005","tr":"Çocuk ve Genç Odaları #005"}},
    {"id":"kids-room-006","code":"BH-KR-006","category":"kids-room","image":"images/kids-room/EE (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل أطفال متكامل #006","en":"Complete Kids Set #006","tr":"Tam Takım Çocuk Odası #006"}},
    {"id":"kids-room-007","code":"BH-KR-007","category":"kids-room","image":"images/kids-room/EE (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل أطفال متكامل #007","en":"Complete Kids Set #007","tr":"Tam Takım Çocuk Odası #007"}},
    {"id":"kids-room-008","code":"BH-KR-008","category":"kids-room","image":"images/kids-room/EE (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل أطفال متكامل #008","en":"Complete Kids Set #008","tr":"Tam Takım Çocuk Odası #008"}},
    {"id":"kids-room-009","code":"BH-KR-009","category":"kids-room","image":"images/kids-room/FB_IMG_1778872998863.jpg","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #009","en":"Kids \u0026 Youth Rooms #009","tr":"Çocuk ve Genç Odaları #009"}},
    {"id":"kids-room-010","code":"BH-KR-010","category":"kids-room","image":"images/kids-room/FB_IMG_1792225748805.jpg","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #010","en":"Kids \u0026 Youth Rooms #010","tr":"Çocuk ve Genç Odaları #010"}},
    {"id":"kids-room-011","code":"BH-KR-011","category":"kids-room","image":"images/kids-room/FB_IMG_1792225755257.jpg","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #011","en":"Kids \u0026 Youth Rooms #011","tr":"Çocuk ve Genç Odaları #011"}},
    {"id":"kids-room-012","code":"BH-KR-012","category":"kids-room","image":"images/kids-room/file_0000000080708243af8e2460ab392f03.png","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #012","en":"Kids \u0026 Youth Rooms #012","tr":"Çocuk ve Genç Odaları #012"}},
    {"id":"kids-room-013","code":"BH-KR-013","category":"kids-room","image":"images/kids-room/file_000000008e648243a60f2e8def81f986.png","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #013","en":"Kids \u0026 Youth Rooms #013","tr":"Çocuk ve Genç Odaları #013"}},
    {"id":"kids-room-014","code":"BH-KR-014","category":"kids-room","image":"images/kids-room/file_00000000b1ac82109eef9e67488b5e46.png","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #014","en":"Kids \u0026 Youth Rooms #014","tr":"Çocuk ve Genç Odaları #014"}},
    {"id":"kids-room-015","code":"BH-KR-015","category":"kids-room","image":"images/kids-room/Screenshot_2026-08-15-13-04-36-257_com.whatsapp.w4b-edit.jpg","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #015","en":"Kids \u0026 Youth Rooms #015","tr":"Çocuk ve Genç Odaları #015"}},
    {"id":"kids-room-016","code":"BH-KR-016","category":"kids-room","image":"images/sun-room/AAA (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة مدمجة #016","en":"Built-in Youth Suite #016","tr":"Gömme Genç Odası #016"}},
    {"id":"kids-room-017","code":"BH-KR-017","category":"kids-room","image":"images/sun-room/AAA (4).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة مدمجة #017","en":"Built-in Youth Suite #017","tr":"Gömme Genç Odası #017"}},
    {"id":"kids-room-018","code":"BH-KR-018","category":"kids-room","image":"images/sun-room/AAA (5).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة مدمجة #018","en":"Built-in Youth Suite #018","tr":"Gömme Genç Odası #018"}},
    {"id":"kids-room-019","code":"BH-KR-019","category":"kids-room","image":"images/sun-room/AAA (6).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة مدمجة #019","en":"Built-in Youth Suite #019","tr":"Gömme Genç Odası #019"}},
    {"id":"kids-room-020","code":"BH-KR-020","category":"kids-room","image":"images/sun-room/ark (1).jpeg","pricingType":"custom_quote","name":{"ar":"موديل غرفة شباب #020","en":"Youth Suite Edition #020","tr":"Genç Odası Serisi #020"}},
    {"id":"kids-room-021","code":"BH-KR-021","category":"kids-room","image":"images/sun-room/ark (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة شباب #021","en":"Youth Suite Edition #021","tr":"Genç Odası Serisi #021"}},
    {"id":"kids-room-022","code":"BH-KR-022","category":"kids-room","image":"images/sun-room/ark (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة شباب #022","en":"Youth Suite Edition #022","tr":"Genç Odası Serisi #022"}},
    {"id":"kids-room-023","code":"BH-KR-023","category":"kids-room","image":"images/sun-room/ark (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة شباب #023","en":"Youth Suite Edition #023","tr":"Genç Odası Serisi #023"}},
    {"id":"kids-room-024","code":"BH-KR-024","category":"kids-room","image":"images/sun-room/BAA (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة نوم شباب #024","en":"Contemporary Youth Room #024","tr":"Modern Genç Odası #024"}},
    {"id":"kids-room-025","code":"BH-KR-025","category":"kids-room","image":"images/sun-room/BAA (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة نوم شباب #025","en":"Contemporary Youth Room #025","tr":"Modern Genç Odası #025"}},
    {"id":"kids-room-026","code":"BH-KR-026","category":"kids-room","image":"images/sun-room/BAA (5).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة نوم شباب #026","en":"Contemporary Youth Room #026","tr":"Modern Genç Odası #026"}},
    {"id":"kids-room-027","code":"BH-KR-027","category":"kids-room","image":"images/sun-room/BAA (8).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة نوم شباب #027","en":"Contemporary Youth Room #027","tr":"Modern Genç Odası #027"}},
    {"id":"kids-room-028","code":"BH-KR-028","category":"kids-room","image":"images/sun-room/BAA (9).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة نوم شباب #028","en":"Contemporary Youth Room #028","tr":"Modern Genç Odası #028"}},
    {"id":"kids-room-029","code":"BH-KR-029","category":"kids-room","image":"images/sun-room/bambo (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل بامبو #029","en":"Bambo Kids Series #029","tr":"Bambo Genç Serisi #029"}},
    {"id":"kids-room-030","code":"BH-KR-030","category":"kids-room","image":"images/sun-room/bambo (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل بامبو #030","en":"Bambo Kids Series #030","tr":"Bambo Genç Serisi #030"}},
    {"id":"kids-room-031","code":"BH-KR-031","category":"kids-room","image":"images/sun-room/bambo (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل بامبو #031","en":"Bambo Kids Series #031","tr":"Bambo Genç Serisi #031"}},
    {"id":"kids-room-032","code":"BH-KR-032","category":"kids-room","image":"images/sun-room/bambo (4).jpg","pricingType":"custom_quote","name":{"ar":"موديل بامبو #032","en":"Bambo Kids Series #032","tr":"Bambo Genç Serisi #032"}},
    {"id":"kids-room-033","code":"BH-KR-033","category":"kids-room","image":"images/sun-room/bambo (5).jpg","pricingType":"custom_quote","name":{"ar":"موديل بامبو #033","en":"Bambo Kids Series #033","tr":"Bambo Genç Serisi #033"}},
    {"id":"kids-room-034","code":"BH-KR-034","category":"kids-room","image":"images/sun-room/ÇEKM (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل وحدة أدراج #034","en":"Drawer Storage Edition #034","tr":"Çekmeceli Ünite #034"}},
    {"id":"kids-room-035","code":"BH-KR-035","category":"kids-room","image":"images/sun-room/ÇEKM (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل وحدة أدراج #035","en":"Drawer Storage Edition #035","tr":"Çekmeceli Ünite #035"}},
    {"id":"kids-room-036","code":"BH-KR-036","category":"kids-room","image":"images/sun-room/ÇEKM (5).jpg","pricingType":"custom_quote","name":{"ar":"موديل وحدة أدراج #036","en":"Drawer Storage Edition #036","tr":"Çekmeceli Ünite #036"}},
    {"id":"kids-room-037","code":"BH-KR-037","category":"kids-room","image":"images/sun-room/file_000000002ce48210a956e9353ce9983d.png","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #037","en":"Kids \u0026 Youth Rooms #037","tr":"Çocuk ve Genç Odaları #037"}},
    {"id":"kids-room-038","code":"BH-KR-038","category":"kids-room","image":"images/sun-room/IMG-20250620-WA0331.jpg","pricingType":"custom_quote","name":{"ar":"غرف الأطفال والشباب #038","en":"Kids \u0026 Youth Rooms #038","tr":"Çocuk ve Genç Odaları #038"}},
    {"id":"kids-room-039","code":"BH-KR-039","category":"kids-room","image":"images/sun-room/kz1 (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة بنات #039","en":"Girls Suite Edition #039","tr":"Kız Odası Serisi #039"}},
    {"id":"kids-room-040","code":"BH-KR-040","category":"kids-room","image":"images/sun-room/kz1 (1).png","pricingType":"custom_quote","name":{"ar":"موديل غرفة بنات #040","en":"Girls Suite Edition #040","tr":"Kız Odası Serisi #040"}},
    {"id":"kids-room-041","code":"BH-KR-041","category":"kids-room","image":"images/sun-room/kz1 (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة بنات #041","en":"Girls Suite Edition #041","tr":"Kız Odası Serisi #041"}},
    {"id":"kids-room-042","code":"BH-KR-042","category":"kids-room","image":"images/sun-room/kz1 (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة بنات #042","en":"Girls Suite Edition #042","tr":"Kız Odası Serisi #042"}},
    {"id":"kids-room-043","code":"BH-KR-043","category":"kids-room","image":"images/sun-room/kz2 (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة بنات #043","en":"Girls Suite Edition #043","tr":"Kız Odası Serisi #043"}},
    {"id":"kids-room-044","code":"BH-KR-044","category":"kids-room","image":"images/sun-room/kz2 (1).png","pricingType":"custom_quote","name":{"ar":"موديل غرفة بنات #044","en":"Girls Suite Edition #044","tr":"Kız Odası Serisi #044"}},
    {"id":"kids-room-045","code":"BH-KR-045","category":"kids-room","image":"images/sun-room/kz2 (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة بنات #045","en":"Girls Suite Edition #045","tr":"Kız Odası Serisi #045"}},
    {"id":"kids-room-046","code":"BH-KR-046","category":"kids-room","image":"images/sun-room/kz2 (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة بنات #046","en":"Girls Suite Edition #046","tr":"Kız Odası Serisi #046"}},
    {"id":"kids-room-047","code":"BH-KR-047","category":"kids-room","image":"images/sun-room/kz2 (4).jpg","pricingType":"custom_quote","name":{"ar":"موديل غرفة بنات #047","en":"Girls Suite Edition #047","tr":"Kız Odası Serisi #047"}},
    {"id":"kids-room-048","code":"BH-KR-048","category":"kids-room","image":"images/sun-room/salim (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل سليم #048","en":"Salim Study Suite #048","tr":"Salim Çalışma Serisi #048"}},
    {"id":"kids-room-049","code":"BH-KR-049","category":"kids-room","image":"images/sun-room/salim (1).png","pricingType":"custom_quote","name":{"ar":"موديل سليم #049","en":"Salim Study Suite #049","tr":"Salim Çalışma Serisi #049"}},
    {"id":"kids-room-050","code":"BH-KR-050","category":"kids-room","image":"images/sun-room/salim (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل سليم #050","en":"Salim Study Suite #050","tr":"Salim Çalışma Serisi #050"}},
    {"id":"kids-room-051","code":"BH-KR-051","category":"kids-room","image":"images/sun-room/salim (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل سليم #051","en":"Salim Study Suite #051","tr":"Salim Çalışma Serisi #051"}},
    {"id":"kids-room-052","code":"BH-KR-052","category":"kids-room","image":"images/sun-room/salim (4).jpg","pricingType":"custom_quote","name":{"ar":"موديل سليم #052","en":"Salim Study Suite #052","tr":"Salim Çalışma Serisi #052"}},
    {"id":"kids-room-053","code":"BH-KR-053","category":"kids-room","image":"images/sun-room/salim (5).jpg","pricingType":"custom_quote","name":{"ar":"موديل سليم #053","en":"Salim Study Suite #053","tr":"Salim Çalışma Serisi #053"}},
    {"id":"kids-room-054","code":"BH-KR-054","category":"kids-room","image":"images/sun-room/salim (6).jpg","pricingType":"custom_quote","name":{"ar":"موديل سليم #054","en":"Salim Study Suite #054","tr":"Salim Çalışma Serisi #054"}},
    {"id":"kids-room-055","code":"BH-KR-055","category":"kids-room","image":"images/sun-room/salim (7).jpg","pricingType":"custom_quote","name":{"ar":"موديل سليم #055","en":"Salim Study Suite #055","tr":"Salim Çalışma Serisi #055"}},
    {"id":"kids-room-056","code":"BH-KR-056","category":"kids-room","image":"images/sun-room/salim (8).jpg","pricingType":"custom_quote","name":{"ar":"موديل سليم #056","en":"Salim Study Suite #056","tr":"Salim Çalışma Serisi #056"}},
    {"id":"dressing-room-001","code":"BH-DR-001","category":"dressing-room","image":"images/dressing-room/855306183_1846490143471608_8559202799934322126_n.webp.jpg","pricingType":"custom_quote","name":{"ar":"غرف الملابس والدرسوار #001","en":"Dressing Rooms #001","tr":"Giyinme Odaları \u0026 Dresuar #001"}},
    {"id":"dressing-room-002","code":"BH-DR-002","category":"dressing-room","image":"images/dressing-room/dr1 (2).jpg","pricingType":"custom_quote","name":{"ar":"خزانة ملابس فاخرة #002","en":"Walk-in Closet #002","tr":"Giyinme Dolabı #002"}},
    {"id":"dressing-room-003","code":"BH-DR-003","category":"dressing-room","image":"images/dressing-room/dr1 (3).jpg","pricingType":"custom_quote","name":{"ar":"خزانة ملابس فاخرة #003","en":"Walk-in Closet #003","tr":"Giyinme Dolabı #003"}},
    {"id":"dressing-room-004","code":"BH-DR-004","category":"dressing-room","image":"images/dressing-room/drswar (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل الدرسوار #004","en":"Dresuar Edition #004","tr":"Dresuar Serisi #004"}},
    {"id":"dressing-room-005","code":"BH-DR-005","category":"dressing-room","image":"images/dressing-room/drswar (1).webp","pricingType":"custom_quote","name":{"ar":"موديل الدرسوار #005","en":"Dresuar Edition #005","tr":"Dresuar Serisi #005"}},
    {"id":"dressing-room-006","code":"BH-DR-006","category":"dressing-room","image":"images/dressing-room/drswar (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل الدرسوار #006","en":"Dresuar Edition #006","tr":"Dresuar Serisi #006"}},
    {"id":"dressing-room-007","code":"BH-DR-007","category":"dressing-room","image":"images/dressing-room/drswar (2).webp","pricingType":"custom_quote","name":{"ar":"موديل الدرسوار #007","en":"Dresuar Edition #007","tr":"Dresuar Serisi #007"}},
    {"id":"dressing-room-008","code":"BH-DR-008","category":"dressing-room","image":"images/dressing-room/drswar (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل الدرسوار #008","en":"Dresuar Edition #008","tr":"Dresuar Serisi #008"}},
    {"id":"dressing-room-009","code":"BH-DR-009","category":"dressing-room","image":"images/dressing-room/drswar (4).jpg","pricingType":"custom_quote","name":{"ar":"موديل الدرسوار #009","en":"Dresuar Edition #009","tr":"Dresuar Serisi #009"}},
    {"id":"dressing-room-010","code":"BH-DR-010","category":"dressing-room","image":"images/dressing-room/drswar (5).jpg","pricingType":"custom_quote","name":{"ar":"موديل الدرسوار #010","en":"Dresuar Edition #010","tr":"Dresuar Serisi #010"}},
    {"id":"dressing-room-011","code":"BH-DR-011","category":"dressing-room","image":"images/dressing-room/drswar (6).jpg","pricingType":"custom_quote","name":{"ar":"موديل الدرسوار #011","en":"Dresuar Edition #011","tr":"Dresuar Serisi #011"}},
    {"id":"entryway-unit-001","code":"BH-VS-001","category":"entryway-unit","image":"images/entryway-unit/ayk (1).jpg","pricingType":"custom_quote","name":{"ar":"خزانة أحذية #001","en":"Shoe Cabinet Unit #001","tr":"Ayakkabılık Modeli #001"}},
    {"id":"entryway-unit-002","code":"BH-VS-002","category":"entryway-unit","image":"images/entryway-unit/ayk (2).jpg","pricingType":"custom_quote","name":{"ar":"خزانة أحذية #002","en":"Shoe Cabinet Unit #002","tr":"Ayakkabılık Modeli #002"}},
    {"id":"entryway-unit-003","code":"BH-VS-003","category":"entryway-unit","image":"images/entryway-unit/fort (1).jpg","pricingType":"custom_quote","name":{"ar":"مدخل فيستير فخم #003","en":"Grand Vestiyer #003","tr":"Lüks Vestiyer #003"}},
    {"id":"entryway-unit-004","code":"BH-VS-004","category":"entryway-unit","image":"images/entryway-unit/fort (1).png","pricingType":"custom_quote","name":{"ar":"مدخل فيستير فخم #004","en":"Grand Vestiyer #004","tr":"Lüks Vestiyer #004"}},
    {"id":"entryway-unit-005","code":"BH-VS-005","category":"entryway-unit","image":"images/entryway-unit/fort (2).jpg","pricingType":"custom_quote","name":{"ar":"مدخل فيستير فخم #005","en":"Grand Vestiyer #005","tr":"Lüks Vestiyer #005"}},
    {"id":"entryway-unit-006","code":"BH-VS-006","category":"entryway-unit","image":"images/entryway-unit/fort (2).png","pricingType":"custom_quote","name":{"ar":"مدخل فيستير فخم #006","en":"Grand Vestiyer #006","tr":"Lüks Vestiyer #006"}},
    {"id":"entryway-unit-007","code":"BH-VS-007","category":"entryway-unit","image":"images/entryway-unit/hg (1).jpg","pricingType":"custom_quote","name":{"ar":"خزائن المدخل (Vestiyer) #007","en":"Entryway Units (Vestiyer) #007","tr":"Vestiyer \u0026 Antre #007"}},
    {"id":"entryway-unit-008","code":"BH-VS-008","category":"entryway-unit","image":"images/entryway-unit/hg (2).jpg","pricingType":"custom_quote","name":{"ar":"خزائن المدخل (Vestiyer) #008","en":"Entryway Units (Vestiyer) #008","tr":"Vestiyer \u0026 Antre #008"}},
    {"id":"entryway-unit-009","code":"BH-VS-009","category":"entryway-unit","image":"images/entryway-unit/IMG_20250523_182723.jpg","pricingType":"custom_quote","name":{"ar":"خزائن المدخل (Vestiyer) #009","en":"Entryway Units (Vestiyer) #009","tr":"Vestiyer \u0026 Antre #009"}},
    {"id":"entryway-unit-010","code":"BH-VS-010","category":"entryway-unit","image":"images/entryway-unit/kj.jpg","pricingType":"custom_quote","name":{"ar":"خزائن المدخل (Vestiyer) #010","en":"Entryway Units (Vestiyer) #010","tr":"Vestiyer \u0026 Antre #010"}},
    {"id":"entryway-unit-011","code":"BH-VS-011","category":"entryway-unit","image":"images/entryway-unit/kjk.jpg","pricingType":"custom_quote","name":{"ar":"خزائن المدخل (Vestiyer) #011","en":"Entryway Units (Vestiyer) #011","tr":"Vestiyer \u0026 Antre #011"}},
    {"id":"entryway-unit-012","code":"BH-VS-012","category":"entryway-unit","image":"images/entryway-unit/mrda (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل مدخل مع مرآة #012","en":"Mirrored Entryway #012","tr":"Aynalı Antre #012"}},
    {"id":"entryway-unit-013","code":"BH-VS-013","category":"entryway-unit","image":"images/entryway-unit/mrda (1).webp","pricingType":"custom_quote","name":{"ar":"موديل مدخل مع مرآة #013","en":"Mirrored Entryway #013","tr":"Aynalı Antre #013"}},
    {"id":"entryway-unit-014","code":"BH-VS-014","category":"entryway-unit","image":"images/entryway-unit/mrda (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل مدخل مع مرآة #014","en":"Mirrored Entryway #014","tr":"Aynalı Antre #014"}},
    {"id":"entryway-unit-015","code":"BH-VS-015","category":"entryway-unit","image":"images/entryway-unit/mrda (2).webp","pricingType":"custom_quote","name":{"ar":"موديل مدخل مع مرآة #015","en":"Mirrored Entryway #015","tr":"Aynalı Antre #015"}},
    {"id":"entryway-unit-016","code":"BH-VS-016","category":"entryway-unit","image":"images/entryway-unit/mrda (3).webp","pricingType":"custom_quote","name":{"ar":"موديل مدخل مع مرآة #016","en":"Mirrored Entryway #016","tr":"Aynalı Antre #016"}},
    {"id":"entryway-unit-017","code":"BH-VS-017","category":"entryway-unit","image":"images/entryway-unit/mrda (4).webp","pricingType":"custom_quote","name":{"ar":"موديل مدخل مع مرآة #017","en":"Mirrored Entryway #017","tr":"Aynalı Antre #017"}},
    {"id":"coffee-bar-001","code":"BH-CB-001","category":"coffee-bar","image":"images/coffee-bar/kahva (1).jpg","pricingType":"custom_quote","name":{"ar":"ركن قهوة فاخر #001","en":"Boutique Coffee Bar #001","tr":"Butik Kahve Köşesi #001"}},
    {"id":"coffee-bar-002","code":"BH-CB-002","category":"coffee-bar","image":"images/coffee-bar/kahva (1).png","pricingType":"custom_quote","name":{"ar":"ركن قهوة فاخر #002","en":"Boutique Coffee Bar #002","tr":"Butik Kahve Köşesi #002"}},
    {"id":"coffee-bar-003","code":"BH-CB-003","category":"coffee-bar","image":"images/coffee-bar/kahva (2).jpg","pricingType":"custom_quote","name":{"ar":"ركن قهوة فاخر #003","en":"Boutique Coffee Bar #003","tr":"Butik Kahve Köşesi #003"}},
    {"id":"coffee-bar-004","code":"BH-CB-004","category":"coffee-bar","image":"images/coffee-bar/kahva (3).jpg","pricingType":"custom_quote","name":{"ar":"ركن قهوة فاخر #004","en":"Boutique Coffee Bar #004","tr":"Butik Kahve Köşesi #004"}},
    {"id":"coffee-bar-005","code":"BH-CB-005","category":"coffee-bar","image":"images/coffee-bar/kahva (4).jpg","pricingType":"custom_quote","name":{"ar":"ركن قهوة فاخر #005","en":"Boutique Coffee Bar #005","tr":"Butik Kahve Köşesi #005"}},
    {"id":"fireplace-001","code":"BH-FP-001","category":"fireplace","image":"images/fireplace/şomone (1).jpg","pricingType":"custom_quote","name":{"ar":"جدار تلفاز ومدفأة #001","en":"Fireplace Media Wall #001","tr":"Şömineli TV Duvarı #001"}},
    {"id":"fireplace-002","code":"BH-FP-002","category":"fireplace","image":"images/fireplace/şomone (2).jpg","pricingType":"custom_quote","name":{"ar":"جدار تلفاز ومدفأة #002","en":"Fireplace Media Wall #002","tr":"Şömineli TV Duvarı #002"}},
    {"id":"fireplace-003","code":"BH-FP-003","category":"fireplace","image":"images/fireplace/şomone (3).jpg","pricingType":"custom_quote","name":{"ar":"جدار تلفاز ومدفأة #003","en":"Fireplace Media Wall #003","tr":"Şömineli TV Duvarı #003"}},
    {"id":"fireplace-004","code":"BH-FP-004","category":"fireplace","image":"images/fireplace/şomone (4).jpg","pricingType":"custom_quote","name":{"ar":"جدار تلفاز ومدفأة #004","en":"Fireplace Media Wall #004","tr":"Şömineli TV Duvarı #004"}},
    {"id":"living-room-001","code":"BH-LR-001","category":"living-room","image":"images/living-room/aman (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل أمان #001","en":"Aman Series #001","tr":"Aman Serisi #001"}},
    {"id":"living-room-002","code":"BH-LR-002","category":"living-room","image":"images/living-room/aman (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل أمان #002","en":"Aman Series #002","tr":"Aman Serisi #002"}},
    {"id":"living-room-003","code":"BH-LR-003","category":"living-room","image":"images/living-room/bos.jpg","pricingType":"custom_quote","name":{"ar":"موديل كلاسيك لاين #003","en":"Classic Line #003","tr":"Klasik Seri #003"}},
    {"id":"living-room-004","code":"BH-LR-004","category":"living-room","image":"images/living-room/bos.png","pricingType":"custom_quote","name":{"ar":"موديل كلاسيك لاين #004","en":"Classic Line #004","tr":"Klasik Seri #004"}},
    {"id":"living-room-005","code":"BH-LR-005","category":"living-room","image":"images/living-room/cam (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل جلاس فيو #005","en":"Glass View Edition #005","tr":"Cam Detay Seri #005"}},
    {"id":"living-room-006","code":"BH-LR-006","category":"living-room","image":"images/living-room/cam (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل جلاس فيو #006","en":"Glass View Edition #006","tr":"Cam Detay Seri #006"}},
    {"id":"living-room-007","code":"BH-LR-007","category":"living-room","image":"images/living-room/gg (1).jpg","pricingType":"custom_quote","name":{"ar":"الصالات وجدران التلفاز #007","en":"Living Rooms \u0026 TV Walls #007","tr":"Salon \u0026 TV Üniteleri #007"}},
    {"id":"living-room-008","code":"BH-LR-008","category":"living-room","image":"images/living-room/gg (2).jpg","pricingType":"custom_quote","name":{"ar":"الصالات وجدران التلفاز #008","en":"Living Rooms \u0026 TV Walls #008","tr":"Salon \u0026 TV Üniteleri #008"}},
    {"id":"living-room-009","code":"BH-LR-009","category":"living-room","image":"images/living-room/image.png","pricingType":"custom_quote","name":{"ar":"الصالات وجدران التلفاز #009","en":"Living Rooms \u0026 TV Walls #009","tr":"Salon \u0026 TV Üniteleri #009"}},
    {"id":"living-room-010","code":"BH-LR-010","category":"living-room","image":"images/living-room/IMG_20260827_153631.jpg","pricingType":"custom_quote","name":{"ar":"الصالات وجدران التلفاز #010","en":"Living Rooms \u0026 TV Walls #010","tr":"Salon \u0026 TV Üniteleri #010"}},
    {"id":"living-room-011","code":"BH-LR-011","category":"living-room","image":"images/living-room/nar (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل نار #011","en":"Nar Series #011","tr":"Nar Serisi #011"}},
    {"id":"living-room-012","code":"BH-LR-012","category":"living-room","image":"images/living-room/nar (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل نار #012","en":"Nar Series #012","tr":"Nar Serisi #012"}},
    {"id":"living-room-013","code":"BH-LR-013","category":"living-room","image":"images/living-room/nar (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل نار #013","en":"Nar Series #013","tr":"Nar Serisi #013"}},
    {"id":"living-room-014","code":"BH-LR-014","category":"living-room","image":"images/living-room/nar (4).jpg","pricingType":"custom_quote","name":{"ar":"موديل نار #014","en":"Nar Series #014","tr":"Nar Serisi #014"}},
    {"id":"living-room-015","code":"BH-LR-015","category":"living-room","image":"images/living-room/nar (5).jpg","pricingType":"custom_quote","name":{"ar":"موديل نار #015","en":"Nar Series #015","tr":"Nar Serisi #015"}},
    {"id":"living-room-016","code":"BH-LR-016","category":"living-room","image":"images/living-room/nar (6).jpg","pricingType":"custom_quote","name":{"ar":"موديل نار #016","en":"Nar Series #016","tr":"Nar Serisi #016"}},
    {"id":"living-room-017","code":"BH-LR-017","category":"living-room","image":"images/living-room/nm (1).jpg","pricingType":"custom_quote","name":{"ar":"الصالات وجدران التلفاز #017","en":"Living Rooms \u0026 TV Walls #017","tr":"Salon \u0026 TV Üniteleri #017"}},
    {"id":"living-room-018","code":"BH-LR-018","category":"living-room","image":"images/living-room/nm (2).jpg","pricingType":"custom_quote","name":{"ar":"الصالات وجدران التلفاز #018","en":"Living Rooms \u0026 TV Walls #018","tr":"Salon \u0026 TV Üniteleri #018"}},
    {"id":"living-room-019","code":"BH-LR-019","category":"living-room","image":"images/living-room/rivaa (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل ريفا بلس #019","en":"Riva Plus Series #019","tr":"Riva Plus Serisi #019"}},
    {"id":"living-room-020","code":"BH-LR-020","category":"living-room","image":"images/living-room/rivaa (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل ريفا بلس #020","en":"Riva Plus Series #020","tr":"Riva Plus Serisi #020"}},
    {"id":"living-room-021","code":"BH-LR-021","category":"living-room","image":"images/living-room/rivaa (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل ريفا بلس #021","en":"Riva Plus Series #021","tr":"Riva Plus Serisi #021"}},
    {"id":"living-room-022","code":"BH-LR-022","category":"living-room","image":"images/living-room/rivaa (4).jpg","pricingType":"custom_quote","name":{"ar":"موديل ريفا بلس #022","en":"Riva Plus Series #022","tr":"Riva Plus Serisi #022"}},
    {"id":"living-room-023","code":"BH-LR-023","category":"living-room","image":"images/living-room/rivaa (5).jpg","pricingType":"custom_quote","name":{"ar":"موديل ريفا بلس #023","en":"Riva Plus Series #023","tr":"Riva Plus Serisi #023"}},
    {"id":"living-room-024","code":"BH-LR-024","category":"living-room","image":"images/living-room/salon (1).jpg","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #024","en":"Signature Salon #024","tr":"İmza Salon Serisi #024"}},
    {"id":"living-room-025","code":"BH-LR-025","category":"living-room","image":"images/living-room/salon (1).png","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #025","en":"Signature Salon #025","tr":"İmza Salon Serisi #025"}},
    {"id":"living-room-026","code":"BH-LR-026","category":"living-room","image":"images/living-room/salon (10).jpg","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #026","en":"Signature Salon #026","tr":"İmza Salon Serisi #026"}},
    {"id":"living-room-027","code":"BH-LR-027","category":"living-room","image":"images/living-room/salon (11).jpg","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #027","en":"Signature Salon #027","tr":"İmza Salon Serisi #027"}},
    {"id":"living-room-028","code":"BH-LR-028","category":"living-room","image":"images/living-room/salon (2).jpg","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #028","en":"Signature Salon #028","tr":"İmza Salon Serisi #028"}},
    {"id":"living-room-029","code":"BH-LR-029","category":"living-room","image":"images/living-room/salon (2).png","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #029","en":"Signature Salon #029","tr":"İmza Salon Serisi #029"}},
    {"id":"living-room-030","code":"BH-LR-030","category":"living-room","image":"images/living-room/salon (3).jpg","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #030","en":"Signature Salon #030","tr":"İmza Salon Serisi #030"}},
    {"id":"living-room-031","code":"BH-LR-031","category":"living-room","image":"images/living-room/salon (3).png","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #031","en":"Signature Salon #031","tr":"İmza Salon Serisi #031"}},
    {"id":"living-room-032","code":"BH-LR-032","category":"living-room","image":"images/living-room/salon (4).jpg","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #032","en":"Signature Salon #032","tr":"İmza Salon Serisi #032"}},
    {"id":"living-room-033","code":"BH-LR-033","category":"living-room","image":"images/living-room/salon (5).jpg","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #033","en":"Signature Salon #033","tr":"İmza Salon Serisi #033"}},
    {"id":"living-room-034","code":"BH-LR-034","category":"living-room","image":"images/living-room/salon (6).jpg","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #034","en":"Signature Salon #034","tr":"İmza Salon Serisi #034"}},
    {"id":"living-room-035","code":"BH-LR-035","category":"living-room","image":"images/living-room/salon (7).jpg","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #035","en":"Signature Salon #035","tr":"İmza Salon Serisi #035"}},
    {"id":"living-room-036","code":"BH-LR-036","category":"living-room","image":"images/living-room/salon (8).jpg","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #036","en":"Signature Salon #036","tr":"İmza Salon Serisi #036"}},
    {"id":"living-room-037","code":"BH-LR-037","category":"living-room","image":"images/living-room/salon (9).jpg","pricingType":"custom_quote","name":{"ar":"موديل صالون سيغنتشر #037","en":"Signature Salon #037","tr":"İmza Salon Serisi #037"}},
    {"id":"kitchen-001","code":"BH-KT-001","category":"kitchen","image":"images/kitchen/ausk (1).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ مودرن #001","en":"Modern Kitchen #001","tr":"Modern Mutfak #001"}},
    {"id":"kitchen-002","code":"BH-KT-002","category":"kitchen","image":"images/kitchen/ausk (2).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ مودرن #002","en":"Modern Kitchen #002","tr":"Modern Mutfak #002"}},
    {"id":"kitchen-003","code":"BH-KT-003","category":"kitchen","image":"images/kitchen/ausk (3).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ مودرن #003","en":"Modern Kitchen #003","tr":"Modern Mutfak #003"}},
    {"id":"kitchen-004","code":"BH-KT-004","category":"kitchen","image":"images/kitchen/ausk (4).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ مودرن #004","en":"Modern Kitchen #004","tr":"Modern Mutfak #004"}},
    {"id":"kitchen-005","code":"BH-KT-005","category":"kitchen","image":"images/kitchen/ausk (5).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ مودرن #005","en":"Modern Kitchen #005","tr":"Modern Mutfak #005"}},
    {"id":"kitchen-006","code":"BH-KT-006","category":"kitchen","image":"images/kitchen/frt (1).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ كلاسيك نيو #006","en":"Neo-Classic Kitchen #006","tr":"Neoklasik Mutfak #006"}},
    {"id":"kitchen-007","code":"BH-KT-007","category":"kitchen","image":"images/kitchen/frt (4).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ كلاسيك نيو #007","en":"Neo-Classic Kitchen #007","tr":"Neoklasik Mutfak #007"}},
    {"id":"kitchen-008","code":"BH-KT-008","category":"kitchen","image":"images/kitchen/frt (5).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ كلاسيك نيو #008","en":"Neo-Classic Kitchen #008","tr":"Neoklasik Mutfak #008"}},
    {"id":"kitchen-009","code":"BH-KT-009","category":"kitchen","image":"images/kitchen/frt (6).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ كلاسيك نيو #009","en":"Neo-Classic Kitchen #009","tr":"Neoklasik Mutfak #009"}},
    {"id":"kitchen-010","code":"BH-KT-010","category":"kitchen","image":"images/kitchen/mak (1).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ رخامي فاخر #010","en":"Marble Finish Kitchen #010","tr":"Mermer Detay Mutfak #010"}},
    {"id":"kitchen-011","code":"BH-KT-011","category":"kitchen","image":"images/kitchen/mak (1).png","pricingType":"custom_quote","name":{"ar":"مطبخ رخامي فاخر #011","en":"Marble Finish Kitchen #011","tr":"Mermer Detay Mutfak #011"}},
    {"id":"kitchen-012","code":"BH-KT-012","category":"kitchen","image":"images/kitchen/mak (2).png","pricingType":"custom_quote","name":{"ar":"مطبخ رخامي فاخر #012","en":"Marble Finish Kitchen #012","tr":"Mermer Detay Mutfak #012"}},
    {"id":"kitchen-013","code":"BH-KT-013","category":"kitchen","image":"images/kitchen/Meta_AI_AQMh3EMV7dzBFr3NvVZvGYS7T6mnjWLprbOrnR5ojHSswJTNqlJyORYhBPZR-binzxY9Is-a6wlIXuijIekPh2ss_20261210_123858.jpg","pricingType":"custom_quote","name":{"ar":"المطابخ #013","en":"Kitchens #013","tr":"Mutfaklar #013"}},
    {"id":"kitchen-014","code":"BH-KT-014","category":"kitchen","image":"images/kitchen/son (1).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ سيغنتشر #014","en":"Signature Kitchen #014","tr":"İmza Mutfak Serisi #014"}},
    {"id":"kitchen-015","code":"BH-KT-015","category":"kitchen","image":"images/kitchen/son (1).png","pricingType":"custom_quote","name":{"ar":"مطبخ سيغنتشر #015","en":"Signature Kitchen #015","tr":"İmza Mutfak Serisi #015"}},
    {"id":"kitchen-016","code":"BH-KT-016","category":"kitchen","image":"images/kitchen/son (2).jpg","pricingType":"custom_quote","name":{"ar":"مطبخ سيغنتشر #016","en":"Signature Kitchen #016","tr":"İmza Mutfak Serisi #016"}},
    {"id":"kitchen-017","code":"BH-KT-017","category":"kitchen","image":"images/kitchen/son (2).png","pricingType":"custom_quote","name":{"ar":"مطبخ سيغنتشر #017","en":"Signature Kitchen #017","tr":"İmza Mutfak Serisi #017"}},
    {"id":"kitchen-018","code":"BH-KT-018","category":"kitchen","image":"images/kitchen/za (1).jpg","pricingType":"custom_quote","name":{"ar":"المطابخ #018","en":"Kitchens #018","tr":"Mutfaklar #018"}},
    {"id":"kitchen-019","code":"BH-KT-019","category":"kitchen","image":"images/kitchen/za (2).jpg","pricingType":"custom_quote","name":{"ar":"المطابخ #019","en":"Kitchens #019","tr":"Mutfaklar #019"}},
    {"id":"dining-room-001","code":"BH-DN-001","category":"dining-room","image":"images/dining-room/knsl (1).jpeg","pricingType":"custom_quote","name":{"ar":"كونسول فاخر #001","en":"Luxury Console #001","tr":"Lüks Konsol #001"}},
    {"id":"dining-room-002","code":"BH-DN-002","category":"dining-room","image":"images/dining-room/knsl (1).jpg","pricingType":"custom_quote","name":{"ar":"كونسول فاخر #002","en":"Luxury Console #002","tr":"Lüks Konsol #002"}},
    {"id":"dining-room-003","code":"BH-DN-003","category":"dining-room","image":"images/dining-room/knsl (2).jpg","pricingType":"custom_quote","name":{"ar":"كونسول فاخر #003","en":"Luxury Console #003","tr":"Lüks Konsol #003"}},
    {"id":"dining-room-004","code":"BH-DN-004","category":"dining-room","image":"images/dining-room/knsl (3).jpg","pricingType":"custom_quote","name":{"ar":"كونسول فاخر #004","en":"Luxury Console #004","tr":"Lüks Konsol #004"}},
    {"id":"dining-room-005","code":"BH-DN-005","category":"dining-room","image":"images/dining-room/ymk (1).jpg","pricingType":"custom_quote","name":{"ar":"طقم طعام فاخر #005","en":"Signature Dining Set #005","tr":"Yemek Odası Serisi #005"}},
    {"id":"dining-room-006","code":"BH-DN-006","category":"dining-room","image":"images/dining-room/ymk (1).png","pricingType":"custom_quote","name":{"ar":"طقم طعام فاخر #006","en":"Signature Dining Set #006","tr":"Yemek Odası Serisi #006"}},
    {"id":"dining-room-007","code":"BH-DN-007","category":"dining-room","image":"images/dining-room/ymk (2).jpg","pricingType":"custom_quote","name":{"ar":"طقم طعام فاخر #007","en":"Signature Dining Set #007","tr":"Yemek Odası Serisi #007"}},
    {"id":"dining-room-008","code":"BH-DN-008","category":"dining-room","image":"images/dining-room/ymk (2).png","pricingType":"custom_quote","name":{"ar":"طقم طعام فاخر #008","en":"Signature Dining Set #008","tr":"Yemek Odası Serisi #008"}},
    {"id":"dining-room-009","code":"BH-DN-009","category":"dining-room","image":"images/dining-room/ymk (3).jpg","pricingType":"custom_quote","name":{"ar":"طقم طعام فاخر #009","en":"Signature Dining Set #009","tr":"Yemek Odası Serisi #009"}},
    {"id":"dining-room-010","code":"BH-DN-010","category":"dining-room","image":"images/dining-room/ymk (4).jpg","pricingType":"custom_quote","name":{"ar":"طقم طعام فاخر #010","en":"Signature Dining Set #010","tr":"Yemek Odası Serisi #010"}},
    {"id":"dining-room-011","code":"BH-DN-011","category":"dining-room","image":"images/dining-room/ymk (5).jpg","pricingType":"custom_quote","name":{"ar":"طقم طعام فاخر #011","en":"Signature Dining Set #011","tr":"Yemek Odası Serisi #011"}},
    {"id":"dining-room-012","code":"BH-DN-012","category":"dining-room","image":"images/dining-room/ymk (6).jpg","pricingType":"custom_quote","name":{"ar":"طقم طعام فاخر #012","en":"Signature Dining Set #012","tr":"Yemek Odası Serisi #012"}},
    {"id":"dining-room-013","code":"BH-DN-013","category":"dining-room","image":"images/dining-room/ymk (7).jpg","pricingType":"custom_quote","name":{"ar":"طقم طعام فاخر #013","en":"Signature Dining Set #013","tr":"Yemek Odası Serisi #013"}},
    {"id":"dining-room-014","code":"BH-DN-014","category":"dining-room","image":"images/dining-room/ymk (8).jpg","pricingType":"custom_quote","name":{"ar":"طقم طعام فاخر #014","en":"Signature Dining Set #014","tr":"Yemek Odası Serisi #014"}},
    {"id":"coffee-table-001","code":"BH-CT-001","category":"coffee-table","image":"images/coffee-table/seba (1).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #001","en":"Artisan Coffee Table #001","tr":"Özel Tasarım Sehpa #001"}},
    {"id":"coffee-table-002","code":"BH-CT-002","category":"coffee-table","image":"images/coffee-table/seba (10).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #002","en":"Artisan Coffee Table #002","tr":"Özel Tasarım Sehpa #002"}},
    {"id":"coffee-table-003","code":"BH-CT-003","category":"coffee-table","image":"images/coffee-table/seba (11).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #003","en":"Artisan Coffee Table #003","tr":"Özel Tasarım Sehpa #003"}},
    {"id":"coffee-table-004","code":"BH-CT-004","category":"coffee-table","image":"images/coffee-table/seba (12).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #004","en":"Artisan Coffee Table #004","tr":"Özel Tasarım Sehpa #004"}},
    {"id":"coffee-table-005","code":"BH-CT-005","category":"coffee-table","image":"images/coffee-table/seba (13).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #005","en":"Artisan Coffee Table #005","tr":"Özel Tasarım Sehpa #005"}},
    {"id":"coffee-table-006","code":"BH-CT-006","category":"coffee-table","image":"images/coffee-table/seba (14).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #006","en":"Artisan Coffee Table #006","tr":"Özel Tasarım Sehpa #006"}},
    {"id":"coffee-table-007","code":"BH-CT-007","category":"coffee-table","image":"images/coffee-table/seba (15).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #007","en":"Artisan Coffee Table #007","tr":"Özel Tasarım Sehpa #007"}},
    {"id":"coffee-table-008","code":"BH-CT-008","category":"coffee-table","image":"images/coffee-table/seba (2).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #008","en":"Artisan Coffee Table #008","tr":"Özel Tasarım Sehpa #008"}},
    {"id":"coffee-table-009","code":"BH-CT-009","category":"coffee-table","image":"images/coffee-table/seba (3).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #009","en":"Artisan Coffee Table #009","tr":"Özel Tasarım Sehpa #009"}},
    {"id":"coffee-table-010","code":"BH-CT-010","category":"coffee-table","image":"images/coffee-table/seba (4).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #010","en":"Artisan Coffee Table #010","tr":"Özel Tasarım Sehpa #010"}},
    {"id":"coffee-table-011","code":"BH-CT-011","category":"coffee-table","image":"images/coffee-table/seba (5).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #011","en":"Artisan Coffee Table #011","tr":"Özel Tasarım Sehpa #011"}},
    {"id":"coffee-table-012","code":"BH-CT-012","category":"coffee-table","image":"images/coffee-table/seba (6).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #012","en":"Artisan Coffee Table #012","tr":"Özel Tasarım Sehpa #012"}},
    {"id":"coffee-table-013","code":"BH-CT-013","category":"coffee-table","image":"images/coffee-table/seba (7).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #013","en":"Artisan Coffee Table #013","tr":"Özel Tasarım Sehpa #013"}},
    {"id":"coffee-table-014","code":"BH-CT-014","category":"coffee-table","image":"images/coffee-table/seba (8).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #014","en":"Artisan Coffee Table #014","tr":"Özel Tasarım Sehpa #014"}},
    {"id":"coffee-table-015","code":"BH-CT-015","category":"coffee-table","image":"images/coffee-table/seba (9).jpg","pricingType":"custom_quote","name":{"ar":"طاولة قهوة فاخرة #015","en":"Artisan Coffee Table #015","tr":"Özel Tasarım Sehpa #015"}},
    {"id":"chairs-001","code":"BH-CH-001","category":"chairs","image":"images/chairs/krsy (1).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #001","en":"Bespoke Chair #001","tr":"Özel Üretim Sandalye #001"}},
    {"id":"chairs-002","code":"BH-CH-002","category":"chairs","image":"images/chairs/krsy (10).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #002","en":"Bespoke Chair #002","tr":"Özel Üretim Sandalye #002"}},
    {"id":"chairs-003","code":"BH-CH-003","category":"chairs","image":"images/chairs/krsy (11).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #003","en":"Bespoke Chair #003","tr":"Özel Üretim Sandalye #003"}},
    {"id":"chairs-004","code":"BH-CH-004","category":"chairs","image":"images/chairs/krsy (12).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #004","en":"Bespoke Chair #004","tr":"Özel Üretim Sandalye #004"}},
    {"id":"chairs-005","code":"BH-CH-005","category":"chairs","image":"images/chairs/krsy (13).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #005","en":"Bespoke Chair #005","tr":"Özel Üretim Sandalye #005"}},
    {"id":"chairs-006","code":"BH-CH-006","category":"chairs","image":"images/chairs/krsy (14).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #006","en":"Bespoke Chair #006","tr":"Özel Üretim Sandalye #006"}},
    {"id":"chairs-007","code":"BH-CH-007","category":"chairs","image":"images/chairs/krsy (15).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #007","en":"Bespoke Chair #007","tr":"Özel Üretim Sandalye #007"}},
    {"id":"chairs-008","code":"BH-CH-008","category":"chairs","image":"images/chairs/krsy (16).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #008","en":"Bespoke Chair #008","tr":"Özel Üretim Sandalye #008"}},
    {"id":"chairs-009","code":"BH-CH-009","category":"chairs","image":"images/chairs/krsy (17).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #009","en":"Bespoke Chair #009","tr":"Özel Üretim Sandalye #009"}},
    {"id":"chairs-010","code":"BH-CH-010","category":"chairs","image":"images/chairs/krsy (18).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #010","en":"Bespoke Chair #010","tr":"Özel Üretim Sandalye #010"}},
    {"id":"chairs-011","code":"BH-CH-011","category":"chairs","image":"images/chairs/krsy (19).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #011","en":"Bespoke Chair #011","tr":"Özel Üretim Sandalye #011"}},
    {"id":"chairs-012","code":"BH-CH-012","category":"chairs","image":"images/chairs/krsy (2).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #012","en":"Bespoke Chair #012","tr":"Özel Üretim Sandalye #012"}},
    {"id":"chairs-013","code":"BH-CH-013","category":"chairs","image":"images/chairs/krsy (20).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #013","en":"Bespoke Chair #013","tr":"Özel Üretim Sandalye #013"}},
    {"id":"chairs-014","code":"BH-CH-014","category":"chairs","image":"images/chairs/krsy (21).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #014","en":"Bespoke Chair #014","tr":"Özel Üretim Sandalye #014"}},
    {"id":"chairs-015","code":"BH-CH-015","category":"chairs","image":"images/chairs/krsy (22).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #015","en":"Bespoke Chair #015","tr":"Özel Üretim Sandalye #015"}},
    {"id":"chairs-016","code":"BH-CH-016","category":"chairs","image":"images/chairs/krsy (23).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #016","en":"Bespoke Chair #016","tr":"Özel Üretim Sandalye #016"}},
    {"id":"chairs-017","code":"BH-CH-017","category":"chairs","image":"images/chairs/krsy (24).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #017","en":"Bespoke Chair #017","tr":"Özel Üretim Sandalye #017"}},
    {"id":"chairs-018","code":"BH-CH-018","category":"chairs","image":"images/chairs/krsy (25).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #018","en":"Bespoke Chair #018","tr":"Özel Üretim Sandalye #018"}},
    {"id":"chairs-019","code":"BH-CH-019","category":"chairs","image":"images/chairs/krsy (3).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #019","en":"Bespoke Chair #019","tr":"Özel Üretim Sandalye #019"}},
    {"id":"chairs-020","code":"BH-CH-020","category":"chairs","image":"images/chairs/krsy (4).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #020","en":"Bespoke Chair #020","tr":"Özel Üretim Sandalye #020"}},
    {"id":"chairs-021","code":"BH-CH-021","category":"chairs","image":"images/chairs/krsy (5).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #021","en":"Bespoke Chair #021","tr":"Özel Üretim Sandalye #021"}},
    {"id":"chairs-022","code":"BH-CH-022","category":"chairs","image":"images/chairs/krsy (6).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #022","en":"Bespoke Chair #022","tr":"Özel Üretim Sandalye #022"}},
    {"id":"chairs-023","code":"BH-CH-023","category":"chairs","image":"images/chairs/krsy (7).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #023","en":"Bespoke Chair #023","tr":"Özel Üretim Sandalye #023"}},
    {"id":"chairs-024","code":"BH-CH-024","category":"chairs","image":"images/chairs/krsy (8).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #024","en":"Bespoke Chair #024","tr":"Özel Üretim Sandalye #024"}},
    {"id":"chairs-025","code":"BH-CH-025","category":"chairs","image":"images/chairs/krsy (9).jpeg","pricingType":"custom_quote","name":{"ar":"كرسي تفصيل خاص #025","en":"Bespoke Chair #025","tr":"Özel Üretim Sandalye #025"}},
    {"id":"makeup-vanity-001","code":"BH-MV-001","category":"makeup-vanity","image":"images/makeup-vanity/kuf (1).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #001","en":"Illuminated Vanity #001","tr":"Işıklı Makyaj Masası #001"}},
    {"id":"makeup-vanity-002","code":"BH-MV-002","category":"makeup-vanity","image":"images/makeup-vanity/kuf (1).png","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #002","en":"Illuminated Vanity #002","tr":"Işıklı Makyaj Masası #002"}},
    {"id":"makeup-vanity-003","code":"BH-MV-003","category":"makeup-vanity","image":"images/makeup-vanity/kuf (10).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #003","en":"Illuminated Vanity #003","tr":"Işıklı Makyaj Masası #003"}},
    {"id":"makeup-vanity-004","code":"BH-MV-004","category":"makeup-vanity","image":"images/makeup-vanity/kuf (11).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #004","en":"Illuminated Vanity #004","tr":"Işıklı Makyaj Masası #004"}},
    {"id":"makeup-vanity-005","code":"BH-MV-005","category":"makeup-vanity","image":"images/makeup-vanity/kuf (12).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #005","en":"Illuminated Vanity #005","tr":"Işıklı Makyaj Masası #005"}},
    {"id":"makeup-vanity-006","code":"BH-MV-006","category":"makeup-vanity","image":"images/makeup-vanity/kuf (13).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #006","en":"Illuminated Vanity #006","tr":"Işıklı Makyaj Masası #006"}},
    {"id":"makeup-vanity-007","code":"BH-MV-007","category":"makeup-vanity","image":"images/makeup-vanity/kuf (14).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #007","en":"Illuminated Vanity #007","tr":"Işıklı Makyaj Masası #007"}},
    {"id":"makeup-vanity-008","code":"BH-MV-008","category":"makeup-vanity","image":"images/makeup-vanity/kuf (15).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #008","en":"Illuminated Vanity #008","tr":"Işıklı Makyaj Masası #008"}},
    {"id":"makeup-vanity-009","code":"BH-MV-009","category":"makeup-vanity","image":"images/makeup-vanity/kuf (16).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #009","en":"Illuminated Vanity #009","tr":"Işıklı Makyaj Masası #009"}},
    {"id":"makeup-vanity-010","code":"BH-MV-010","category":"makeup-vanity","image":"images/makeup-vanity/kuf (17).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #010","en":"Illuminated Vanity #010","tr":"Işıklı Makyaj Masası #010"}},
    {"id":"makeup-vanity-011","code":"BH-MV-011","category":"makeup-vanity","image":"images/makeup-vanity/kuf (18).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #011","en":"Illuminated Vanity #011","tr":"Işıklı Makyaj Masası #011"}},
    {"id":"makeup-vanity-012","code":"BH-MV-012","category":"makeup-vanity","image":"images/makeup-vanity/kuf (2).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #012","en":"Illuminated Vanity #012","tr":"Işıklı Makyaj Masası #012"}},
    {"id":"makeup-vanity-013","code":"BH-MV-013","category":"makeup-vanity","image":"images/makeup-vanity/kuf (2).png","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #013","en":"Illuminated Vanity #013","tr":"Işıklı Makyaj Masası #013"}},
    {"id":"makeup-vanity-014","code":"BH-MV-014","category":"makeup-vanity","image":"images/makeup-vanity/kuf (3).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #014","en":"Illuminated Vanity #014","tr":"Işıklı Makyaj Masası #014"}},
    {"id":"makeup-vanity-015","code":"BH-MV-015","category":"makeup-vanity","image":"images/makeup-vanity/kuf (4).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #015","en":"Illuminated Vanity #015","tr":"Işıklı Makyaj Masası #015"}},
    {"id":"makeup-vanity-016","code":"BH-MV-016","category":"makeup-vanity","image":"images/makeup-vanity/kuf (5).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #016","en":"Illuminated Vanity #016","tr":"Işıklı Makyaj Masası #016"}},
    {"id":"makeup-vanity-017","code":"BH-MV-017","category":"makeup-vanity","image":"images/makeup-vanity/kuf (6).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #017","en":"Illuminated Vanity #017","tr":"Işıklı Makyaj Masası #017"}},
    {"id":"makeup-vanity-018","code":"BH-MV-018","category":"makeup-vanity","image":"images/makeup-vanity/kuf (7).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #018","en":"Illuminated Vanity #018","tr":"Işıklı Makyaj Masası #018"}},
    {"id":"makeup-vanity-019","code":"BH-MV-019","category":"makeup-vanity","image":"images/makeup-vanity/kuf (8).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #019","en":"Illuminated Vanity #019","tr":"Işıklı Makyaj Masası #019"}},
    {"id":"makeup-vanity-020","code":"BH-MV-020","category":"makeup-vanity","image":"images/makeup-vanity/kuf (9).jpg","pricingType":"custom_quote","name":{"ar":"تسريحة ومرآة مضاءة #020","en":"Illuminated Vanity #020","tr":"Işıklı Makyaj Masası #020"}},
    {"id":"bookcase-001","code":"BH-BK-001","category":"bookcase","image":"images/bookcase/ktap (1).jpg","pricingType":"custom_quote","name":{"ar":"مكتبة ديكورية #001","en":"Feature Bookcase #001","tr":"Dekoratif Kitaplık #001"}},
    {"id":"bookcase-002","code":"BH-BK-002","category":"bookcase","image":"images/bookcase/ktap (2).jpg","pricingType":"custom_quote","name":{"ar":"مكتبة ديكورية #002","en":"Feature Bookcase #002","tr":"Dekoratif Kitaplık #002"}},
    {"id":"bookcase-003","code":"BH-BK-003","category":"bookcase","image":"images/bookcase/ktap (3).jpg","pricingType":"custom_quote","name":{"ar":"مكتبة ديكورية #003","en":"Feature Bookcase #003","tr":"Dekoratif Kitaplık #003"}},
    {"id":"bookcase-004","code":"BH-BK-004","category":"bookcase","image":"images/bookcase/ktap (4).jpg","pricingType":"custom_quote","name":{"ar":"مكتبة ديكورية #004","en":"Feature Bookcase #004","tr":"Dekoratif Kitaplık #004"}},
    {"id":"office-001","code":"BH-OF-001","category":"office","image":"images/office/ofis (1).jpg","pricingType":"custom_quote","name":{"ar":"مكتب مودرن فاخر #001","en":"Executive Office #001","tr":"Yönetici Ofis Serisi #001"}},
    {"id":"office-002","code":"BH-OF-002","category":"office","image":"images/office/ofis (1).webp","pricingType":"custom_quote","name":{"ar":"مكتب مودرن فاخر #002","en":"Executive Office #002","tr":"Yönetici Ofis Serisi #002"}},
    {"id":"office-003","code":"BH-OF-003","category":"office","image":"images/office/ofis (10).jpg","pricingType":"custom_quote","name":{"ar":"مكتب مودرن فاخر #003","en":"Executive Office #003","tr":"Yönetici Ofis Serisi #003"}},
    {"id":"office-004","code":"BH-OF-004","category":"office","image":"images/office/ofis (11).jpg","pricingType":"custom_quote","name":{"ar":"مكتب مودرن فاخر #004","en":"Executive Office #004","tr":"Yönetici Ofis Serisi #004"}},
    {"id":"office-005","code":"BH-OF-005","category":"office","image":"images/office/ofis (12).jpg","pricingType":"custom_quote","name":{"ar":"مكتب مودرن فاخر #005","en":"Executive Office #005","tr":"Yönetici Ofis Serisi #005"}},
    {"id":"office-006","code":"BH-OF-006","category":"office","image":"images/office/ofis (13).jpg","pricingType":"custom_quote","name":{"ar":"مكتب مودرن فاخر #006","en":"Executive Office #006","tr":"Yönetici Ofis Serisi #006"}},
    {"id":"office-007","code":"BH-OF-007","category":"office","image":"images/office/ofis (14).jpg","pricingType":"custom_quote","name":{"ar":"مكتب مودرن فاخر #007","en":"Executive Office #007","tr":"Yönetici Ofis Serisi #007"}},
    {"id":"office-008","code":"BH-OF-008","category":"office","image":"images/office/ofis (7).jpg","pricingType":"custom_quote","name":{"ar":"مكتب مودرن فاخر #008","en":"Executive Office #008","tr":"Yönetici Ofis Serisi #008"}},
    {"id":"office-009","code":"BH-OF-009","category":"office","image":"images/office/ofis (8).jpg","pricingType":"custom_quote","name":{"ar":"مكتب مودرن فاخر #009","en":"Executive Office #009","tr":"Yönetici Ofis Serisi #009"}},
    {"id":"office-010","code":"BH-OF-010","category":"office","image":"images/office/ofis (9).jpg","pricingType":"custom_quote","name":{"ar":"مكتب مودرن فاخر #010","en":"Executive Office #010","tr":"Yönetici Ofis Serisi #010"}},
    {"id":"bathroom-001","code":"BH-BT-001","category":"bathroom","image":"images/bathroom/bany (1).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #001","en":"Luxury Bath Vanity #001","tr":"Lüks Banyo Dolabı #001"}},
    {"id":"bathroom-002","code":"BH-BT-002","category":"bathroom","image":"images/bathroom/bany (10).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #002","en":"Luxury Bath Vanity #002","tr":"Lüks Banyo Dolabı #002"}},
    {"id":"bathroom-003","code":"BH-BT-003","category":"bathroom","image":"images/bathroom/bany (11).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #003","en":"Luxury Bath Vanity #003","tr":"Lüks Banyo Dolabı #003"}},
    {"id":"bathroom-004","code":"BH-BT-004","category":"bathroom","image":"images/bathroom/bany (12).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #004","en":"Luxury Bath Vanity #004","tr":"Lüks Banyo Dolabı #004"}},
    {"id":"bathroom-005","code":"BH-BT-005","category":"bathroom","image":"images/bathroom/bany (13).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #005","en":"Luxury Bath Vanity #005","tr":"Lüks Banyo Dolabı #005"}},
    {"id":"bathroom-006","code":"BH-BT-006","category":"bathroom","image":"images/bathroom/bany (14).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #006","en":"Luxury Bath Vanity #006","tr":"Lüks Banyo Dolabı #006"}},
    {"id":"bathroom-007","code":"BH-BT-007","category":"bathroom","image":"images/bathroom/bany (15).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #007","en":"Luxury Bath Vanity #007","tr":"Lüks Banyo Dolabı #007"}},
    {"id":"bathroom-008","code":"BH-BT-008","category":"bathroom","image":"images/bathroom/bany (16).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #008","en":"Luxury Bath Vanity #008","tr":"Lüks Banyo Dolabı #008"}},
    {"id":"bathroom-009","code":"BH-BT-009","category":"bathroom","image":"images/bathroom/bany (2).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #009","en":"Luxury Bath Vanity #009","tr":"Lüks Banyo Dolabı #009"}},
    {"id":"bathroom-010","code":"BH-BT-010","category":"bathroom","image":"images/bathroom/bany (3).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #010","en":"Luxury Bath Vanity #010","tr":"Lüks Banyo Dolabı #010"}},
    {"id":"bathroom-011","code":"BH-BT-011","category":"bathroom","image":"images/bathroom/bany (4).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #011","en":"Luxury Bath Vanity #011","tr":"Lüks Banyo Dolabı #011"}},
    {"id":"bathroom-012","code":"BH-BT-012","category":"bathroom","image":"images/bathroom/bany (5).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #012","en":"Luxury Bath Vanity #012","tr":"Lüks Banyo Dolabı #012"}},
    {"id":"bathroom-013","code":"BH-BT-013","category":"bathroom","image":"images/bathroom/bany (6).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #013","en":"Luxury Bath Vanity #013","tr":"Lüks Banyo Dolabı #013"}},
    {"id":"bathroom-014","code":"BH-BT-014","category":"bathroom","image":"images/bathroom/bany (7).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #014","en":"Luxury Bath Vanity #014","tr":"Lüks Banyo Dolabı #014"}},
    {"id":"bathroom-015","code":"BH-BT-015","category":"bathroom","image":"images/bathroom/bany (8).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #015","en":"Luxury Bath Vanity #015","tr":"Lüks Banyo Dolabı #015"}},
    {"id":"bathroom-016","code":"BH-BT-016","category":"bathroom","image":"images/bathroom/bany (9).jpg","pricingType":"custom_quote","name":{"ar":"وحدة حمام فاخرة #016","en":"Luxury Bath Vanity #016","tr":"Lüks Banyo Dolabı #016"}},
    {"id":"laundry-room-001","code":"BH-LD-001","category":"laundry-room","image":"images/laundry-room/çamç (1).jpg","pricingType":"custom_quote","name":{"ar":"وحدة غرفة غسيل #001","en":"Custom Laundry Unit #001","tr":"Çamaşır Odası Ünitesi #001"}},
    {"id":"laundry-room-002","code":"BH-LD-002","category":"laundry-room","image":"images/laundry-room/çamç (2).jpg","pricingType":"custom_quote","name":{"ar":"وحدة غرفة غسيل #002","en":"Custom Laundry Unit #002","tr":"Çamaşır Odası Ünitesi #002"}},
    {"id":"laundry-room-003","code":"BH-LD-003","category":"laundry-room","image":"images/laundry-room/çamç (3).jpg","pricingType":"custom_quote","name":{"ar":"وحدة غرفة غسيل #003","en":"Custom Laundry Unit #003","tr":"Çamaşır Odası Ünitesi #003"}},
    {"id":"laundry-room-004","code":"BH-LD-004","category":"laundry-room","image":"images/laundry-room/çamç (4).jpg","pricingType":"custom_quote","name":{"ar":"وحدة غرفة غسيل #004","en":"Custom Laundry Unit #004","tr":"Çamaşır Odası Ünitesi #004"}},
    {"id":"laundry-room-005","code":"BH-LD-005","category":"laundry-room","image":"images/laundry-room/çamç (5).jpg","pricingType":"custom_quote","name":{"ar":"وحدة غرفة غسيل #005","en":"Custom Laundry Unit #005","tr":"Çamaşır Odası Ünitesi #005"}}
  ];

  // Hydrate each product with its category defaults (priceHint, description, materials)
  // while preserving any item-specific override you add later.
  global.BRAINA_PRODUCTS = rawProducts.map(function (p) {
    var cat = catMap[p.category] || {};
    return {
      id: p.id,
      code: p.code,
      category: p.category,
      image: p.image,
      name: p.name,
      description: p.description || cat.desc || { ar: '', en: '', tr: '' },
      pricingType: p.pricingType || 'custom_quote',
      priceHint: p.priceHint || cat.hint || {
        ar: 'يُحدَّد حسب المقاس والخامة',
        en: 'Quoted based on size & material',
        tr: 'Ölçü ve malzemeye göre fiyatlandırılır'
      },
      materials: p.materials || cat.materials || ['wood', 'velvet', 'marble', 'custom']
    };
  });
})(window);