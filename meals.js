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
        "how": "銀鮭とパックごはんをそれぞれ表示通りにレンジで温めます。胡麻和えは開けてそのまま。"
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
        "how": "さばの味噌煮とパックごはんをそれぞれ表示通りにレンジで温めます。胡麻和えはそのまま食べられます。"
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
        "how": "そぼろご飯はパッケージの表示に従って温め、胡麻和えを添えます。"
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
        "how": "2品とも開けたらそのまま食べられます。"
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
        "how": "サラダに付属のポン酢をかけ、おにぎりは開けてそのまま食べられます。"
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
        "how": "サラダに付属のドレッシングをかけます。おにぎりも温めずに食べられます。"
      }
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
        "how": "サラダに付属のポン酢ドレッシングをかけ、おむすびを添えます。"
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
        "how": "サラダに付属のすりおろし野菜ドレッシングをかけ、紅しゃけのおむすびと一緒にどうぞ。"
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
        "how": "おむすびセットは開けてそのまま。サラダに付属のきざみ海苔とうま塩ドレッシングを合わせます。"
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
        "how": "銀鮭だけをパッケージの表示通りにレンジで温めます。おむすびとサラダはそのまま食べられます。"
      }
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
        "how": "ごはんとおかずをそれぞれの包装表示に従って電子レンジで温めます。千切りキャベツは洗わずそのまま食べられます。"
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
        "how": "ごはんとおかずをそれぞれの包装表示に従って電子レンジで温めます。千切りキャベツは洗わずそのまま食べられます。"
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
        "how": "ごはんとおかずをそれぞれの包装表示に従って電子レンジで温めます。千切りキャベツは洗わずそのまま食べられます。"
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
        "how": "ごはんを包装表示に従ってレンジで温めます。あじフライと洗わず食べられるキャベツを添えます。"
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
        "how": "チキン南蛮は冷たいままで。塩にぎりと、袋から出して食べられる千切りキャベツを一緒にどうぞ。"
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
        "how": "あじフライは店頭で調理済みです。おにぎりとキャベツを開ければそのまま食べられます。"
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
        "how": "おにぎり、冷たいまま食べるチキン南蛮、キャベツを開けてそのままいただきます。"
      }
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
        "how": "寿司のふたとサラダの袋を開けるだけ。サラダは洗わずそのまま食べられます。"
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
        "how": "弁当はパッケージの表示に従って温めます。サラダは袋を開けてそのまま添えます。"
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
        "how": "弁当を温める際はパッケージの表示に従ってください。サラダは冷たいまま食べられます。"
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
        "how": "太巻は食べやすい大きさに切ってあります。サラダは洗わず、袋を開けて一緒にどうぞ。"
      }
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
        "how": "おにぎりのフィルムを外し、切れている厚焼き玉子とリーフミックスを添えます。"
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
        "how": "おにぎりとサラダを開け、絹美人は3個入りのうち1個をそのまま冷ややっこにします。"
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
        "how": "おにぎりのフィルムを外し、切れている厚焼き玉子とリーフミックスを開けて食べられます。"
      }
    ]
  }
];
