// ===== クイズ設定 =====

const QUESTIONS_PER_SESSION = 20;

// ===== 学習記録 =====

const RECORD_KEY = "barTrainingRecords";

function getLearningRecords() {
  const savedRecords = localStorage.getItem(RECORD_KEY);

  return savedRecords ? JSON.parse(savedRecords) : {
    sessions: 0,
    totalAnswers: 0,
    totalCorrect: 0,
    cocktailMistakes: {}
  };
}
function saveLearningRecord() {
  const records = getLearningRecords();

  records.sessions += 1;
  records.totalAnswers += sessionQuestions.length;
  records.totalCorrect += correctCount;

  localStorage.setItem(RECORD_KEY, JSON.stringify(records));
}
// ===== カクテルデータ =====

const cocktails = [
  {
    name: "ギムレット",
    base: "ジン",
    recipe: "ジン45ml<br>ライムジュース15ml",
    word: "長いお別れ",
    image: "gimlet.webp",
    tip: "ギムレットは、レイモンド・チャンドラーの小説『長いお別れ』に登場することでも有名です。<br>作中には「ギムレットにはまだ早すぎるね」という印象的な台詞が登場します。主人公フィリップ・マーロウと友人テリー・レノックスの友情、そして別れを象徴するような一言として、多くの読者に知られています。<br>カクテルの味わいだけでなく、その背景にある物語も知っておくと、ギムレットがまた違った一杯に感じられるかもしれません。"
  },
  {
    name: "マティーニ",
    base: "ジン",
    recipe: "ジン45ml<br>ドライベルモット15ml",
    word: "棘のある美しさ",
    image: "martini.jpg",
    tip:"マティーニは、ジンとドライベルモットを組み合わせた、世界的に知られるクラシックカクテルです。<br>実はその正確な誕生の経緯は現在も明らかになっていません。19世紀後半には原型となるカクテルが記録されており、時代とともに現在のドライなスタイルへと発展しました。<br>ドライベルモットは、ワインをベースにハーブやスパイスなどで風味付けしたお酒です。ジンの香りに複雑さを加え、シンプルな材料の中に奥深い味わいを生み出します。"
  },
  {
    name: "モスコミュール",
    base: "ウォッカ",
    recipe: "ウォッカ45ml<br>ライムジュース15ml<br>ライムシャット1個<br>ジンジャーエール適量",
    word: "その日のうちに仲直りする",
    image: "moscow_mule.jpg",
    tip:"モスコミュールは、ウォッカをベースにジンジャーエールとライムを合わせたカクテルです。<br>銅マグで飲むのが定番とされています。<br>銅は熱を伝えやすいので、冷やした状態を保ちやすく、ジンジャーの爽快感がより立ちます。<br>レシピとして銅マグは「必須」ではありませんが、モスコミュールの型として定着しています。"
  },
  {
    name: "ネグローニ",
    base: "ジン",
    recipe: "ジン20ml<br>カンパリ20ml<br>スイートベルモット20ml",
    word: "初恋",
    image: "ネグローニ.jpg",
    tip:"ネグローニは、ジン、カンパリ、スイートベルモットを1：1：1で合わせるイタリアの代表的なカクテルです。<br>ジンの華やかな香り、カンパリの独特な苦味、ベルモットの甘みが絶妙なバランスを生み出します。<br>仕上げに添えるオレンジの香りも魅力のひとつ。食前酒として親しまれ、シンプルながら奥深い一杯です。"
  },
  {
    name: "アメリカーノ",
    base: "カンパリ",
    recipe: "カンパリ30ml<br>スイートベルモット30ml<br>ソーダ適量",
    word: "届かぬ思い",
    image: "アメリカーノ.jpg",
    tip:"アメリカーノは、カンパリのほろ苦さとスイートベルモットの甘みに、ソーダの爽快感を加えたイタリアの食前酒です。<br>「ネグローニ」の原型としても有名で、アメリカーノのソーダをジンに置き換えたことが、ネグローニ誕生のきっかけと伝えられています。<br>歴史を知ると、二つのカクテルを飲み比べる楽しみも広がります。"
  },
  {
    name: "ホワイトレディ",
    base: "ジン",
    recipe: "ジン30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
    word: "純心",
    image: "ホワイトレディ.jpg",
    tip:"1919年に考案されたホワイトレディはミントリキュールを使用していましたが、後にジンを使用するレシピへと変化しました。<br>材料のホワイトキュラソーとレモンジュースの組み合わせは、ベースのお酒を変えれば別のカクテルに変化する代表的なレシピになります。"
  },
  {
    name: "XYZ",
    base: "ラム",
    recipe: "ラム30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
    word: "もう後がない",
    image: "XYG.jpg",
    tip:"XYZは、ホワイトラムをベースにホワイトキュラソーとレモンジュースを合わせたカクテルです。<br>名前はアルファベットの最後の3文字にちなみ、「これ以上のものはない究極の一杯」や「最後の一杯」という意味が込められているといわれています。<br>正確な由来には諸説ありますが、その意味深な名前から、バーでの締めの一杯にもふさわしいカクテルです。"
  },
  {
    name: "バラライカ",
    base: "ウォッカ",
    recipe: "ウォッカ30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
    word: "恋は焦らず",
    image: "バラライカ.webp",
    tip:"バラライカは、ウォッカをベースにホワイトキュラソーとレモンジュースを合わせたショートカクテルです。<br>名前はロシアの伝統的な民族楽器「バラライカ」が三角形の胴体が特徴であり、逆さにするとカクテルグラスに似ている事に由来していると伝えられています。"
  },
  {
    name: "ダイキリ",
    base: "ラム",
    recipe: "ラム45ml<br>ライムジュース15ml<br>シロップ1tsp",
    word: "希望",
    image: "ダイキリ.jpg",
    tip:"ダイキリは、ホワイトラム、ライムジュース、砂糖というシンプルな材料で作られるキューバ生まれのカクテルです。<br>名前はキューバの鉱山町「ダイキリ」に由来し、後に文豪アーネスト・ヘミングウェイにも愛されたことで知られる、歴史ある一杯です。"
  },
  {
    name: "サイドカー",
    base: "ブランデー",
    recipe: "ブランデー30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
    word: "いつも二人で",
    image: "サイドカー.webp",
    tip:"サイドカーは、ブランデーの芳醇な香りにホワイトキュラソーの甘みとレモンの酸味を合わせた、クラシックなショートカクテルです。<br>第一次世界大戦の終わり頃、パリやロンドンで誕生したとされるカクテルです。<br>名前はオートバイの横に取り付ける「サイドカー」に由来し、軍人がサイドカーに乗ってバーへ通っていたという逸話が残されています。"
  },
  {
    name: "ソルティ・ドッグ",
    base: "ウォッカ",
    recipe: "ウォッカ45ml<br>グレープフルーツジュース適量<br>スノースタイル",
    word: "寡黙",
    image: "ソルティ・ドッグ.jpg",
    tip:"ソルティドッグは、ウォッカとグレープフルーツジュースを合わせた爽やかなカクテルです。<br>最大の特徴は、グラスの縁に塩をまぶす「スノースタイル」。<br>塩にはグレープフルーツの苦味を和らげ、甘みを引き立てる効果があります。<br>現在はウォッカベースが一般的ですが、かつてはジンを使ったレシピが主流でした。"
  },
  {
    name: "カミカゼ",
    base: "ウォッカ",
    recipe: "ウォッカ30ml<br>ホワイトキュラソー15ml<br>ライムジュース15ml",
    word: "あなたを救う",
    image: "カミカゼ.jpg",
    tip:"カミカゼは、ウォッカの力強さにホワイトキュラソーの甘みとライムの酸味を合わせたカクテルです。<br>もともとはショットスタイルで親しまれ、後にカクテルグラスでも提供されるようになりました。<br>日本語の「神風」を名前に持ちますが、誕生地には諸説あり、アメリカのディスコ文化の中で人気を集めたとされています。"
  },
　{
    name: "シーブリーズ",
    base: "ウォッカ",
    recipe: "ウォッカ30ml<br>クランベリージュース45ml<br>グレープフルーツジュース45ml",
    word: "海のそよ風",
    image: "シーブリーズ.jpg",
    tip:"シーブリーズは、ウォッカにクランベリーとグレープフルーツのジュースを合わせたカクテルです。<br>名前には「海風」という意味があり、その名の通り爽快な味わいが特徴です。<br>その歴史は1920年代のアメリカにさかのぼり、当初はジンやグレナデンシロップを使用していましたが、クランベリージュースの普及活動によって現在の形が定着しました。"
  },
  {
    name: "ベイブリーズ",
    base: "ウォッカ",
    recipe: "ウォッカ30ml<br>クランベリージュース45ml<br>パイナップルジュース45ml",
    word: "爽やかな恋",
    image: "ベイブリーズ.jpg",
    tip:"ベイブリーズは、ウォッカにクランベリージュースとパイナップルジュースを合わせたカクテルです。<br>英語で「湾を吹き抜けるそよ風」を意味する、爽やかな名前のカクテルです。<br>1980年代にはアメリカのバーで親しまれ、「ハワイアン・シーブリーズ」とも呼ばれています。<br>南国を思わせる甘酸っぱい味わいが魅力です。"
  },
  {
    name: "ブルームーン",
    base: "ジン",
    recipe: "ジン30ml<br>パルフェタムール15ml<br>レモンジュース15ml",
    word: "完全なる愛、叶わぬ恋",
    image: "ブルームーン.jpg",
    tip:"ブルームーンは、ジンにスミレのリキュールとレモンジュースを合わせた、幻想的な青紫色のカクテルです。<br>1910年代にはすでに存在し、ニューヨークのレストランで提供されていた記録が残っています。<br>当初から青紫色の美しい見た目が特徴で、レシピは時代とともに変化しました。<br>美しい色合いと上品な香りを楽しめる一杯です。"
  },
  {
    name: "スカイダイビング",
    base: "ラム",
    recipe: "ホワイトラム30ml<br>ブルーキュラソー20ml<br>ライムジュース10ml",
    word: "尊敬、崇高",
    image: "スカイダイビング.jpg",
    tip:"スカイダイビングは、ホワイトラム、ブルーキュラソー、ライムジュースを合わせた日本生まれのカクテルです。<br>1967年に日本で誕生したカクテルで、大阪のバーテンダー、渡辺義之氏が考案し、全日本バーテンダー協会のカクテルコンペティションで優勝した作品として知られています。<br>名前は当時注目を集めていたスカイダイビングに由来し、ブルーキュラソーが生み出す鮮やかな青色は、澄み渡る大空をイメージしています。"
  },
{
    name: "ゴッドファーザー",
    base: "ウイスキー",
    recipe: "スコッチウイスキー45ml<br>アマレット15ml",
    word: "偉大",
    image: "ゴッドファーザー.webp",
    tip:"ゴッドファーザーは、スコッチウイスキーとアマレットという二つのお酒だけで作られるカクテルです。<br>1970年代に広まったカクテルで、1972年公開の名作映画『ゴッドファーザー』にちなんで名付けられたといわれています。<br>主演のマーロン・ブランドが愛飲していたという逸話もありますが、正確な誕生の経緯は不明です。<br>ベースをウォッカに替えると「ゴッドマザー」という別のカクテルになります。<br>シンプルながら奥深い、食後にもぴったりの一杯です。"
  },
{
    name: "ボストンクーラー",
    base: "ラム",
    recipe: "ホワイトラム45ml<br>レモンジュース15ml<br>ジンジャーエール適量",
    word: "そよ風に吹かれて",
    image: "ボストンクーラー.jpg",
    tip:"ボストンクーラーは、ラム、レモンジュース、砂糖、ジンジャーエールを組み合わせた爽快なロングカクテルです。<br>「クーラー」とは、蒸留酒に柑橘類と炭酸飲料を合わせるスタイルのこと。<br>そのルーツには諸説あり、19世紀にボストン近郊で親しまれた「メドフォード・ラム・サワー」から発展したという説があります。<br>ラムの柔らかな風味にレモンの酸味とジンジャーエールの爽快感が重なる、歴史を感じさせる一杯です。"
  },
{
    name: "ロングアイランドアイスティー",
    base: "？",
    recipe: "ジン15ml<br>ウォッカ15ml<br>ホワイトラム15ml<br>テキーラ15ml<br>ホワイトキュラソー15ml<br>レモンジュース30ml<br>シロップ20ml<br>コーラ適量<br>クラッシュアイス",
    word: "希望",
    image: "ロングアイランドアイスティー.jpg",
    tip:"ロングアイランドアイスティーは、ウォッカ、ジン、ラム、テキーラ、ホワイトキュラソーという5種類のお酒を組み合わせたカクテルです。<br>紅茶を使わず、コーラの色と柑橘の風味によってアイスティーのような印象に仕上げています。<br>1970年代にニューヨーク州ロングアイランドで考案されたとされるカクテルです。<br>爽やかな飲み口ながらアルコール度数は比較的高く、見た目と実際の強さのギャップも特徴の一つです。"
  },
{
    name: "コスモポリタン",
    base: "ウォッカ",
    recipe: "ウォッカ30ml<br>ホワイトキュラソー10ml<br>クランベリージュース10ml<br>ライムジュース10ml",
    word: "華麗",
    image: "コスモポリタン.jpg",
    tip:"コスモポリタンは、ウォッカ、ホワイトキュラソー、クランベリージュース、ライムジュースを合わせたカクテルです。<br>美しいピンク色と爽やかな甘酸っぱさが魅力。<br>実は「カミカゼ」にクランベリージュースを加えたアレンジが原型の一つとされています。<br>1990年代には人気ドラマ『セックス・アンド・ザ・シティ』に登場したことで世界的な人気を獲得し、都会的で洗練された一杯として親しまれています。"
  },
{
    name: "ジャックローズ",
    base: "ブランデー",
    recipe: "カルバドス30ml<br>グレナデンシロップ15ml<br>レモンジュース15ml<br>",
    word: "冒険者、禁じられた愛",
    image: "ジャックローズ.jpg",
    tip:"ジャックローズは、アップルブランデーにレモンジュースとグレナデンシロップを合わせたカクテルです。<br>名前の由来には諸説あり、アップルジャックの「ジャック」と、バラ色を意味する「ローズ」を組み合わせたという説があります。<br>美しいバラ色とリンゴの芳醇な香り、爽やかな酸味が特徴です。"
  },
{
    name: "グラスホッパー",
    base: "リキュール",
    recipe: "グリーン・ミントリキュール20ml<br>カカオホワイト20ml<br>生クリーム20ml<br>",
    word: "喜び",
    image: "グラスホッパー.jpg",
    tip:"グラスホッパーは、グリーンミントリキュール、ホワイトカカオリキュール、生クリームを合わせたカクテルです。<br>英語で「バッタ」を意味する名前を持つカクテルです。<br>1950年代にはアメリカで人気を集め、食後のデザートカクテルとして親しまれました。<br>アイスクリームを使ったフローズンスタイルもあり、まるでミントチョコのような味わいが楽しめます。"
  },
{
  　name: "ジントニック",
  　base: "ジン",
 　 recipe: "ジン30ml<br>ライムジュース10ml<br>トニックウォーター適量<br>ライムシャット1個",
 　 word: "強い意志",
　　image: "ジントニック.webp",
    tip:"ジントニックは、ジンとトニックウォーターを組み合わせたシンプルなカクテルです。<br>19世紀のイギリス植民地時代のインドで広まったとされるカクテルで、当時、マラリア対策に利用されていたキニーネ入りのトニックウォーターは苦味が強く、飲みやすくするためジンを加えたことが始まりと伝えられています。"
  },
 {
    name: "ジンリッキー",
    base: "ジン",
    recipe: "ジン30ml<br>ライムジュース10ml<br>ソーダ適量<br>ライムシャット1個",
    word: "素直な心",
    image: "ジンリッキー.jpg",
    tip:"ジンリッキーは、ジン、ライム、炭酸水を組み合わせた爽快なロングカクテルです。<br>19世紀後半のアメリカ・ワシントンD.C.で生まれたカクテルです。<br>名前は当時の政治活動家ジョー・リッキーに由来するといわれています。<br>最大の特徴は、砂糖やシロップを加えないドライな味わい。<br>ジントニックとは異なり、トニックウォーターを使わないため、ジン本来の香りとライムの酸味をより直接的に楽しめます。"
  },
{
    name: "ジンフィズ",
    base: "ジン",
    recipe: "ジン30ml<br>レモンジュース10ml<br>ソーダ適量<br>レモンシャット1個",
    word: "あるがままに",
    image: "ジンフィズ.jpg",
    tip:"ジンフィズは、ジン、レモンジュース、砂糖、炭酸水を組み合わせた爽快なカクテルです。<br>19世紀後半のアメリカで広まった歴史あるカクテルです。<br>「フィズ」という名前は、炭酸が弾ける「シュワシュワ」という音に由来しています。<br>ジンにレモン、砂糖、炭酸水を合わせた爽快な味わいは、現在も親しまれています。"
    
  },
{
    name: "マルガリータ",
    base: "テキーラ",
    recipe: "テキーラ30ml<br>ホワイトキュラソー15ml<br>ライムジュース15ml<br>スノースタイル",
    word: "無言の愛",
    image: "マルガリータ.jpg",
    tip:"マルガリータは、テキーラにホワイトキュラソーとライムジュースを合わせたカクテルです。<br>「スノースタイル」が特徴で、塩味がライムの酸味やリキュールの甘みを引き立てます。<br>名前はスペイン語で「デイジー（ヒナギク）」を意味します。<br>誕生には諸説あり、女性の名前にちなんで名付けられたという逸話も残されています。"
  },
{
    name: "マンハッタン",
    base: "ウイスキー",
    recipe: "ライウイスキー45ml<br>スイートベルモット15ml<br>アンゴスチュラビターズ1dash<br>マラスキーノチェリー",
    word: "切ない恋心",
    image: "マンハッタン.jpg",
    tip:"マンハッタンは、ウイスキーの力強さとスイートベルモットの甘み、ビターズのほろ苦さが調和したクラシックカクテルです。<br>名前はニューヨークの「マンハッタン・クラブ」に由来するという説が有名ですが、正確な起源は明らかになっていません。<br>シンプルな構成ながら、奥深い味わいが魅力の「カクテルの女王」です。"
  },
{
    name: "マタドール",
    base: "テキーラ",
    recipe: "テキーラ30ml<br>パイナップルジュース45ml<br>ライムジュース15ml",
    word: "勇敢な戦士、負けないで",
    image: "マタドール.jpg",
    tip:"マタドールは、テキーラ、パイナップルジュース、ライムジュースを合わせたトロピカルなカクテルです。<br>スペイン語で「闘牛士」を意味する名前を持つカクテルです。<br>実はテキーラの原料であるブルーアガベの球茎は、パイナップルに似た形をしており、「ピニャ」と呼ばれています。<br>原料と果実の意外な共通点も面白いところ。パイナップルの甘みとライムの酸味が調和した爽快な一杯です。"
  },
{
    name: "ガルフストリーム",
    base: "ウォッカ",
    recipe: "ピーチリキュール30ml<br>ウォッカ20ml<br>ブルーキュラソー10ml<br>グレープフルーツジュース50ml<br>パイナップルジュース10ml",
    word: "リゾート気分",
    image: "ガルフストリーム.webp",
    tip:"ガルフストリームは、ウォッカにピーチリキュール、ブルーキュラソー、グレープフルーツとパイナップルのジュースを合わせたカクテルです。<br>美しい青緑色は、ブルーキュラソーと果汁の色が混ざることで生まれます。<br>誕生の詳しい経緯は不明ですが、日本発祥という説もあります。<br>ピーチの甘い香りと柑橘の爽やかな酸味が調和し、見た目も味わいも南国のリゾートを思わせる一杯です。"
  },
{
    name: "ダージリンクーラー",
    base: "リキュール",
    recipe: "紅茶リキュール30ml<br>フランボワーズリキュール20ml<br>レモンジュース10ml<br>ジンジャーエール適量",
    word: "ほっとしたくて",
    image: "ダージリンクーラー.jpg",
    tip:"ダージリンクーラーは、紅茶リキュールにフランボワーズリキュール、レモンジュース、ジンジャーエールを合わせたカクテルです。<br>ベリーの甘酸っぱさと紅茶の芳醇な香りが調和し、まるでフルーティーなアイスティーのような味わいが楽しめます。"
  },
{
    name: "バイオレット・フィズ",
    base: "リキュール",
    recipe: "パルフェタムール45ml<br>レモンジュース10ml<br>シロップ1tsp<br>ソーダ適量",
    word: "私を覚えていて",
    image: "バイオレット・フィズ.jpg",
    tip:"バイオレットフィズは、すみれの香りを持つリキュールにレモンジュースと炭酸水を合わせたカクテルです。<br>日本では昭和の時代に人気を集めたことでも知られています。<br>使用する紫色のリキュール「パルフェタムール」は、フランス語で「完全なる愛」を意味します。<br>美しいすみれ色と華やかな香りを楽しめる、ロマンチックな一杯です。"
  },
{
    name: "チャイナブルー",
    base: "リキュール",
    recipe: "ライチリキュール30ml<br>ブルーキュラソー10ml<br>グレープフルーツジュース45ml<br>トニックウォーター適量",
    word: "自分自身を宝物と思える自信家",
    image: "チャイナブルー.jpg",
    tip:"チャイナブルーは、ライチリキュール、ブルーキュラソー、グレープフルーツジュースを合わせたカクテルです。<br>日本の富山県にある「BAR白馬舘」のバーテンダー、内田輝廣氏が考案したとされるカクテルです。<br>名前の「チャイナ」は中国という国名ではなく、中国の伝統的な陶磁器を意味しています。<br>当初はショートカクテルとして作られていましたが、トニックウォーターを加えたロングスタイルも広まり、現在では爽やかな飲み口と美しい青色を楽しめるカクテルとして親しまれています。"
  },
 {
    name: "ブルーハワイ",
    base: "ラム",
    recipe: "ホワイトラム30ml<br>ブルーキュラソー15ml<br>パインジュース30ml<br>レモンジュース15ml<br>クラッシュアイス<br>マラスキーノチェリー<br>ミント",
    word: "連想",
    image: "ブルーハワイ.webp",
    tip:"ブルーハワイは、ホワイトラム、ブルーキュラソー、パイナップルジュース、レモンジュースを合わせたトロピカルカクテルです。<br>実は、かき氷でおなじみの「ブルーハワイ」という名前も、このカクテルに由来しています。<br>きっかけは、ハワイのバーテンダーがリキュールメーカーから青いブルーキュラソーを使った新しいカクテルの開発を依頼されたこと。<br>名前は1937年の映画で使われた楽曲「ブルーハワイ」に由来し、鮮やかな青色と南国らしい味わいで人気を集めました。"
  },
{
    name: "テキーラサンライズ",
    base: "テキーラ",
    recipe: "テキーラ45ml<br>グレナデンシロップ10ml<br>オレンジジュース適量<br>オレンジカット",
    word: "熱烈な恋",
    image: "テキーラサンライズ.jpg",
    tip:"テキーラサンライズは、テキーラ、オレンジジュース、グレナデンシロップを合わせたカクテルです。<br>名前はオレンジ色から赤色へと変化する、美しい日の出のようなグラデーションに由来します。<br>1972年にはロックバンド「ローリング・ストーンズ」がツアー中に愛飲したことで注目を集め、世界的に知られる一杯となりました。"
  },
{
    name: "スクリュードライバー",
    base: "ウォッカ",
    recipe: "ウォッカ45ml<br>オレンジジュース適量<br>",
    word: "あなたに心を奪われた",
    image: "スクリュードライバー.jpg"
  },
{
    name: "キューバリブレ",
    base: "ラム",
    recipe: "ホワイトラム45ml<br>ライムジュース10ml<br>コーラ適量<br>ライムシャット",
    word: "貪欲に",
    image: "キューバリブレ.jpg"
  },
{
    name: "キール",
    base: "ワイン",
    recipe: "白ワイン60ml<br>カシス15ml",
    word: "最高のめぐり逢い",
    image: "キール.webp"
  },
{
    name: "キールロワイヤル",
    base: "ワイン",
    recipe: "スパークリングワイン60ml<br>カシス15ml",
    word: "最高のめぐり逢い",
    image: "キールロワイヤル.jpg"
  },
{
    name: "キティ",
    base: "ワイン",
    recipe: "赤ワイン1/2<br>ジンジャーエール1/2",
    word: "？",
    image: "キティ.jpg"
  },
{
    name: "オペレーター",
    base: "ワイン",
    recipe: "白ワイン1/2<br>ジンジャーエール1/2",
    word: "？",
    image: "オペレーター.jpg"
  },
{
    name: "スプリッツァー",
    base: "ワイン",
    recipe: "白ワイン1/2<br>ソーダ1/2",
    word: "真実",
    image: "スプリッツァー.webp"
  },
{
    name: "カリモーチョ",
    base: "ワイン",
    recipe: "赤ワイン1/2<br>コーラ1/2",
    word: "？",
    image: "カリモーチョ.jpg"
  },
{
    name: "ブラッディ・メアリー",
    base: "ウォッカ",
    recipe: "ウォッカ45ml<br>トマトジュース適量<br>黒コショウ少々<br>レモンシャット",
    word: "私の心は燃えている",
    image: "ブラッディ・メアリー.jpg"
  },
{
    name: "ブラッディ・シーザー",
    base: "ウォッカ",
    recipe: "ウォッカ45ml<br>クラマト・ジュース適量<br>黒コショウ少々<br>レモンシャット",
    word: "？",
    image: "ブラッディ・シーザー.jpg"
  },
{
    name: "シャーリーテンプル",
    base: "ノンアルコール",
    recipe: "グレナデンシロップ15ml<br>ジンジャーエール適量<br>レモンジュース1tsp<br>レモンシャット<br>マドラー",
    word: "用心深い",
    image: "シャーリーテンプル.jpg"
  },
{
    name: "ベリーニ",
    base: "ワイン",
    recipe: "ピーチジュース30ml<br>グレナデンシロップ1tsp<br>スパークリングワイン適量",
    word: "歓喜",
    image: "ベリーニ.webp"
  },
{
    name: "ブラックルシアン",
    base: "ウォッカ",
    recipe: "ウォッカ40ml<br>コーヒーリキュール20ml",
    word: "大胆な考え方を示す無邪気な人柄",
    image: "ブラックルシアン.jpeg"
  },
{
    name: "ホワイトルシアン",
    base: "ウォッカ",
    recipe: "ウォッカ40ml<br>コーヒーリキュール20ml<br>生クリーム10ml",
    word: "誘惑",
    image: "ホワイトルシアン.webp"
  },
{
    name: "アイリッシュコーヒー",
    base: "ウイスキー",
    recipe: "アイリッシュウイスキー20ml<br>白ザラメ15g<br>生クリーム20ml<br>コーヒー適量",
    word: "あたためて",
    image: "アイリッシュコーヒー.jpg"
  },
{
    name: "カイピリーニャ",
    base: "カシャーサ",
    recipe: "カシャーサ45ml<br>ライム1/4個<br>砂糖2tsp<br>クラッシュアイス",
    word: "素朴",
    image: "カイピリーニャ.jpg"
  },
{
    name: "モヒート",
    base: "ラム",
    recipe: "ホワイトラム45ml<br>ライム1/2個<br>砂糖2tsp<br>ミント10枚<br>ソーダ適量",
    word: "心の渇きを癒して",
    image: "モヒート.jpg"
  },
{
    name: "オールド・ファッションド",
    base: "ウイスキー",
    recipe: "バーボンウイスキー45ml<br>角砂糖1個<br>アンゴスチュラビターズ1dash<br>オレンジシャット1個<br>レモンシャット1個<br>マラスキーノチェリー",
    word: "我が道を行く",
    image: "オールド・ファッションド.jpg"
  },
];

// ===== 学習の状態 =====

let answered = false;
let correctCount = 0;
let wrongCount = 0;
let currentCocktail = null;

let sessionQuestions = [];
let currentQuestionIndex = 0;

// ===== バーテンダー基礎知識クイズの状態 =====

let knowledgeQuestions = [];
let knowledgeQuestionIndex = 0;
let knowledgeCorrectCount = 0;
let knowledgeWrongCount = 0;
let knowledgeAnswered = false;
let knowledgeCorrectChoiceIndex = 0;


// ===== バーテンダー基礎知識クイズの問題 =====
const knowledgeQuizData = [
  {
    question: "ステアで作ることが適しているカクテルの特徴はどれ？",
    choices: [
      "透明感を保ち、材料を穏やかに混ぜたいカクテル",
      "果汁を含み、空気を含ませたいカクテル",
      "クリームを使い、泡立てたいカクテル",
      "炭酸を強く発生させたいカクテル"
    ],
    answer: 0,
    explanation: "ステアは材料を穏やかに混ぜ、必要以上に空気を含ませず、透明感を保ちたいカクテルに適した技法です。"
  },
  {
    question: "カクテルに使う氷について、適切な考え方はどれ？",
    choices: [
      "氷は小さいほど溶けにくく、味が薄まりにくい",
      "氷の状態や大きさは、冷却と希釈のバランスに影響する",
      "氷はどのような状態でも、カクテルの味に影響しない",
      "氷は多く入れるほど、必ず希釈量が増える"
    ],
    answer: 1,
    explanation: "氷の大きさや表面積、温度、状態によって冷え方や溶け方が変わります。適切な氷を選ぶことも味づくりの一部です。"
  },
  {
    question: "アンゴスチュラ・ビターズなどのビターズを加える主な目的はどれ？",
    choices: [
      "アルコール度数を大幅に上げるため",
      "カクテルに炭酸を加えるため",
      "苦味や香りを加え、味わいに奥行きを出すため",
      "甘味を完全に取り除くため"
    ],
    answer: 2,
    explanation: "ビターズは少量でも香りや苦味を加え、ほかの材料の風味を引き立てます。カクテル全体の味わいに複雑さを与える役割があります。"
  },
  {
    question: "ドライ・マティーニに使われるドライベルモットの役割として適切なのはどれ？",
    choices: [
      "炭酸と爽快感を加える",
      "甘味を強く加えて飲みやすくする",
      "果汁の酸味を補う",
      "ハーブや植物由来の香り、味わいの複雑さを加える"
    ],
    answer: 3,
    explanation: "ドライベルモットはワインをベースにしたフレーバードワインです。ジンなどのスピリッツに植物由来の香りや風味を加えます。"
  },

  {
  question: "マティーニなどに使用されるベルモットの役割として、最も適切なものはどれでしょう？",
  choices: [
    "カクテルに炭酸と爽快感を加える",
    "カクテルに甘味やハーブの香り、複雑さを加える",
    "カクテルのアルコール度数をゼロに近づける",
    "カクテルに強い酸味を加える"
  ],
  answer: 1,
  explanation: "ベルモットはワインをベースに、ハーブやスパイスなどで風味付けした酒精強化ワインです。甘味やハーブの香り、複雑な風味を加え、ベーススピリッツとの味わいを調和させます。"
  },

  {
    question: "一般的なスピリッツの特徴について、正しい組み合わせはどれ？",
    choices: [
      "ジン：サトウキビ由来、ラム：ジュニパーベリー由来",
      "ジン：ジュニパーベリーなどの植物の香り、ラム：サトウキビ由来",
      "ジン：ブドウの蒸留酒、ラム：穀物の蒸留酒",
      "ジン：アガベ由来、ラム：ブドウ由来"
    ],
    answer: 1,
    explanation: "ジンはジュニパーベリーを主な特徴とする植物の香りを持ちます。ラムはサトウキビの糖蜜や搾汁を原料とするスピリッツです。"
  },
  {
    question: "お客様から「ジンベースで、甘さ控えめ、爽やかなものが飲みたい」と希望された。最も適切な対応はどれ？",
    choices: [
      "好みを確認せず、甘口のジントニックを提供する",
      "アルコール度数の高いカクテルだけを提案する",
      "好みの酸味やアルコールの強さも確認し、ドライなジンベースの候補を提案する",
      "ジン以外のスピリッツを使ったカクテルをすぐに勧める"
    ],
    answer: 2,
    explanation: "お客様の希望をもとに、酸味やアルコールの強さなども確認すると、より好みに合った一杯を提案できます。"
  },
  {
    question: "ビルドという技法の説明として、最も適切なのはどれ？",
    choices: [
      "材料をシェーカーに入れて強く振る技法",
      "ミキシンググラスで材料を混ぜる技法",
      "材料をブレンダーで細かく砕く技法",
      "グラスに材料を直接入れ、グラスの中で作る技法"
    ],
    answer: 3,
    explanation: "ビルドは提供するグラスに材料を直接注ぎ、グラスの中で仕上げる技法です。ハイボールやジントニックなどで使われます。"
  },
  {
    question: "カクテルを提供する前に、味が想定より濃いと気づいた。まず行うべきことはどれ？",
    choices: [
      "レシピや計量、希釈の状態を確認し、必要に応じて適切に調整する",
      "何も確認せず、そのまま提供する",
      "必ず砂糖を大量に加える",
      "ベーススピリッツを追加して味を整える"
    ],
    answer: 0,
    explanation: "濃さの原因は計量ミスや希釈不足など複数考えられます。原因を確認し、レシピや店の基準に沿って調整することが大切です。"
  },
  {
    question: "バーテンダーの衛生管理として、最も適切なのはどれ？",
    choices: [
      "忙しい時間帯は手洗いを省略してよい",
      "手指や器具、作業台を清潔に保ち、用途に応じて適切に洗浄・消毒する",
      "グラスの口が触れる部分は素手で触れても問題ない",
      "一度使った器具は、同じ勤務中なら洗浄せず使い続けてよい"
    ],
    answer: 1,
    explanation: "衛生管理はお客様の安全を守る基本です。手指や器具、作業台を清潔に保ち、店舗の衛生ルールに従って洗浄・消毒しましょう。"
  }
];



// 配列をランダムな順番にする
function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

// ===== 10問の学習を開始 =====

function startLearning() {
  const home = document.querySelector(".hero");
  const menu = document.querySelector(".menu-section");
  const quiz = document.getElementById("quizScreen");
  const resultScreen = document.getElementById("resultScreen");
  const bookScreen = document.getElementById("cocktailBookScreen");

if (bookScreen) bookScreen.hidden = true;

  if (home) home.style.display = "none";
  if (menu) menu.style.display = "none";
  if (resultScreen) resultScreen.hidden = true;

  if (quiz) {
    quiz.hidden = false;
  }

  startSession();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startSession() {
  correctCount = 0;
  wrongCount = 0;
  currentQuestionIndex = 0;
  answered = false;

// カクテルをシャッフルして、指定した問題数だけ出題する
sessionQuestions = shuffleArray(cocktails).slice(0, QUESTIONS_PER_SESSION);

  updateScore();
  loadQuestion();
}

// ===== 問題を表示 =====

function loadQuestion() {
  currentCocktail = sessionQuestions[currentQuestionIndex];

  document.getElementById("recipe").innerHTML =
    currentCocktail.recipe;
    const quizImage = document.getElementById("quizImage");

if (quizImage) {
  quizImage.innerHTML = currentCocktail.image
    ? `<img class="quiz-cocktail-image" src="images/${currentCocktail.image}" alt="${currentCocktail.name}">`
    : "";
}

  document.getElementById("cocktailWord").innerText = "";
  document.getElementById("result").innerText = "";
  document.getElementById("result").className = "quiz-result";

  document.getElementById("showWordButton").style.display = "inline-block";

  answered = false;

  // 問題番号と進捗バーを更新
  const progress = document.getElementById("questionProgress");
  const progressFill = document.getElementById("progressFill");

  if (progress) {
    progress.innerText =
      `${currentQuestionIndex + 1} / ${sessionQuestions.length}`;
  }

  if (progressFill) {
    progressFill.style.width =
      `${((currentQuestionIndex + 1) / sessionQuestions.length) * 100}%`;
  }

  // 正解1つ + 不正解2つの選択肢を作る
  const choices = [currentCocktail.name];
  const otherCocktails = shuffleArray(
    cocktails.filter(cocktail => cocktail.name !== currentCocktail.name)
  );

  choices.push(otherCocktails[0].name);
  choices.push(otherCocktails[1].name);

  const shuffledChoices = shuffleArray(choices);
  const choicesDiv = document.getElementById("choices");

  choicesDiv.innerHTML = "";

  shuffledChoices.forEach(choice => {
    const button = document.createElement("button");

    button.className = "choiceButton";
    button.innerText = choice;
    button.addEventListener("click", () => checkAnswer(choice));

    choicesDiv.appendChild(button);
  });

  // 次の問題ボタンは回答するまで押せない
  const nextButton = document.getElementById("nextQuestionButton");
  if (nextButton) nextButton.disabled = true;

  updateScore();
}

// ===== 回答を判定 =====

function checkAnswer(answer) {
  if (answered) return;

  answered = true;

  const buttons = document.querySelectorAll(".choiceButton");
  const result = document.getElementById("result");

  buttons.forEach(button => {
    button.disabled = true;

    if (button.innerText === currentCocktail.name) {
      button.classList.add("correct-choice");
    } else if (button.innerText === answer) {
      button.classList.add("incorrect-choice");
    }
  });

  if (answer === currentCocktail.name) {
    correctCount++;
    result.innerText = "✓ 正解です";
    result.className = "quiz-result is-correct";
  } else {
    wrongCount++;
    result.innerText = `✕ 不正解です。正解は「${currentCocktail.name}」です`;
    result.className = "quiz-result is-incorrect";
  }

  document.getElementById("showWordButton").style.display = "inline-block";

  const nextButton = document.getElementById("nextQuestionButton");
  if (nextButton) {
    nextButton.disabled = false;

    if (currentQuestionIndex === sessionQuestions.length - 1) {
      nextButton.innerText = "結果を見る →";
    } else {
      nextButton.innerText = "次の問題へ →";
    }
  }

  updateScore();
}

// ===== 次の問題へ =====

function nextQuestion() {
  if (!answered) {
    alert("先に答えを選んでね！");
    return;
  }

  if (currentQuestionIndex < sessionQuestions.length - 1) {
    currentQuestionIndex++;
    loadQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    finishSession();
  }
}


// ===== 10問終了・結果表示 =====

function finishSession() {
  const quiz = document.getElementById("quizScreen");
  const resultScreen = document.getElementById("resultScreen");
  const bookScreen = document.getElementById("cocktailBookScreen");

  if (bookScreen) bookScreen.hidden = true;
  if (quiz) quiz.hidden = true;
  if (resultScreen) resultScreen.hidden = false;

  // 学習記録を保存
  saveLearningRecord();

  const accuracy = Math.round(
    (correctCount / sessionQuestions.length) * 100
  );

  document.getElementById("finalCorrect").innerText = correctCount;
  document.getElementById("finalWrong").innerText = wrongCount;
  document.getElementById("finalAccuracy").innerText = accuracy;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== 学習記録を画面に表示 =====

function displayLearningRecord() {
  const records = getLearningRecords();

  const accuracy = records.totalAnswers === 0
    ? 0
    : Math.round(
        (records.totalCorrect / records.totalAnswers) * 100
      );

  document.getElementById("recordSessions").innerText =
    records.sessions;

  document.getElementById("recordAnswers").innerText =
    records.totalAnswers;

  document.getElementById("recordCorrect").innerText =
    records.totalCorrect;

  document.getElementById("recordAccuracy").innerText =
    accuracy;
}

// ===== 学習記録画面を開く =====

function openLearningRecord() {
  document.querySelector(".hero").style.display = "none";
  document.querySelector(".menu-section").style.display = "none";

  document.getElementById("quizScreen").hidden = true;
  document.getElementById("resultScreen").hidden = true;
  document.getElementById("cocktailBookScreen").hidden = true;
  document.getElementById("knowledgeQuizScreen").hidden = true;
document.getElementById("knowledgeResultScreen").hidden = true;

  const recordScreen =
    document.getElementById("learningRecordScreen");

  recordScreen.hidden = false;

  displayLearningRecord();

  window.scrollTo({ top: 0, behavior: "smooth" });
}
// ===== 学習記録をリセット =====

function resetLearningRecord() {
  const confirmed = confirm(
    "学習記録をすべてリセットしますか？\nこの操作は取り消せません。"
  );

  if (!confirmed) return;

  localStorage.removeItem(RECORD_KEY);

  displayLearningRecord();

  alert("学習記録をリセットしました。");
}

// ===== スコア表示 =====

function updateScore() {
  document.getElementById("correctCount").innerText = correctCount;
  document.getElementById("wrongCount").innerText = wrongCount;

  const total = correctCount + wrongCount;
  const accuracy = total === 0
    ? 0
    : Math.round((correctCount / total) * 100);

  document.getElementById("accuracy").innerText = accuracy;
}

// ===== もう一度挑戦 =====

function restartQuiz() {
  const resultScreen = document.getElementById("resultScreen");
  const bookScreen = document.getElementById("cocktailBookScreen");

if (bookScreen) bookScreen.hidden = true;
  const quiz = document.getElementById("quizScreen");

  if (resultScreen) resultScreen.hidden = true;
  if (quiz) quiz.hidden = false;

  startSession();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== ホームに戻る =====

function backToHome() {
  const home = document.querySelector(".hero");
  const menu = document.querySelector(".menu-section");
  const quiz = document.getElementById("quizScreen");
  const resultScreen = document.getElementById("resultScreen");
  const bookScreen = document.getElementById("cocktailBookScreen");
  const recordScreen = document.getElementById("learningRecordScreen");

if (bookScreen) bookScreen.hidden = true;
if (recordScreen) recordScreen.hidden = true;

  if (quiz) quiz.hidden = true;
  if (resultScreen) resultScreen.hidden = true;
  if (home) home.style.display = "";
  if (menu) menu.style.display = "";
  document.getElementById("knowledgeQuizScreen").hidden = true;
document.getElementById("knowledgeResultScreen").hidden = true;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== カクテル言葉 =====

function showWord() {
  document.getElementById("cocktailWord").innerText =
    "🍸 カクテル言葉: " + currentCocktail.word;
}

// ===== スコアリセット =====

function resetScore() {
  const shouldReset = confirm("スコアをリセットして、最初から挑戦しますか？");

  if (shouldReset) {
    restartQuiz();
  }
}

// ===== 準備中メニュー =====

function showComingSoon() {
  alert("この機能は現在準備中です。お楽しみに！");
}

// ===== カクテル図鑑 =====

// 図鑑を開く
function openCocktailBook() {
  document.querySelector(".hero").style.display = "none";
  document.querySelector(".menu-section").style.display = "none";

  document.getElementById("quizScreen").hidden = true;
  document.getElementById("resultScreen").hidden = true;
  document.getElementById("knowledgeQuizScreen").hidden = true;
document.getElementById("knowledgeResultScreen").hidden = true;

  document.getElementById("cocktailBookScreen").hidden = false;

  // 検索欄を空にして一覧を表示
  document.getElementById("cocktailSearch").value = "";
  document.getElementById("cocktailDetail").hidden = true;
  document.getElementById("cocktailBookList").hidden = false;

  displayCocktails(cocktails);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// カクテル一覧を表示
function displayCocktails(list) {
  const bookList = document.getElementById("cocktailBookList");

  bookList.innerHTML = "";

  if (list.length === 0) {
    bookList.innerHTML =
      '<p class="book-empty">該当するカクテルが見つかりません。</p>';
    return;
  }

  list.forEach(cocktail => {
    const card = document.createElement("button");
    card.className = "cocktail-book-card";

    card.innerHTML = `
  ${
    cocktail.image
      ? `<img class="book-card-image" src="images/${cocktail.image}" alt="${cocktail.name}">`
      : `<span class="book-card-icon">🍸</span>`
  }
  <span class="book-card-name">${cocktail.name}</span>
  <span class="book-card-label">VIEW RECIPE</span>
  <span class="book-card-arrow">→</span>
`;

    card.addEventListener("click", () => {
      showCocktailDetail(cocktail);
    });

    bookList.appendChild(card);
  });
}

// カクテル名で検索
function searchCocktails() {
  const keyword = document
    .getElementById("cocktailSearch")
    .value.trim()
    .toLowerCase();

  const filteredCocktails = cocktails.filter(cocktail =>
    cocktail.name.toLowerCase().includes(keyword)
  );

  displayCocktails(filteredCocktails);
}

// カクテルの詳細を表示
function showCocktailDetail(cocktail) {
  const bookList = document.getElementById("cocktailBookList");
  const detail = document.getElementById("cocktailDetail");
  const content = document.getElementById("cocktailDetailContent");

  bookList.hidden = true;
  detail.hidden = false;
  
  // 画面の一番上に戻る
window.scrollTo({
  top: 0,
  behavior: "smooth"
});

  content.innerHTML = `
    <div class="cocktail-detail-card">
      <p class="eyebrow">COCKTAIL RECIPE</p>
      ${
  cocktail.image
    ? `<img class="detail-image" src="images/${cocktail.image}" alt="${cocktail.name}">`
    : `<div class="detail-glass">🍸</div>`
}
      <h2>${cocktail.name}</h2>

<div class="detail-divider"></div>

<p class="detail-label">BASE</p>
<p class="detail-word">${cocktail.base}</p>

<div class="detail-divider"></div>

<p class="detail-label">INGREDIENTS</p>
      <div class="detail-recipe">${cocktail.recipe}</div>

      <div class="detail-divider"></div>

      <p class="detail-label">COCKTAIL WORD</p>
      <p class="detail-word">${cocktail.word}</p>
      <div class="detail-divider"></div>

<p class="detail-label">BARTENDER'S TIP</p>
<p class="detail-tip">${cocktail.tip || "豆知識は準備中です。"}</p>
    </div>
  `;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 図鑑の一覧に戻る
function closeCocktailDetail() {
  document.getElementById("cocktailDetail").hidden = true;
  document.getElementById("cocktailBookList").hidden = false;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== バーテンダー基礎知識クイズ開始 =====
function startKnowledgeQuiz() {
  document.querySelector(".hero").style.display = "none";
  document.querySelector(".menu-section").style.display = "none";

  document.getElementById("quizScreen").hidden = true;
  document.getElementById("resultScreen").hidden = true;
  document.getElementById("knowledgeResultScreen").hidden = true;
  document.getElementById("cocktailBookScreen").hidden = true;
  document.getElementById("learningRecordScreen").hidden = true;

  document.getElementById("knowledgeQuizScreen").hidden = false;

  knowledgeQuestions = [...knowledgeQuizData]
    .sort(() => Math.random() - 0.5);

  knowledgeQuestionIndex = 0;
  knowledgeCorrectCount = 0;
  knowledgeWrongCount = 0;
  knowledgeAnswered = false;

  loadKnowledgeQuestion();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== 問題を画面に表示 =====
function loadKnowledgeQuestion() {
  const question = knowledgeQuestions[knowledgeQuestionIndex];

  document.getElementById("knowledgeQuestion").textContent =
    `第${knowledgeQuestionIndex + 1}問：${question.question}`;

  const choicesArea = document.getElementById("knowledgeChoices");
  choicesArea.innerHTML = "";

  document.getElementById("knowledgeResult").textContent = "";

  const nextButton = document.getElementById("knowledgeNextButton");
  nextButton.disabled = true;
  nextButton.textContent = "次の問題へ →";

  const shuffledChoices = shuffleArray(
  question.choices.map((choice, index) => ({
    text: choice,
    originalIndex: index
  }))
);

knowledgeCorrectChoiceIndex = shuffledChoices.findIndex(
  choice => choice.originalIndex === question.answer
);

shuffledChoices.forEach((choice, index) => {
  const button = document.createElement("button");

  button.className = "choice-button";
  button.textContent = choice.text;
  button.onclick = () => checkKnowledgeAnswer(index);

  choicesArea.appendChild(button);
});

  knowledgeAnswered = false;
}

// ===== 回答を判定 =====
function checkKnowledgeAnswer(selectedIndex) {
  if (knowledgeAnswered) return;

  knowledgeAnswered = true;

  const question = knowledgeQuestions[knowledgeQuestionIndex];
  const choices = document.querySelectorAll("#knowledgeChoices button");
  const result = document.getElementById("knowledgeResult");

  choices.forEach((button, index) => {
    button.disabled = true;

    if (index === knowledgeCorrectChoiceIndex) {
      button.classList.add("correct");
    } else if (index === selectedIndex) {
      button.classList.add("incorrect");
    }
  });

  if (selectedIndex === knowledgeCorrectChoiceIndex) {
    knowledgeCorrectCount++;
    result.textContent = "正解！";
  } else {
    knowledgeWrongCount++;
    result.textContent = "不正解…";
  }

  result.textContent += "\n" + question.explanation;

  const nextButton = document.getElementById("knowledgeNextButton");
  nextButton.disabled = false;

  if (knowledgeQuestionIndex === knowledgeQuestions.length - 1) {
    nextButton.textContent = "結果を見る →";
  }
}

// ===== 次の問題へ =====
function nextKnowledgeQuestion() {
  if (!knowledgeAnswered) return;

  knowledgeQuestionIndex++;

  if (knowledgeQuestionIndex < knowledgeQuestions.length) {
    loadKnowledgeQuestion();
  } else {
    showKnowledgeResult();
  }
}

// ===== クイズ結果を表示 =====
function showKnowledgeResult() {
  document.getElementById("knowledgeQuizScreen").hidden = true;

  const resultScreen = document.getElementById("knowledgeResultScreen");
  resultScreen.hidden = false;

  document.getElementById("knowledgeFinalScore").textContent =
    `${knowledgeCorrectCount} / ${knowledgeQuestions.length}`;

  document.getElementById("knowledgeFinalMessage").textContent =
    knowledgeCorrectCount >= 8
      ? "素晴らしい！知識がしっかり身についています。"
      : knowledgeCorrectCount >= 5
        ? "いい調子！解説を読み返して知識を深めよう。"
        : "ここから一つずつ覚えていこう！";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

