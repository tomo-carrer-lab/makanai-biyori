"use strict";
const CATALOG = [
  {
    "shop": "seven",
    "brandName": "セブン‐イレブン",
    "brandLogo": {
      "name": "セブン‐イレブン",
      "url": "https://www.sej.co.jp/library/common/rn202304/images/common/img_logo.png",
      "local": "seven-logo.webp"
    },
    "products": {
      "salmon": {
        "name": "７プレミアム 銀鮭の塩焼",
        "aisle": "チルド惣菜・1切",
        "kind": "主菜",
        "source": "https://www.sej.co.jp/products/a/item/104363/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/104363/C1F8AE3053A949E735A340FC08EEB413.jpg",
        "local": "seven-104363.webp",
        "area": "東北、関東、甲信越、北陸、東海、近畿、中国、四国、九州",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30",
        "brandName": "セブンプレミアム",
        "brandLogo": {
          "name": "セブンプレミアム",
          "url": "https://www.sej.co.jp/library/common/products/branding/logo_premium.png",
          "local": "seven-premium-logo.webp"
        }
      },
      "mackerel": {
        "name": "７プレミアム さばの味噌煮",
        "aisle": "チルド惣菜・1切",
        "kind": "主菜",
        "source": "https://www.sej.co.jp/products/a/item/103347/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/103347/8896E6617258E6403219349A60A45C70.jpg",
        "local": "seven-103347.webp",
        "area": "東北、関東、甲信越、北陸、東海、近畿、中国、四国、九州",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30",
        "brandName": "セブンプレミアム",
        "brandLogo": {
          "name": "セブンプレミアム",
          "url": "https://www.sej.co.jp/library/common/products/branding/logo_premium.png",
          "local": "seven-premium-logo.webp"
        }
      },
      "rice": {
        "name": "７プレミアム 国産米ごはん １８０ｇ",
        "aisle": "パックごはん売り場・1パック",
        "kind": "主食",
        "source": "https://www.sej.co.jp/products/a/item/340762/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/340762/7D3C209F68C62A8650F3C625C0984FC4.jpg",
        "local": "seven-340762.webp",
        "area": "全国",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30",
        "brandName": "セブンプレミアム",
        "brandLogo": {
          "name": "セブンプレミアム",
          "url": "https://www.sej.co.jp/library/common/products/branding/logo_premium.png",
          "local": "seven-premium-logo.webp"
        }
      },
      "greens": {
        "name": "緑黄色野菜がとれる ほうれん草の胡麻和え",
        "aisle": "冷蔵サラダ・1パック",
        "kind": "副菜",
        "source": "https://www.sej.co.jp/products/a/item/106092/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/106092/C39A366DF28CC7D8307C85FF83736A90.jpg",
        "local": "seven-106092.webp",
        "area": "関東、石川県、福井県、岐阜県、愛知県、三重県、鳥取県、島根県、岡山県、広島県",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30"
      },
      "soboro": {
        "name": "鶏そぼろご飯",
        "aisle": "お弁当売り場・1個",
        "kind": "主食＋主菜",
        "source": "https://www.sej.co.jp/products/a/item/044533/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/044533/32122FF130019E62DD34A37245AA8AE3.jpg",
        "local": "seven-044533.webp",
        "area": "北海道、東北、関東、甲信越、北陸、岐阜県、愛知県、三重県、鳥取県、島根県、岡山県、広島県、沖縄",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30"
      },
      "roll": {
        "name": "たんぱく質が摂れるチキンロール",
        "aisle": "サンドイッチ売り場・1個",
        "kind": "主食＋主菜",
        "source": "https://www.sej.co.jp/products/a/item/054157/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/054157/39BC5F4F0E678915062ECCCF0AE6D930.jpg",
        "local": "seven-054157.webp",
        "area": "宮城県、山形県、福島県、関東、東海、中国、四国",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30"
      },
      "onigiri": {
        "name": "手巻おにぎり 炭火焼銀しゃけ",
        "aisle": "おにぎり売り場・1個",
        "kind": "主食",
        "source": "https://www.sej.co.jp/products/a/item/041249/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/041249/7F6C3F2B38A7F58B57005C0E0E2AB87F.jpg",
        "local": "seven-041249.webp",
        "area": "関東、山梨県、北陸、近畿、島根県、広島県、山口県、沖縄",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30"
      },
      "shabu": {
        "name": "たんぱく質が摂れる柚子ポン酢の豚しゃぶサラダ",
        "aisle": "冷蔵サラダ・1パック",
        "kind": "主菜＋副菜",
        "source": "https://www.sej.co.jp/products/a/item/103927/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/103927/7655FA259884F9E12D5F388B1B7CCC29.jpg",
        "local": "seven-103927.webp",
        "area": "東北、関東、甲信越、北陸、東海",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30"
      },
      "chickenSalad": {
        "name": "たんぱく質が摂れる鶏むね肉サラダ",
        "aisle": "冷蔵サラダ・1パック",
        "kind": "主菜＋副菜",
        "source": "https://www.sej.co.jp/products/a/item/103901/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/103901/BF024C525BC2468C13CC9E1EE620C065.jpg",
        "local": "seven-103901.webp",
        "area": "東北、関東、北陸、東海、中国、九州",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30"
      },
      "egg": {
        "name": "７プレミアム味付き半熟ゆでたまご１個入",
        "aisle": "チルド惣菜・1個",
        "kind": "卵",
        "source": "https://www.sej.co.jp/products/a/item/102041/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/102041/0DE80BECC6C13FA3B0A92A336956B62E.jpg",
        "local": "seven-102041.webp",
        "area": "東北、関東、甲信越、北陸、東海、近畿、中国、四国、九州",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30",
        "brandName": "セブンプレミアム",
        "brandLogo": {
          "name": "セブンプレミアム",
          "url": "https://www.sej.co.jp/library/common/products/branding/logo_premium.png",
          "local": "seven-premium-logo.webp"
        }
      },
      "fruit": {
        "name": "７プレミアム フルーツミックス １８０ｇ",
        "aisle": "加工食品売り場・1袋",
        "kind": "果物",
        "source": "https://www.sej.co.jp/products/a/item/380369/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/380369/CB7C0FFD0CDA5D4FA85C3571A7E05B45.jpg",
        "local": "seven-380369.webp",
        "area": "全国",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30",
        "brandName": "セブンプレミアム",
        "brandLogo": {
          "name": "セブンプレミアム",
          "url": "https://www.sej.co.jp/library/common/products/branding/logo_premium.png",
          "local": "seven-premium-logo.webp"
        }
      },
      "yogurt": {
        "name": "７プレミアム のむヨーグルト アロエ １９０ｇ",
        "aisle": "乳飲料売り場・1本",
        "kind": "乳製品",
        "source": "https://www.sej.co.jp/products/a/item/210466/",
        "image": "https://img-afd.7api-01.dp1.sej.co.jp/item-image/210466/E67A800CE51924CF5A4D2E3D4CDD807E.jpg",
        "local": "seven-210466.webp",
        "area": "全国",
        "evidenceLabel": "セブン‐イレブン公式商品情報",
        "checked": "2026-11-30",
        "brandName": "セブンプレミアム",
        "brandLogo": {
          "name": "セブンプレミアム",
          "url": "https://www.sej.co.jp/library/common/products/branding/logo_premium.png",
          "local": "seven-premium-logo.webp"
        }
      }
    },
    "meals": [
      {
        "id": "salmon",
        "title": "銀鮭の塩焼と青菜の定食",
        "group": "魚",
        "hero": "salmon",
        "items": [
          "salmon",
          "greens",
          "rice"
        ],
        "prep": "heat",
        "desc": "直火で焼いた銀鮭に、ほうれん草の胡麻和えと白いごはんを合わせます。",
        "how": "銀鮭とパックごはんをそれぞれ表示通りにレンジで温めます。胡麻和えは開けてそのまま。",
        "additions": [
          "egg",
          "fruit",
          "yogurt"
        ]
      },
      {
        "id": "mackerel",
        "title": "さばの味噌煮と青菜の定食",
        "group": "魚",
        "hero": "mackerel",
        "items": [
          "mackerel",
          "greens",
          "rice"
        ],
        "prep": "heat",
        "desc": "甘辛い味噌煮に、だしとごまの風味がきいた青菜を添えます。",
        "how": "さばの味噌煮とパックごはんをそれぞれ表示通りにレンジで温めます。胡麻和えはそのまま食べられます。",
        "additions": [
          "fruit",
          "egg",
          "yogurt"
        ]
      },
      {
        "id": "soboro",
        "title": "鶏そぼろご飯と青菜の小鉢",
        "group": "鶏肉",
        "hero": "soboro",
        "items": [
          "soboro",
          "greens"
        ],
        "prep": "heat",
        "desc": "鶏と玉子のそぼろをのせただし飯に、ほうれん草の胡麻和えを一皿。",
        "how": "そぼろご飯はパッケージの表示に従って温め、胡麻和えを添えます。",
        "additions": [
          "egg",
          "fruit",
          "yogurt",
          "shabu"
        ]
      },
      {
        "id": "seven-roll",
        "title": "チキンロールと青菜の小鉢",
        "group": "鶏肉",
        "hero": "product",
        "items": [
          "roll",
          "greens"
        ],
        "prep": "cold",
        "desc": "サラダチキンと半熟卵のロールパンに、ごまの香る青菜を合わせます。",
        "how": "2品とも開けたらそのまま食べられます。",
        "additions": [
          "egg",
          "fruit",
          "yogurt",
          "chickenSalad"
        ]
      },
      {
        "id": "seven-shabu",
        "title": "豚しゃぶサラダと焼き鮭おにぎり",
        "group": "豚肉",
        "hero": "product",
        "items": [
          "shabu",
          "onigiri"
        ],
        "prep": "cold",
        "desc": "柚子ポン酢の豚しゃぶサラダに、炭火焼銀しゃけのおにぎりを組み合わせます。",
        "how": "サラダに付属のポン酢をかけ、おにぎりは開けてそのまま食べられます。",
        "additions": [
          "greens",
          "fruit",
          "egg",
          "yogurt"
        ]
      },
      {
        "id": "seven-salad",
        "title": "鶏むね肉サラダと焼き鮭おにぎり",
        "group": "鶏肉",
        "hero": "product",
        "items": [
          "chickenSalad",
          "onigiri"
        ],
        "prep": "cold",
        "desc": "蒸し鶏と玉子、根菜のサラダに、海苔を巻いた焼き鮭おにぎりを合わせます。",
        "how": "サラダに付属のドレッシングをかけます。おにぎりも温めずに食べられます。",
        "additions": [
          "fruit",
          "greens",
          "egg",
          "yogurt"
        ]
      }
    ],
    "extraPool": [
      "greens",
      "shabu",
      "chickenSalad",
      "egg",
      "fruit",
      "yogurt"
    ]
  },
  {
    "shop": "family",
    "brandName": "ファミリーマート",
    "brandLogo": {
      "url": "https://www.family.co.jp/content/dam/img/logo/sp/logo_fm.png",
      "local": "family-logo.png"
    },
    "products": {
      "shabu": {
        "name": "たんぱく質が摂れる！豚しゃぶのサラダ",
        "aisle": "サラダ売り場・1パック",
        "kind": "主菜＋副菜",
        "source": "https://www.family.co.jp/goods/salad/1210804.html",
        "image": "https://www.family.co.jp/content/dam/family/goods/1210804.jpg",
        "local": "family-shabu.webp",
        "evidenceLabel": "ファミリーマート公式・関東",
        "brandName": "ファミマル",
        "brandLogo": {
          "url": "https://www.family.co.jp/content/dam/family/goods_images/famimaru/logo_famimaru.svg",
          "local": "family-famimaru.svg"
        }
      },
      "egg": {
        "name": "たんぱく質が摂れる！カニカマとたまごのサラダ",
        "aisle": "サラダ売り場・1パック",
        "kind": "主菜＋副菜",
        "source": "https://www.family.co.jp/goods/salad/1210873.html",
        "image": "https://www.family.co.jp/content/dam/family/goods/1210873.jpg",
        "local": "family-egg.webp",
        "evidenceLabel": "ファミリーマート公式・関東",
        "brandName": "ファミマル",
        "brandLogo": {
          "url": "https://www.family.co.jp/content/dam/family/goods_images/famimaru/logo_famimaru.svg",
          "local": "family-famimaru.svg"
        }
      },
      "redsalmon": {
        "name": "手巻　紅しゃけ",
        "aisle": "おむすび売り場・1個",
        "kind": "主食",
        "source": "https://www.family.co.jp/goods/omusubi/0410151.html",
        "image": "https://www.family.co.jp/content/dam/family/goods/0410151.jpg",
        "local": "family-redsalmon.webp",
        "evidenceLabel": "ファミリーマート公式・関東",
        "brandName": "ファミマル",
        "brandLogo": {
          "url": "https://www.family.co.jp/content/dam/family/goods_images/famimaru/logo_famimaru.svg",
          "local": "family-famimaru.svg"
        }
      },
      "musubi_set": {
        "name": "【東北・関東】おむすびおかずセット（昆布・ツナマヨネーズ）",
        "aisle": "おむすび売り場・1パック",
        "kind": "主食＋主菜",
        "source": "https://www.family.co.jp/goods/omusubi/0414005.html",
        "image": "https://www.family.co.jp/content/dam/family/goods/0414005.jpg",
        "local": "family-musubi_set.webp",
        "evidenceLabel": "ファミリーマート公式・関東",
        "brandName": "ファミマル",
        "brandLogo": {
          "url": "https://www.family.co.jp/content/dam/family/goods_images/famimaru/logo_famimaru.svg",
          "local": "family-famimaru.svg"
        }
      },
      "choregi": {
        "name": "チョレギサラダ",
        "aisle": "サラダ売り場・1パック",
        "kind": "副菜",
        "source": "https://www.family.co.jp/goods/salad/1210842.html",
        "image": "https://www.family.co.jp/content/dam/family/goods/1210842.jpg",
        "local": "family-choregi.webp",
        "evidenceLabel": "ファミリーマート公式・関東",
        "brandName": "ファミマル",
        "brandLogo": {
          "url": "https://www.family.co.jp/content/dam/family/goods_images/famimaru/logo_famimaru.svg",
          "local": "family-famimaru.svg"
        }
      },
      "salt": {
        "name": "大きなおむすび　塩おむすび",
        "aisle": "おむすび売り場・1個",
        "kind": "主食",
        "source": "https://www.family.co.jp/goods/omusubi/0411707.html",
        "image": "https://www.family.co.jp/content/dam/family/goods/0411707.jpg",
        "local": "family-salt.webp",
        "evidenceLabel": "ファミリーマート公式・関東",
        "brandName": "ファミマル",
        "brandLogo": {
          "url": "https://www.family.co.jp/content/dam/family/goods_images/famimaru/logo_famimaru.svg",
          "local": "family-famimaru.svg"
        }
      },
      "salmon": {
        "name": "ふっくらと焼き上げた銀鮭の塩焼き",
        "aisle": "冷蔵惣菜売り場・1パック",
        "kind": "主菜",
        "source": "https://www.family.co.jp/goods/sidedishes/1150063.html",
        "image": "https://www.family.co.jp/content/dam/family/goods/1150063.jpg",
        "local": "family-salmon.webp",
        "evidenceLabel": "ファミリーマート公式・関東",
        "brandName": "ファミマル",
        "brandLogo": {
          "url": "https://www.family.co.jp/content/dam/family/goods_images/famimaru/logo_famimaru.svg",
          "local": "family-famimaru.svg"
        }
      },
      "banana": {
        "name": "Premium Highlandバナナ（1本）",
        "aisle": "果物売り場・1本",
        "kind": "果物",
        "source": "https://www.family.co.jp/goods/chilleddaily/2870205.html",
        "image": "https://www.family.co.jp/content/dam/family/goods/2870205.jpg",
        "local": "family-banana.webp",
        "evidenceLabel": "ファミリーマート公式・関東",
        "brandName": "ファミマル",
        "brandLogo": {
          "url": "https://www.family.co.jp/content/dam/family/goods_images/famimaru/logo_famimaru.svg",
          "local": "family-famimaru.svg"
        }
      },
      "yogurt": {
        "name": "のむヨーグルトプレーン",
        "aisle": "冷蔵飲料売り場・1本",
        "kind": "乳製品",
        "source": "https://www.family.co.jp/goods/drink/1730944.html",
        "image": "https://www.family.co.jp/content/dam/family/goods/1730944.jpg",
        "local": "family-yogurt.webp",
        "evidenceLabel": "ファミリーマート公式・関東",
        "brandName": "ファミマル",
        "brandLogo": {
          "url": "https://www.family.co.jp/content/dam/family/goods_images/famimaru/logo_famimaru.svg",
          "local": "family-famimaru.svg"
        }
      },
      "boiled_egg": {
        "name": "半熟ゆでたまご　1個入",
        "aisle": "冷蔵たまご売り場・1個",
        "kind": "卵のおかず",
        "source": "https://www.family.co.jp/goods/chilleddaily/2540214.html",
        "image": "https://www.family.co.jp/content/dam/family/goods/2540214.jpg",
        "local": "family-boiled-egg.webp",
        "evidenceLabel": "ファミリーマート公式・関東",
        "brandName": "ファミマル",
        "brandLogo": {
          "url": "https://www.family.co.jp/content/dam/family/goods_images/famimaru/logo_famimaru.svg",
          "local": "family-famimaru.svg"
        }
      }
    },
    "meals": [
      {
        "id": "shabu",
        "title": "豚しゃぶサラダと塩おむすび",
        "desc": "ポン酢でさっぱり食べる豚しゃぶと、塩をきかせた大きめのおむすび。",
        "group": "豚肉",
        "hero": "product",
        "items": [
          "shabu",
          "salt"
        ],
        "prep": "cold",
        "how": "サラダに付属のポン酢ドレッシングをかけ、おむすびを添えます。",
        "additions": [
          "banana",
          "yogurt",
          "choregi",
          "egg"
        ]
      },
      {
        "id": "family-egg",
        "title": "紅しゃけおむすびとカニカマたまごサラダ",
        "desc": "紅しゃけのおむすびに、カニカマとゆでたまご入りの野菜サラダを合わせます。",
        "group": "卵",
        "hero": "product",
        "items": [
          "redsalmon",
          "egg"
        ],
        "prep": "cold",
        "how": "サラダに付属のすりおろし野菜ドレッシングをかけ、紅しゃけのおむすびと一緒にどうぞ。",
        "additions": [
          "choregi",
          "banana",
          "yogurt",
          "shabu"
        ]
      },
      {
        "id": "family-musubi",
        "title": "おむすびおかずセットとチョレギサラダ",
        "desc": "おむすびとコロッケ、たまご焼き、赤ウインナーのセットに、海苔の香るサラダを。",
        "group": "卵",
        "hero": "product",
        "items": [
          "musubi_set",
          "choregi"
        ],
        "prep": "cold",
        "how": "おむすびセットは開けてそのまま。サラダに付属のきざみ海苔とうま塩ドレッシングを合わせます。",
        "additions": [
          "yogurt",
          "banana",
          "egg",
          "shabu"
        ]
      },
      {
        "id": "salmon",
        "title": "銀鮭の塩焼きと塩おむすび",
        "desc": "ふっくら焼いた銀鮭に、塩おむすびとレタスやわかめのサラダを合わせます。",
        "group": "魚",
        "hero": "product",
        "items": [
          "salmon",
          "salt",
          "choregi"
        ],
        "prep": "heat",
        "how": "銀鮭だけをパッケージの表示通りにレンジで温めます。おむすびとサラダはそのまま食べられます。",
        "additions": [
          "banana",
          "yogurt",
          "egg"
        ]
      }
    ],
    "extraPool": [
      "shabu",
      "egg",
      "choregi",
      "banana",
      "yogurt",
      "boiled_egg"
    ]
  },
  {
    "shop": "lawson",
    "brandName": "ローソン",
    "brandLogo": {
      "url": "https://www.lawson.co.jp/common2015/img/logo_lawson.png",
      "local": "lawson-logo.png"
    },
    "products": {
      "salmon": {
        "name": "銀鮭の塩焼",
        "aisle": "冷蔵惣菜・1切",
        "kind": "主菜",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1443791_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l643300_5.png",
        "local": "lawson-salmon.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "cabbage": {
        "name": "千切りキャベツ",
        "aisle": "カット野菜・150g／袋",
        "kind": "副菜",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1389702_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l557346_5.png",
        "local": "lawson-cabbage.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "rice": {
        "name": "コシヒカリごはん",
        "aisle": "パックごはん・180g",
        "kind": "主食",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1427973_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l593843_5.png",
        "local": "lawson-rice.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "aji": {
        "name": "ふっくらあじフライ",
        "aisle": "レジ横の揚げ物・1個",
        "kind": "主菜",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1390625_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/n503714.png",
        "local": "lawson-aji.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "tuna": {
        "name": "手巻おにぎり　シーチキン®マヨネーズ",
        "aisle": "おにぎり・1個",
        "kind": "主食",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1532767_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l819890.png",
        "local": "lawson-tuna.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "nanban": {
        "name": "冷たいまま食べる　チキン南蛮",
        "aisle": "冷蔵惣菜・1食",
        "kind": "主菜",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1531916_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l794390.png",
        "local": "lawson-nanban.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "pork": {
        "name": "豚の生姜焼",
        "aisle": "冷蔵惣菜・110g",
        "kind": "主菜",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1532207_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l821316.png",
        "local": "lawson-pork.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "mackerel": {
        "name": "さばの味噌煮",
        "aisle": "冷蔵惣菜・118g",
        "kind": "主菜",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1528381_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l811565.png",
        "local": "lawson-mackerel.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "shio": {
        "name": "塩にぎり",
        "aisle": "おにぎり・1個",
        "kind": "主食",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1527622_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l810861.png",
        "local": "lawson-shio.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "sake": {
        "name": "手巻おにぎり　炙り熟成紅鮭",
        "aisle": "おにぎり・1個",
        "kind": "主食",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1532764_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l819884.png",
        "local": "lawson-sake.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "apple": {
        "name": "皮むきりんご",
        "aisle": "カットフルーツ・85g／袋",
        "kind": "果物",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1470286_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l730972_1.png",
        "local": "lawson-peeled-apple.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "yogurt": {
        "name": "のむヨーグルト　プレーン",
        "aisle": "冷蔵飲料・240g／本",
        "kind": "乳製品",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1532642_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l817758_1.png",
        "local": "lawson-drink-yogurt.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      },
      "egg": {
        "name": "からむきゆでたまご",
        "aisle": "冷蔵惣菜・1個",
        "kind": "副菜",
        "source": "https://www.lawson.co.jp/recommend/original/detail/1485814_1996.html",
        "image": "https://www.lawson.co.jp/recommend/original/detail/img/l752582_2.png",
        "local": "lawson-peeled-egg.webp",
        "evidenceLabel": "ローソン公式の商品情報"
      }
    },
    "meals": [
      {
        "id": "salmon",
        "title": "銀鮭の塩焼き定食",
        "desc": "焼いてある銀鮭とごはんに、千切りキャベツを添える一食です。",
        "group": "魚",
        "hero": "salmon",
        "items": [
          "salmon",
          "cabbage",
          "rice"
        ],
        "prep": "heat",
        "how": "ごはんとおかずをそれぞれの包装表示に従って電子レンジで温めます。千切りキャベツは洗わずそのまま食べられます。",
        "additions": [
          "apple",
          "yogurt",
          "aji"
        ]
      },
      {
        "id": "mackerel",
        "title": "さばの味噌煮定食",
        "desc": "こっくりした味噌だれで煮付けたさばに、ごはんとキャベツを合わせます。",
        "group": "魚",
        "hero": "mackerel",
        "items": [
          "mackerel",
          "cabbage",
          "rice"
        ],
        "prep": "heat",
        "how": "ごはんとおかずをそれぞれの包装表示に従って電子レンジで温めます。千切りキャベツは洗わずそのまま食べられます。",
        "additions": [
          "apple",
          "yogurt",
          "nanban"
        ]
      },
      {
        "id": "ginger-pork",
        "title": "豚の生姜焼き定食",
        "desc": "生姜のきいた豚ロースとシャキシャキのキャベツを、ごはんと一緒に。",
        "group": "豚肉",
        "hero": "ginger-pork",
        "items": [
          "pork",
          "cabbage",
          "rice"
        ],
        "prep": "heat",
        "how": "ごはんとおかずをそれぞれの包装表示に従って電子レンジで温めます。千切りキャベツは洗わずそのまま食べられます。",
        "additions": [
          "apple",
          "yogurt",
          "aji"
        ]
      },
      {
        "id": "aji",
        "title": "あじフライとキャベツの定食",
        "desc": "レジ横のあじフライに、キャベツとごはんを合わせます。",
        "group": "魚",
        "hero": "aji",
        "items": [
          "aji",
          "cabbage",
          "rice"
        ],
        "prep": "heat",
        "how": "ごはんを包装表示に従ってレンジで温めます。あじフライと洗わず食べられるキャベツを添えます。",
        "additions": [
          "apple",
          "yogurt",
          "nanban"
        ]
      },
      {
        "id": "lawson-nanban",
        "title": "冷たいチキン南蛮と塩にぎり",
        "desc": "タルタルソース付きのチキン南蛮に、素朴な塩にぎりを合わせます。",
        "group": "鶏肉",
        "hero": "product",
        "items": [
          "nanban",
          "shio",
          "cabbage"
        ],
        "prep": "cold",
        "how": "チキン南蛮は冷たいままで。塩にぎりと、袋から出して食べられる千切りキャベツを一緒にどうぞ。",
        "additions": [
          "apple",
          "yogurt",
          "aji"
        ]
      },
      {
        "id": "lawson-onigiri-aji",
        "title": "紅鮭おにぎりとあじフライ",
        "desc": "鮭のおにぎりに、レジ横のあじフライと千切りキャベツを合わせます。",
        "group": "魚",
        "hero": "product",
        "items": [
          "sake",
          "aji",
          "cabbage"
        ],
        "prep": "cold",
        "how": "あじフライは店頭で調理済みです。おにぎりとキャベツを開ければそのまま食べられます。",
        "additions": [
          "yogurt",
          "apple",
          "nanban"
        ]
      },
      {
        "id": "lawson-tuna-nanban",
        "title": "ツナマヨおにぎりとチキン南蛮",
        "desc": "ツナマヨのおにぎり、タルタルソース付きのチキン南蛮、千切りキャベツの組み合わせです。",
        "group": "鶏肉",
        "hero": "product",
        "items": [
          "tuna",
          "nanban",
          "cabbage"
        ],
        "prep": "cold",
        "how": "おにぎり、冷たいまま食べるチキン南蛮、キャベツを開けてそのままいただきます。",
        "additions": [
          "apple",
          "yogurt",
          "aji"
        ]
      }
    ],
    "extraPool": [
      "cabbage",
      "aji",
      "nanban",
      "apple",
      "yogurt",
      "egg"
    ]
  },
  {
    "shop": "ok",
    "brandName": "オーケー",
    "brandLogo": {
      "url": "https://ok-corporation.jp/themes/base/images/logo.svg",
      "local": "ok-logo.svg"
    },
    "products": {
      "chirashi": {
        "name": "399ちらし 海鮮バラ",
        "aisle": "寿司売り場・1パック",
        "kind": "主食＋主菜",
        "source": "https://ok-corporation.jp/media-download/1774/1f4e55c073f8bded/PDF/",
        "image": "https://ok-corporation.jp/archives/001/202611/a0aea8d73d9f2f82.jpg",
        "local": "ok-chirashi.webp",
        "evidenceLabel": "オーケー関東版 11/30〜12/6号"
      },
      "jambalaya": {
        "name": "チキンジャンバラヤ",
        "aisle": "惣菜・弁当売り場・1パック",
        "kind": "主食＋主菜",
        "source": "https://ok-corporation.jp/media-download/1774/1f4e55c073f8bded/PDF/",
        "image": "https://ok-corporation.jp/archives/001/202611/a0aea8d73d9f2f82.jpg",
        "local": "ok-jambalaya.webp",
        "evidenceLabel": "オーケー関東版 11/30〜12/6号"
      },
      "katsu": {
        "name": "ロースかつ重（カナダ産三元豚使用）",
        "aisle": "惣菜・弁当売り場・1パック",
        "kind": "主食＋主菜",
        "source": "https://ok-corporation.jp/feature/showcase/loin-katu-jyu.html",
        "image": "https://ok-corporation.jp/archives/001/202308/48fd5386bfc23f331b6ceede0be931cb54d6f815b587f50633e33cdc11fda265.jpg",
        "local": "ok-katsu.webp",
        "evidenceLabel": "オーケー公式商品情報"
      },
      "salad": {
        "name": "8品目の彩り豊かなキャベツとレタスのサラダ",
        "aisle": "青果・袋サラダ売り場・1袋",
        "kind": "副菜",
        "source": "https://ok-corporation.jp/entry-2617.html",
        "image": "https://www.asahibsn.co.jp/cms/wp-content/uploads/2024/10/kyabetu-retasu8_01.jpg",
        "local": "ok-salad.webp",
        "evidenceLabel": "オーケー公式の使用商品",
        "brandName": "旭物産",
        "brandLogo": {
          "url": "https://www.asahibsn.co.jp/cms/wp-content/uploads/2024/02/cropped-favicon_logo-192x192.png",
          "local": "ok-asahi.png"
        },
        "manufacturerSource": "https://www.asahibsn.co.jp/product/bag/"
      },
      "futomaki": {
        "name": "具沢山海鮮太巻（ハーフ）",
        "aisle": "寿司売り場・1パック",
        "kind": "主食＋主菜",
        "source": "https://ok-corporation.jp/media-download/1774/1f4e55c073f8bded/PDF/",
        "image": "https://ok-corporation.jp/archives/001/202611/a0aea8d73d9f2f82.jpg",
        "local": "ok-futomaki.webp",
        "evidenceLabel": "オーケー関東版 11/30〜12/6号"
      },
      "eggpack": {
        "name": "ランチパック たまご",
        "aisle": "パン売り場・1袋（2個入）",
        "kind": "主食＋主菜",
        "source": "https://ok-corporation.jp/media-download/1591/1ae29786a5339727/PDF/",
        "image": "https://www.lunch-pack.jp/assets/images/item/large_1.jpg",
        "local": "ok-eggpack.webp",
        "evidenceLabel": "オーケー公式商品情報紙 3/2号",
        "brandName": "ランチパック",
        "brandLogo": {
          "url": "https://www.lunch-pack.jp/assets/images/common/logo_lunch-pack.svg",
          "local": "ok-lunchpack.svg"
        },
        "manufacturerSource": "https://www.lunch-pack.jp/lineup-gallery/detail.php?product_id=1",
        "storeListing": "https://www.ubereats.com/es-en/store/%E3%82%AA%E3%83%BC%E3%82%B1%E3%83%BC-%E9%8A%80%E5%BA%A7%E5%BA%97/SmJYvEl8Xo-ceEUXmGBWEA?diningMode=DELIVERY"
      },
      "prune": {
        "name": "プルーンFe 1日分の鉄分 のむヨーグルト",
        "aisle": "乳製品売り場・1本（190g）",
        "kind": "乳製品",
        "source": "https://ok-corporation.jp/media-download/1774/1f4e55c073f8bded/PDF/",
        "image": "https://www.meg-snow.com/products/img-p/3398_main.png?658",
        "local": "ok-prune.webp",
        "evidenceLabel": "オーケー関東版 11/30〜12/6号",
        "brandName": "雪印メグミルク",
        "brandLogo": {
          "url": "https://www.meg-snow.com/assets/images/common/logo_slogan.svg",
          "local": "ok-snow.svg"
        },
        "manufacturerSource": "https://www.meg-snow.com/products/detail.php?p=prune_fe"
      },
      "ham": {
        "name": "御殿場高原ももハム切り落とし",
        "aisle": "ハム売り場・1袋（120g）のうち数枚",
        "kind": "主菜",
        "source": "https://ok-corporation.jp/media-download/1774/1f4e55c073f8bded/PDF/",
        "image": "https://www.yonekyu.co.jp/Portals/0/images/product/40351_%E5%BE%A1%E6%AE%BF%E5%A0%B4%E9%AB%98%E5%8E%9F%E3%82%82%E3%82%82%E3%83%8F%E3%83%A0120g.jpg",
        "local": "ok-ham.webp",
        "evidenceLabel": "オーケー関東版 11/30〜12/6号",
        "brandName": "米久",
        "brandLogo": {
          "url": "https://www.yonekyu.co.jp/Portals/0/logo_yonekyu.png",
          "local": "ok-yonekyu.png"
        },
        "manufacturerSource": "https://www.yonekyu.co.jp/product/detail.html?pdid=21"
      },
      "daikon": {
        "name": "あとひきだいこん",
        "aisle": "漬物売り場・1袋（180g）のうち小皿1杯",
        "kind": "副菜",
        "source": "https://ok-corporation.jp/media-download/1774/1f4e55c073f8bded/PDF/",
        "image": "https://www.akimoto.co.jp/images/product/asazuke/826.png",
        "local": "ok-daikon.webp",
        "evidenceLabel": "オーケー関東版 11/30〜12/6号",
        "brandName": "秋本食品",
        "brandLogo": {
          "url": "https://www.akimoto.co.jp/favicon.ico",
          "local": "ok-akimoto.webp"
        },
        "manufacturerSource": "https://www.akimoto.co.jp/product/atohikidaikon/"
      },
      "wase": {
        "name": "早生みかん",
        "aisle": "青果売り場・1個",
        "kind": "果物",
        "source": "https://ok-corporation.jp/media-download/1774/1f4e55c073f8bded/PDF/",
        "image": "https://ok-corporation.jp/archives/001/202611/a0aea8d73d9f2f82.jpg",
        "local": "ok-wase.webp",
        "evidenceLabel": "オーケー関東版 11/30〜12/6号",
        "brandName": "オーケー",
        "brandLogo": {
          "url": "https://ok-corporation.jp/themes/base/images/logo.svg",
          "local": "ok-logo.svg"
        }
      },
      "cheese": {
        "name": "雪印北海道100 さけるチーズ プレーン",
        "aisle": "チーズ売り場・2本入りのうち1本（25g）",
        "kind": "乳製品",
        "source": "https://ok-corporation.jp/media-download/1766/e8492fdc8b76117e/PDF/",
        "image": "https://www.meg-snow.com/products/img-p/1242_ln1.png?636",
        "local": "ok-sakeru.webp",
        "evidenceLabel": "オーケー公式商品情報紙 11/23号",
        "brandName": "雪印メグミルク",
        "brandLogo": {
          "url": "https://www.meg-snow.com/assets/images/common/logo_slogan.svg",
          "local": "ok-snow.svg"
        },
        "manufacturerSource": "https://www.meg-snow.com/products/detail.php?p=sakerucheese"
      }
    },
    "meals": [
      {
        "id": "ok-chirashi",
        "title": "海鮮ばらちらしと袋サラダ",
        "desc": "まぐろ・いか・サーモン入りのちらし寿司に、キャベツとレタスのサラダを添えます。",
        "group": "魚",
        "hero": "product",
        "items": [
          "chirashi",
          "salad"
        ],
        "prep": "cold",
        "how": "寿司のふたとサラダの袋を開けるだけ。サラダは洗わずそのまま食べられます。",
        "additions": [
          "wase",
          "daikon",
          "prune",
          "ham"
        ]
      },
      {
        "id": "ok-jambalaya",
        "title": "チキンジャンバラヤとサラダ",
        "desc": "スパイスのきいたごはんと若鶏ステーキに、歯ざわりのよい袋サラダを合わせます。",
        "group": "鶏肉",
        "hero": "product",
        "items": [
          "jambalaya",
          "salad"
        ],
        "prep": "heat",
        "how": "弁当はパッケージの表示に従って温めます。サラダは袋を開けてそのまま添えます。",
        "additions": [
          "prune",
          "wase",
          "ham",
          "daikon"
        ]
      },
      {
        "id": "ok-katsu",
        "title": "ロースかつ重と袋サラダ",
        "desc": "店内調理のロースかつを玉子でとじたお重に、8品目のサラダを合わせます。",
        "group": "豚肉",
        "hero": "product",
        "items": [
          "katsu",
          "salad"
        ],
        "prep": "heat",
        "how": "弁当を温める際はパッケージの表示に従ってください。サラダは冷たいまま食べられます。",
        "additions": [
          "wase",
          "daikon",
          "prune",
          "ham"
        ]
      },
      {
        "id": "ok-futomaki",
        "title": "海鮮太巻とキャベツのサラダ",
        "desc": "サーモン、いか、えびなどを巻いた太巻に、キャベツとレタスのサラダを添えます。",
        "group": "魚",
        "hero": "product",
        "items": [
          "futomaki",
          "salad"
        ],
        "prep": "cold",
        "how": "太巻は食べやすい大きさに切ってあります。サラダは洗わず、袋を開けて一緒にどうぞ。",
        "additions": [
          "daikon",
          "wase",
          "prune",
          "ham"
        ]
      },
      {
        "id": "ok-eggpack",
        "title": "たまごサンドとサラダ、早生みかん",
        "desc": "ふんわりしたたまごサンドに、キャベツとレタスのサラダ、皮を手でむける早生みかんを合わせます。",
        "group": "卵",
        "hero": "product",
        "items": [
          "eggpack",
          "salad",
          "wase"
        ],
        "prep": "cold",
        "how": "サンドと袋サラダを開けます。サラダは洗わず食べられます。みかんは皮をむいてどうぞ。",
        "additions": [
          "ham",
          "prune",
          "daikon"
        ]
      }
    ],
    "extraPool": [
      "salad",
      "ham",
      "daikon",
      "wase",
      "prune",
      "cheese"
    ]
  },
  {
    "shop": "mybasket",
    "brandName": "まいばすけっと",
    "brandLogo": {
      "url": "https://www.mybasket.co.jp/cnt_common/images/logo.png",
      "local": "mybasket-logo.png"
    },
    "products": {
      "salmon": {
        "name": "手巻おにぎり（焼鮭）",
        "aisle": "おにぎり売り場・1個",
        "kind": "主食",
        "source": "https://www.mybasket.co.jp/news/detail/20260924180645.html",
        "image": "https://www.mybasket.co.jp/news/news_file/file/%E3%81%8A%E3%81%AB%E3%81%8E%E3%82%8A%E5%80%A4%E4%B8%8B%E3%81%92%E5%A3%B2%E5%A0%B4%E7%94%BB%E5%83%8F%EF%BC%8BPOP%E7%94%BB%E5%83%8F.png",
        "local": "mybasket-salmon.webp",
        "evidenceLabel": "まいばすけっと公式・首都圏",
        "brandName": "まいばすけっと",
        "brandLogo": {
          "url": "https://www.mybasket.co.jp/cnt_common/images/logo.png",
          "local": "mybasket-logo.png"
        }
      },
      "tuna": {
        "name": "手巻おにぎり（ツナマヨネーズ）",
        "aisle": "おにぎり売り場・1個",
        "kind": "主食",
        "source": "https://www.mybasket.co.jp/news/detail/20260924180645.html",
        "image": "https://www.mybasket.co.jp/news/news_file/file/%E3%81%8A%E3%81%AB%E3%81%8E%E3%82%8A%E5%80%A4%E4%B8%8B%E3%81%92%E5%A3%B2%E5%A0%B4%E7%94%BB%E5%83%8F%EF%BC%8BPOP%E7%94%BB%E5%83%8F.png",
        "local": "mybasket-tuna.webp",
        "evidenceLabel": "まいばすけっと公式・首都圏",
        "brandName": "まいばすけっと",
        "brandLogo": {
          "url": "https://www.mybasket.co.jp/cnt_common/images/logo.png",
          "local": "mybasket-logo.png"
        }
      },
      "plum": {
        "name": "手巻おにぎり（紀州南高梅）",
        "aisle": "おにぎり売り場・1個",
        "kind": "主食",
        "source": "https://www.mybasket.co.jp/news/detail/20260924180645.html",
        "image": "https://www.mybasket.co.jp/news/news_file/file/%E3%81%8A%E3%81%AB%E3%81%8E%E3%82%8A%E5%80%A4%E4%B8%8B%E3%81%92%E5%A3%B2%E5%A0%B4%E7%94%BB%E5%83%8F%EF%BC%8BPOP%E7%94%BB%E5%83%8F.png",
        "local": "mybasket-plum.webp",
        "evidenceLabel": "まいばすけっと公式・首都圏",
        "brandName": "まいばすけっと",
        "brandLogo": {
          "url": "https://www.mybasket.co.jp/cnt_common/images/logo.png",
          "local": "mybasket-logo.png"
        }
      },
      "leaf": {
        "name": "サラダクラブ リーフミックス",
        "aisle": "カット野菜売り場・1袋",
        "kind": "副菜",
        "source": "https://www.ubereats.com/jp/store/%E3%81%BE%E3%81%84%E3%81%AF%E3%81%99%E3%81%91%E3%81%A3%E3%81%A8%E6%BA%9D%E3%81%AE%E5%8F%A3%E5%8D%97%E5%BA%97/cpL7Q0ThUryRrmYcPOQtsw",
        "image": "https://tb-static.uber.com/prod/image-proc/processed_images/40217432eac430caf9bf4177e59ba098/e0b5f48f76ed66702f2c6f7df0cab2dd.jpeg",
        "local": "mybasket-leaf.webp",
        "evidenceLabel": "溝の口南店の掲載商品",
        "stockSource": "https://www.ubereats.com/jp/store/%E3%81%BE%E3%81%84%E3%81%AF%E3%81%99%E3%81%91%E3%81%A3%E3%81%A8%E6%BA%9D%E3%81%AE%E5%8F%A3%E5%8D%97%E5%BA%97/cpL7Q0ThUryRrmYcPOQtsw",
        "stockLabel": "まいばすけっと溝の口南店・Uber Eats掲載",
        "brandName": "サラダクラブ",
        "brandLogo": {
          "url": "https://www.saladclub.jp/img/logo.png",
          "local": "mybasket-leaf-logo.webp"
        }
      },
      "egg": {
        "name": "トップバリュ ベストプライス 切れてる厚焼き玉子",
        "aisle": "冷蔵惣菜売り場・4切入",
        "kind": "主菜",
        "source": "https://www.topvalu.net/items/detail/4549414660630/",
        "image": "https://storage.topvalu.net/assets/contents/images/product/289844/4549414660630_PC_L.jpg",
        "local": "mybasket-egg.webp",
        "evidenceLabel": "トップバリュ公式",
        "stockSource": "https://www.ubereats.com/jp/store/%E3%81%BE%E3%81%84%E3%81%AF%E3%81%99%E3%81%91%E3%81%A3%E3%81%A8%E6%BA%9D%E3%81%AE%E5%8F%A3%E5%8D%97%E5%BA%97/cpL7Q0ThUryRrmYcPOQtsw",
        "stockLabel": "まいばすけっと溝の口南店・Uber Eats掲載",
        "brandName": "トップバリュ ベストプライス",
        "brandLogo": {
          "url": "https://www.topvalu.net/img/common/brand/logo_topvalu-bestprice.gif",
          "local": "mybasket-egg-logo.webp"
        }
      },
      "tofu": {
        "name": "おかめ豆腐 絹美人",
        "aisle": "豆腐売り場・3個入から1個",
        "kind": "主菜",
        "source": "https://www.takanofoods.co.jp/products/detail/kinubijin.html",
        "image": "https://www.takanofoods.co.jp/assets_c/2024/04/8b667acc106baa3426df1d2c3c3e872578f604d2-thumb-640x640-1813.png",
        "local": "mybasket-tofu.webp",
        "evidenceLabel": "タカノフーズ公式",
        "stockSource": "https://www.ubereats.com/jp/store/%E3%81%BE%E3%81%84%E3%81%AF%E3%81%99%E3%81%91%E3%81%A3%E3%81%A8%E6%BA%9D%E3%81%AE%E5%8F%A3%E5%8D%97%E5%BA%97/cpL7Q0ThUryRrmYcPOQtsw",
        "stockLabel": "まいばすけっと溝の口南店・Uber Eats掲載",
        "brandName": "タカノフーズ",
        "brandLogo": {
          "url": "https://www.takanofoods.co.jp/assets/img/logo-1.png",
          "local": "mybasket-tofu-logo.webp"
        }
      },
      "hakuto": {
        "name": "凍ったままでおいしい 白桃",
        "aisle": "冷凍フルーツ売り場・100g",
        "kind": "果物",
        "source": "https://www.topvalu.net/items/detail/4549414685558/",
        "image": "https://storage.topvalu.net/assets/contents/images/product/290771/4549414685558_PC_L.jpg",
        "local": "mybasket-hakuto.webp",
        "evidenceLabel": "トップバリュ ベストプライス公式",
        "stockSource": "https://www.ubereats.com/jp/store/%E3%81%BE%E3%81%84%E3%81%AF%E3%81%99%E3%81%91%E3%81%A3%E3%81%A8%E6%BA%9D%E3%81%AE%E5%8F%A3%E5%8D%97%E5%BA%97/cpL7Q0ThUryRrmYcPOQtsw",
        "stockLabel": "まいばすけっと溝の口南店・Uber Eats掲載",
        "brandName": "トップバリュ ベストプライス",
        "brandLogo": {
          "url": "https://www.topvalu.net/img/common/brand/logo_topvalu-bestprice.gif",
          "local": "mybasket-egg-logo.webp"
        }
      },
      "jersey": {
        "name": "ジャージー牛乳プリン",
        "aisle": "冷蔵デザート売り場・115g",
        "kind": "デザート",
        "source": "https://www.ohayo-milk.co.jp/dessert/14050.html",
        "image": "https://www.ohayo-milk.co.jp/dessert/14050_01.png",
        "local": "mybasket-jersey.webp",
        "evidenceLabel": "オハヨー乳業公式",
        "stockSource": "https://www.ubereats.com/jp/store/%E3%81%BE%E3%81%84%E3%81%AF%E3%81%99%E3%81%91%E3%81%A3%E3%81%A8%E6%BA%9D%E3%81%AE%E5%8F%A3%E5%8D%97%E5%BA%97/cpL7Q0ThUryRrmYcPOQtsw",
        "stockLabel": "まいばすけっと溝の口南店・Uber Eats掲載",
        "brandName": "オハヨー乳業",
        "brandLogo": {
          "url": "https://www.ohayo-milk.co.jp/assets/img/common/logo.svg",
          "local": "mybasket-ohayo-logo.svg"
        }
      },
      "tomato": {
        "name": "カゴメトマトジュース 食塩無添加 200ml",
        "aisle": "飲料売り場・200ml",
        "kind": "飲み物",
        "source": "https://www.kagome.co.jp/products/drink/A2404/",
        "image": "https://www.kagome.co.jp/library/products/drink/img/4170_b1.jpg",
        "local": "mybasket-tomato.webp",
        "evidenceLabel": "カゴメ公式",
        "stockSource": "https://www.ubereats.com/jp/store/%E3%81%BE%E3%81%84%E3%81%AF%E3%81%99%E3%81%91%E3%81%A3%E3%81%A8%E6%BA%9D%E3%81%AE%E5%8F%A3%E5%8D%97%E5%BA%97/cpL7Q0ThUryRrmYcPOQtsw",
        "stockLabel": "まいばすけっと溝の口南店・Uber Eats掲載",
        "brandName": "カゴメ",
        "brandLogo": {
          "url": "https://www.kagome.co.jp/library/common/img/header/header_logo_01.png",
          "local": "mybasket-kagome-logo.png"
        }
      }
    },
    "meals": [
      {
        "id": "mybasket-salmon-egg",
        "title": "焼鮭おにぎりと厚焼き玉子",
        "desc": "鮭のおにぎりに、甘めの玉子焼きと葉野菜を合わせます。",
        "group": "魚",
        "hero": "product",
        "items": [
          "salmon",
          "egg",
          "leaf"
        ],
        "prep": "cold",
        "how": "おにぎりのフィルムを外し、切れている厚焼き玉子とリーフミックスを添えます。",
        "additions": [
          "hakuto",
          "tofu",
          "tomato"
        ]
      },
      {
        "id": "mybasket-tuna-tofu",
        "title": "ツナマヨおにぎりと冷ややっこ",
        "desc": "ツナマヨのおにぎりに、絹豆腐の小鉢とリーフミックスを合わせます。",
        "group": "豆",
        "hero": "product",
        "items": [
          "tuna",
          "tofu",
          "leaf"
        ],
        "prep": "cold",
        "how": "おにぎりとサラダを開け、絹美人は3個入りのうち1個をそのまま冷ややっこにします。",
        "additions": [
          "jersey",
          "egg",
          "tomato"
        ]
      },
      {
        "id": "mybasket-plum-egg",
        "title": "南高梅おにぎりと厚焼き玉子",
        "desc": "酸味のある南高梅に、厚焼き玉子と葉野菜を合わせる一食。",
        "group": "卵",
        "hero": "product",
        "items": [
          "plum",
          "egg",
          "leaf"
        ],
        "prep": "cold",
        "how": "おにぎりのフィルムを外し、切れている厚焼き玉子とリーフミックスを開けて食べられます。",
        "additions": [
          "tomato",
          "tofu",
          "hakuto"
        ]
      }
    ],
    "extraPool": [
      "leaf",
      "tofu",
      "egg",
      "hakuto",
      "jersey",
      "tomato"
    ]
  }
];
