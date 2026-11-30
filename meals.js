"use strict";
const SHOPS = {any:"おまかせ",seven:"セブン",family:"ファミマ",lawson:"ローソン",ok:"オーケー"};
const OK_FLYER = "https://ok-corporation.jp/flyer/";
const rice = ["パックごはん","米飯・加工食品売り場","主食"];
const cabbage = ["千切りキャベツ","カット野菜売り場・小袋1つ","副菜"];
const greens = ["青菜のおひたし・胡麻和え","冷蔵惣菜売り場・小鉢1つ","副菜"];
const broccoli = ["ブロッコリー","冷凍野菜売り場・小皿1杯分","副菜"];
const salad = ["グリーンサラダ","サラダ売り場・小パック1つ","副菜"];
const deli = (name, aisle="冷蔵惣菜売り場・1食分") => [name,aisle,"主菜"];
const bento = name => [name,"お弁当売り場・1個","主食＋主菜"];
const warm = "温めが必要な商品はパッケージの表示に従い、野菜を小皿に添えます。";
const goods = (url,items,how=warm,source="主菜の公式商品情報") => ({url,items,how,source});
const MEALS = [
 {id:"salmon", title:"焼き鮭と青菜の定食", group:"魚", desc:"香ばしい鮭に、青菜の小鉢。ほかほかのごはんがよく合う組み合わせです。",stores:{
  seven:goods("https://www.sej.co.jp/products/a/item/104363/",[deli("7プレミアム 銀鮭の塩焼"),greens,rice]),
  family:goods("https://www.family.co.jp/goods/sidedishes/1150063.html",[deli("ふっくらと焼き上げた銀鮭の塩焼き"),greens,rice]),
  lawson:goods("https://www.lawson.co.jp/recommend/original/detail/1443791_1996.html",[deli("銀鮭の塩焼"),greens,rice]),
  ok:goods(OK_FLYER,[bento("鮭が主菜のお弁当"),greens],"鮭弁当に青菜の小鉢を合わせます。ごはんは弁当の分でそろいます。","オーケーの今週の商品情報")}},
 {id:"ginger-pork",title:"豚の生姜焼き定食",group:"豚肉",desc:"生姜のきいた甘辛い豚肉に、しゃきっとした千切りキャベツをたっぷり添えて。",stores:{
  lawson:goods("https://www.lawson.co.jp/recommend/original/detail/1461831_1996.html",[deli("豚の生姜焼"),cabbage,rice])}},
 {id:"tofu",title:"きのこと厚揚げの定食",group:"豆",desc:"香ばしい厚揚げに、しめじのうまみを重ねます。フライパンひとつで作る温かい一皿。",stores:{
  ok:goods(OK_FLYER,[deli("絹厚揚げ","豆腐売り場・1人分"),["ぶなしめじ","青果売り場・ひとつかみ","副菜"],broccoli,rice],"厚揚げとほぐしたしめじをフライパンで火が通るまで炒め、家にある醤油で味付け。温めたブロッコリーとごはんを添えます。","オーケーの今週の商品情報")}},
 {id:"chicken",title:"グリルチキンと青菜のごはん",group:"鶏肉",desc:"香ばしく焼いた鶏肉をひと口ずつ。青菜のやさしい味を箸休めに。",stores:{
  seven:goods("https://www.sej.co.jp/products/a/item/044997/",[bento("鶏照り焼きとだしごはん（もち麦）"),greens]),
  family:goods("https://www.family.co.jp/goods/sidedishes/2234182.html",[deli("グリルチキン 炭火やきとり風味"),greens,rice])}},
 {id:"mackerel",title:"さばの味噌煮定食",group:"魚",desc:"こっくり甘い味噌だれをまとったさばに、ブロッコリーと白いごはんを合わせます。",stores:{
  seven:goods("https://www.sej.co.jp/products/a/item/103347/",[deli("7プレミアム さばの味噌煮"),broccoli,rice]),
  lawson:goods("https://www.lawson.co.jp/sp/recommend/original/detail/1528381_2168.html",[deli("さばの味噌煮"),broccoli,rice])}},
 {id:"soboro",title:"鶏そぼろの二色ごはん",group:"鶏肉",desc:"だしのきいた鶏そぼろと、ほんのり甘い玉子そぼろ。野菜の小鉢も一緒に。",stores:{
  seven:goods("https://www.sej.co.jp/products/a/item/042675",[bento("鶏そぼろご飯"),greens],"そぼろご飯を表示通りに温めて、青菜の小鉢を添えます。")}},
 {id:"shabu",title:"豚しゃぶサラダとごはん",group:"豚肉",desc:"やわらかい豚しゃぶと、歯ざわりのよい葉野菜。さっぱり食べたい日にぴったりです。",stores:{
  family:goods("https://www.family.co.jp/goods/salad/1210767.html",[["豚しゃぶのサラダ","サラダ売り場・1パック","主菜＋副菜"],rice],"豚肉と野菜に付属のドレッシングを好みの量だけかけ、ごはんを添えます。")}},
 {id:"aji",title:"あじフライとキャベツの定食",group:"魚",desc:"さっくりした衣に、ふっくらしたあじ。キャベツをひと口はさむと、最後まで軽やか。",stores:{
  lawson:goods("https://www.lawson.co.jp/recommend/original/detail/1390625_1996.html",[deli("ふっくらあじフライ","店内調理・揚げ物売り場で1食分"),cabbage,rice]),
  ok:goods(OK_FLYER,[deli("あじフライ","惣菜・揚げ物売り場で1食分"),cabbage,rice],warm,"オーケーの今週の商品情報")}},
 {id:"curry",title:"ひよこ豆のカレーライス",group:"豆",desc:"ほくほくした豆とスパイスの香り。さっぱりしたサラダを添えると食感も楽しめます。",stores:{
  family:goods("https://www.family.co.jp/goods/processed_foods/3911716.html",[deli("2種のひよこ豆とトマトの旨味チャナマサラカレー","レトルト食品売り場・1袋"),salad,rice]),
  ok:goods(OK_FLYER,[deli("野菜カレー（レトルト）","加工食品売り場・1袋"),deli("蒸しひよこ豆","豆・サラダ素材売り場・小袋"),salad,rice],"カレーと蒸し豆を表示に従って温め、ごはんにかけます。グリーンサラダを添えて完成です。","オーケーの今週の商品情報")}}
];
