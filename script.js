const menuScreen = document.getElementById('menuScreen');
const quizScreen = document.getElementById('quizScreen');

const startNumberInput = document.getElementById('startNumber');
const endNumberInput = document.getElementById('endNumber');
const orderModeInput = document.getElementById('orderMode');
const modeButtons = document.querySelectorAll('.mode-btn');
const menuError = document.getElementById('menuError');

const progressText = document.getElementById('progressText');
const progressFill = document.getElementById('progressFill');
const scoreText = document.getElementById('scoreText');
const questionNumber = document.getElementById('questionNumber');
const wordText = document.getElementById('wordText');
const choicesBox = document.getElementById('choices');

const feedbackBox = document.getElementById('feedbackBox');
const feedbackResult = document.getElementById('feedbackResult');
const feedbackAnswer = document.getElementById('feedbackAnswer');
const feedbackExample = document.getElementById('feedbackExample');
const feedbackJapanese = document.getElementById('feedbackJapanese');

const startBtn = document.getElementById('startBtn');
const speakBtn = document.getElementById('speakBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const resetRangeBtn = document.getElementById('resetRangeBtn');
const backMenuBtn = document.getElementById('backMenuBtn');

const allNumbers = vocabData.map(item => item.no);
const minNumber = Math.min(...allNumbers);
const maxNumber = Math.max(...allNumbers);

startNumberInput.min = minNumber;
startNumberInput.max = maxNumber;
endNumberInput.min = minNumber;
endNumberInput.max = maxNumber;

let currentQuiz = [];
let currentIndex = 0;
let currentSettings = null;
let answers = [];

function shuffle(array, seed = Date.now()) {
  let result = array.slice();
  let x = Math.sin(seed) * 10000;
  for (let i = result.length - 1; i > 0; i--) {
    x = Math.sin(x + i) * 10000;
    const j = Math.floor((x - Math.floor(x)) * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function normalizeNumber(value) {
  return Number.parseInt(value, 10);
}

function openQuizScreen() {
  menuScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
}

function openMenuScreen() {
  quizScreen.classList.add('hidden');
  menuScreen.classList.remove('hidden');
}

function createQuizData(startNo, endNo, mode) {
  let list = vocabData.filter(item => item.no >= startNo && item.no <= endNo)
    .sort((a, b) => a.no - b.no);

  if (mode === 'random') {
    const seed = startNo * 1000 + endNo * 10 + list.length;
    list = shuffle(list, seed);
  }

  return list;
}

function startQuiz() {
  menuError.textContent = '';

  const startNo = normalizeNumber(startNumberInput.value);
  const endNo = normalizeNumber(endNumberInput.value);
  const mode = orderModeInput.value;

  if (Number.isNaN(startNo) || Number.isNaN(endNo)) {
    menuError.textContent = '開始番号と終了番号を入力してください。';
    return;
  }

  if (startNo > endNo) {
    menuError.textContent = '開始番号は終了番号以下にしてください。';
    return;
  }

  if (startNo < minNumber || endNo > maxNumber) {
    menuError.textContent = `番号は ${minNumber} 〜 ${maxNumber} の範囲で指定してください。`;
    return;
  }

  currentQuiz = createQuizData(startNo, endNo, mode);

  if (!currentQuiz.length) {
    menuError.textContent = '指定範囲にデータがありません。';
    return;
  }

  currentSettings = { startNo, endNo, mode };
  currentIndex = 0;
  answers = currentQuiz.map(() => ({ selected: null, isCorrect: null }));

  openQuizScreen();
  renderQuestion();
}

function renderQuestion() {
  const item = currentQuiz[currentIndex];
  const answerState = answers[currentIndex];

  questionNumber.textContent = `No. ${item.no}`;
  wordText.textContent = item.word;

  progressText.textContent = `${currentIndex + 1} / ${currentQuiz.length}`;
  progressFill.style.width = `${((currentIndex + 1) / currentQuiz.length) * 100}%`;

  const answeredCount = answers.filter(a => a.selected !== null).length;
  const correctCount = answers.filter(a => a.isCorrect).length;
  scoreText.textContent = `正解 ${correctCount} / ${answeredCount}`;

  choicesBox.innerHTML = '';
  item.choices.forEach((choice, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-btn';
    btn.textContent = choice;

    if (answerState.selected !== null) {
      btn.disabled = true;
      if (idx === item.answer) btn.classList.add('correct');
      if (idx === answerState.selected && idx !== item.answer) btn.classList.add('incorrect');
    } else {
      btn.addEventListener('click', () => handleAnswer(idx));
    }

    choicesBox.appendChild(btn);
  });

  if (answerState.selected !== null) {
    showFeedback(answerState.isCorrect, item);
  } else {
    feedbackBox.classList.add('hidden');
    feedbackResult.className = 'feedback-result';
    feedbackResult.textContent = '';
    feedbackAnswer.textContent = '';
    feedbackExample.textContent = '';
    feedbackJapanese.textContent = '';
  }

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === currentQuiz.length - 1;
}

function handleAnswer(selectedIndex) {
  const item = currentQuiz[currentIndex];
  const isCorrect = selectedIndex === item.answer;

  answers[currentIndex] = {
    selected: selectedIndex,
    isCorrect
  };

  renderQuestion();
}

function showFeedback(isCorrect, item) {
  feedbackBox.classList.remove('hidden');
  feedbackResult.className = 'feedback-result ' + (isCorrect ? 'good' : 'bad');
  feedbackResult.textContent = isCorrect ? '⭕ 正解' : '❌ 不正解';
  feedbackAnswer.textContent = item.choices[item.answer];
  feedbackExample.textContent = item.example;
  feedbackJapanese.textContent = item.jp;
}

function speakWord() {
  if (!currentQuiz.length) return;
  const item = currentQuiz[currentIndex];
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(item.word);
  utterance.lang = 'en-US';
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

function goPrev() {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderQuestion();
  }
}

function goNext() {
  if (currentIndex < currentQuiz.length - 1) {
    currentIndex += 1;
    renderQuestion();
  }
}

function restartQuiz() {
  if (!currentSettings) return;
  currentQuiz = createQuizData(currentSettings.startNo, currentSettings.endNo, currentSettings.mode);
  currentIndex = 0;
  answers = currentQuiz.map(() => ({ selected: null, isCorrect: null }));
  renderQuestion();
}

function retryWithNewRange() {
  openMenuScreen();
}

function backToMenu() {
  openMenuScreen();
}

startBtn.addEventListener('click', startQuiz);
speakBtn.addEventListener('click', speakWord);
prevBtn.addEventListener('click', goPrev);
nextBtn.addEventListener('click', goNext);
restartBtn.addEventListener('click', restartQuiz);
resetRangeBtn.addEventListener('click', retryWithNewRange);
backMenuBtn.addEventListener('click', backToMenu);

document.addEventListener('keydown', (event) => {
  if (quizScreen.classList.contains('hidden')) return;
  if (event.key === 'ArrowLeft') goPrev();
  if (event.key === 'ArrowRight') goNext();
});


modeButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selectedMode = button.dataset.mode;
    orderModeInput.value = selectedMode;
    modeButtons.forEach(btn => btn.classList.toggle('active', btn === button));
  });
});
