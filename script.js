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
    image: "gimlet.webp"
  },
  {
    name: "マティーニ",
    base: "ジン",
    recipe: "ジン45ml<br>ドライベルモット15ml",
    word: "棘のある美しさ",
    image: "martini.jpg"
  },
  {
    name: "モスコミュール",
    base: "ウォッカ",
    recipe: "ウォッカ45ml<br>ライムジュース15ml<br>ライムシャット1個<br>ジンジャーエール適量",
    word: "その日のうちに仲直りする",
    image: "moscow_mule.jpg"
  },
  {
    name: "ネグローニ",
    base: "ジン",
    recipe: "ジン20ml<br>カンパリ20ml<br>スイートベルモット20ml",
    word: "初恋",
    image: "ネグローニ.jpg"
  },
  {
    name: "アメリカーノ",
    base: "カンパリ",
    recipe: "カンパリ30ml<br>スイートベルモット30ml<br>ソーダ適量",
    word: "届かぬ思い",
    image: "アメリカーノ.jpg"
  },
  {
    name: "ホワイトレディ",
    base: "ジン",
    recipe: "ジン30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
    word: "純心",
    image: "ホワイトレディ.jpg"
  },
  {
    name: "XYZ",
    base: "ラム",
    recipe: "ラム30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
    word: "もう後がない",
    image: "XYG.jpg"
  },
  {
    name: "バラライカ",
    base: "ウォッカ",
    recipe: "ウォッカ30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
    word: "恋は焦らず",
    image: "バラライカ.webp"
  },
  {
    name: "ダイキリ",
    base: "ラム",
    recipe: "ラム45ml<br>ライムジュース15ml<br>シロップ1tsp",
    word: "希望",
    image: "ダイキリ.jpg"
  },
  {
    name: "サイドカー",
    base: "ブランデー",
    recipe: "ブランデー30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
    word: "いつも二人で",
    image: "サイドカー.webp"
  },
  {
    name: "ソルティ・ドッグ",
    base: "ウォッカ",
    recipe: "ウォッカ45ml<br>グレープフルーツジュース適量<br>スノースタイル",
    word: "寡黙",
    image: "ソルティ・ドッグ.jpg"
  },
  {
    name: "カミカゼ",
    base: "ウォッカ",
    recipe: "ウォッカ30ml<br>ホワイトキュラソー15ml<br>ライムジュース15ml",
    word: "あなたを救う",
    image: "カミカゼ.jpg"
  },
　{
    name: "シーブリーズ",
    base: "ウォッカ",
    recipe: "ウォッカ30ml<br>クランベリージュース45ml<br>グレープフルーツジュース45ml",
    word: "海のそよ風",
    image: "シーブリーズ.jpg"
  },
  {
    name: "ベイブリーズ",
    base: "ウォッカ",
    recipe: "ウォッカ30ml<br>クランベリージュース45ml<br>パイナップルジュース45ml",
    word: "爽やかな恋",
    image: "ベイブリーズ.jpg"
  },
  {
    name: "ブルームーン",
    base: "ジン",
    recipe: "ジン30ml<br>パルフェタムール15ml<br>レモンジュース15ml",
    word: "完全なる愛、叶わぬ恋",
    image: "ブルームーン.jpg"
  },
  {
    name: "スカイダイビング",
    base: "ラム",
    recipe: "ホワイトラム30ml<br>ブルーキュラソー20ml<br>ライムジュース10ml",
    word: "尊敬、崇高",
    image: "スカイダイビング.jpg"
  },
{
    name: "ゴッドファーザー",
    base: "ウイスキー",
    recipe: "スコッチウイスキー45ml<br>アマレット15ml",
    word: "偉大",
    image: "ゴッドファーザー.webp"
  },
{
    name: "ボストンクーラー",
    base: "ラム",
    recipe: "ホワイトラム45ml<br>レモンジュース15ml<br>ジンジャーエール適量",
    word: "そよ風に吹かれて",
    image: "ボストンクーラー.jpg"
  },
{
    name: "ロングアイランドアイスティー",
    base: "？",
    recipe: "ジン15ml<br>ウォッカ15ml<br>ホワイトラム15ml<br>テキーラ15ml<br>ホワイトキュラソー15ml<br>レモンジュース30ml<br>シロップ20ml<br>コーラ適量<br>クラッシュアイス",
    word: "希望",
    image: "ロングアイランドアイスティー.jpg"
  },
{
    name: "コスモポリタン",
    base: "ウォッカ",
    recipe: "ウォッカ30ml<br>ホワイトキュラソー10ml<br>クランベリージュース10ml<br>ライムジュース10ml",
    word: "華麗",
    image: "コスモポリタン.jpg"
  },
{
    name: "ジャックローズ",
    base: "ブランデー",
    recipe: "カルバドス30ml<br>グレナデンシロップ15ml<br>レモンジュース15ml<br>",
    word: "冒険者、禁じられた愛",
    image: "ジャックローズ.jpg"
  },
{
    name: "グラスホッパー",
    base: "リキュール",
    recipe: "グリーン・ミントリキュール20ml<br>カカオホワイト20ml<br>生クリーム20ml<br>",
    word: "喜び",
    image: "グラスホッパー.jpg"
  },
{
  　name: "ジントニック",
  　base: "ジン",
 　 recipe: "ジン30ml<br>ライムジュース10ml<br>トニックウォーター適量<br>ライムシャット1個",
 　 word: "強い意志",
　　image: "ジントニック.webp"
  },
 {
    name: "ジンリッキー",
    base: "ジン",
    recipe: "ジン30ml<br>ライムジュース10ml<br>ソーダ適量<br>ライムシャット1個",
    word: "素直な心",
    image: "ジンリッキー.jpg"
  },
{
    name: "ジンフィズ",
    base: "ジン",
    recipe: "ジン30ml<br>レモンジュース10ml<br>ソーダ適量<br>レモンシャット1個",
    word: "あるがままに",
    image: "ジンフィズ.jpg"
    
  },
{
    name: "マルガリータ",
    base: "テキーラ",
    recipe: "テキーラ30ml<br>ホワイトキュラソー15ml<br>ライムジュース15ml<br>スノースタイル",
    word: "無言の愛",
    image: "マルガリータ.jpg"
  },
{
    name: "マンハッタン",
    base: "ウイスキー",
    recipe: "ライウイスキー45ml<br>スイートベルモット15ml<br>アンゴスチュラビターズ1dash<br>マラスキーノチェリー",
    word: "切ない恋心",
    image: "マンハッタン.jpg"
  },
{
    name: "マタドール",
    base: "テキーラ",
    recipe: "テキーラ30ml<br>パイナップルジュース45ml<br>ライムジュース15ml",
    word: "勇敢な戦士、負けないで",
    image: "マタドール.jpg"
  },
{
    name: "ガルフストリーム",
    base: "ウォッカ",
    recipe: "ピーチリキュール30ml<br>ウォッカ20ml<br>ブルーキュラソー10ml<br>グレープフルーツジュース50ml<br>パイナップルジュース10ml",
    word: "リゾート気分",
    image: "ガルフストリーム.webp"
  },
{
    name: "ダージリンクーラー",
    base: "リキュール",
    recipe: "紅茶リキュール30ml<br>フランボワーズリキュール20ml<br>レモンジュース10ml<br>ジンジャーエール適量",
    word: "ほっとしたくて",
    image: "ダージリンクーラー.jpg"
  },
{
    name: "バイオレット・フィズ",
    base: "リキュール",
    recipe: "パルフェタムール45ml<br>レモンジュース10ml<br>シロップ1tsp<br>ソーダ適量",
    word: "私を覚えていて",
    image: "バイオレット・フィズ.jpg"
  },
{
    name: "チャイナブルー",
    base: "リキュール",
    recipe: "ライチリキュール30ml<br>ブルーキュラソー10ml<br>グレープフルーツジュース45ml<br>トニックウォーター適量",
    word: "自分自身を宝物と思える自信家",
    image: "チャイナブルー.jpg"
  },
 {
    name: "ブルーハワイ",
    base: "ラム",
    recipe: "ホワイトラム30ml<br>ブルーキュラソー15ml<br>パインジュース30ml<br>レモンジュース15ml<br>クラッシュアイス<br>マラスキーノチェリー<br>ミント",
    word: "連想",
    image: "ブルーハワイ.webp"
  },
{
    name: "テキーラサンライズ",
    base: "テキーラ",
    recipe: "テキーラ45ml<br>グレナデンシロップ10ml<br>オレンジジュース適量<br>オレンジカット",
    word: "熱烈な恋",
    image: "テキーラサンライズ.jpg"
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
