// ===== クイズデータ =====
const questions = [
  {
    question: '太陽系で最も大きい惑星はどれですか？',
    choices: ['土星', '海王星', '木星', '天王星'],
    correct: 2  // 木星
  },
  {
    question: '日本で最も高い山はどれですか？',
    choices: ['北岳', '槍ヶ岳', '穂高岳', '富士山'],
    correct: 3  // 富士山
  },
  {
    question: '水が沸騰する温度は何度ですか？（1気圧のとき）',
    choices: ['90°C', '95°C', '100°C', '105°C'],
    correct: 2  // 100°C
  },
  {
    question: '「モナリザ」を描いた芸術家は誰ですか？',
    choices: ['ミケランジェロ', 'ラファエロ', 'ボッティチェリ', 'レオナルド・ダ・ヴィンチ'],
    correct: 3  // レオナルド・ダ・ヴィンチ
  },
  {
    question: 'オリンピックのシンボルマークにある輪の数はいくつですか？',
    choices: ['3つ', '4つ', '5つ', '6つ'],
    correct: 2  // 5つ
  }
];

// ===== 状態管理 =====
let currentIndex = 0;
let score = 0;

// ===== DOM取得 =====
const startScreen    = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen   = document.getElementById('result-screen');

const startBtn  = document.getElementById('start-btn');
const nextBtn   = document.getElementById('next-btn');
const retryBtn  = document.getElementById('retry-btn');

const questionNumber    = document.getElementById('question-number');
const progressFill      = document.getElementById('progress-fill');
const questionText      = document.getElementById('question-text');
const choicesEl         = document.getElementById('choices');
const feedbackEl        = document.getElementById('feedback');
const feedbackText      = document.getElementById('feedback-text');
const correctAnswerText = document.getElementById('correct-answer-text');

const scoreNumber   = document.getElementById('score-number');
const resultIcon    = document.getElementById('result-icon');
const resultMessage = document.getElementById('result-message');

// ===== イベント登録 =====
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', handleNext);
retryBtn.addEventListener('click', retryQuiz);

// ===== クイズ開始 =====
function startQuiz() {
  currentIndex = 0;
  score = 0;
  showScreen(questionScreen);
  showQuestion();
}

// ===== 問題表示 =====
function showQuestion() {
  const q = questions[currentIndex];

  // ヘッダー更新
  questionNumber.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${(currentIndex / questions.length) * 100}%`;

  // 問題文
  questionText.textContent = q.question;

  // 選択肢を生成
  choicesEl.innerHTML = '';
  q.choices.forEach((choice, index) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => selectAnswer(index));
    choicesEl.appendChild(btn);
  });

  // フィードバックと次へボタンをリセット
  feedbackEl.className = 'feedback hidden';
  nextBtn.classList.add('hidden');
}

// ===== 回答選択 =====
function selectAnswer(selectedIndex) {
  const q = questions[currentIndex];
  const buttons = Array.from(choicesEl.querySelectorAll('.choice-btn'));

  // 全ボタンを無効化
  buttons.forEach(btn => (btn.disabled = true));

  if (selectedIndex === q.correct) {
    // 正解
    buttons[selectedIndex].classList.add('correct');
    score++;
    feedbackText.textContent = '✅ 正解！';
    correctAnswerText.textContent = '';
    feedbackEl.classList.replace('hidden', 'correct');
    feedbackEl.classList.add('correct');
  } else {
    // 不正解
    buttons[selectedIndex].classList.add('incorrect');
    buttons[q.correct].classList.add('correct');
    feedbackText.textContent = '❌ 不正解...';
    correctAnswerText.textContent = `正解は「${q.choices[q.correct]}」でした`;
    feedbackEl.className = 'feedback incorrect';
  }

  // ボタンラベル：最終問題かどうかで変える
  nextBtn.textContent = currentIndex === questions.length - 1 ? '結果を見る' : '次の問題へ';
  nextBtn.classList.remove('hidden');
}

// ===== 次の問題 or 結果へ =====
function handleNext() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// ===== 結果表示 =====
function showResult() {
  progressFill.style.width = '100%';
  showScreen(resultScreen);

  scoreNumber.textContent = score;

  if (score === 5) {
    resultIcon.textContent = '🏆';
    resultMessage.textContent = '完璧！全問正解です！素晴らしい！';
  } else if (score >= 3) {
    resultIcon.textContent = '👍';
    resultMessage.textContent = 'よくできました！もう少しで満点です！';
  } else {
    resultIcon.textContent = '📚';
    resultMessage.textContent = 'もう一度挑戦してみましょう！';
  }
}

// ===== もう一度 =====
function retryQuiz() {
  showScreen(startScreen);
}

// ===== 画面切り替えヘルパー =====
function showScreen(targetScreen) {
  [startScreen, questionScreen, resultScreen].forEach(screen => {
    screen.classList.add('hidden');
  });
  targetScreen.classList.remove('hidden');
}
