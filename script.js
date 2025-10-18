// ----- Perguntas (usei as suas, corrigi alguns textos) -----
const questions = [

  {
    question: "Qual tag é usada para criar um link em HTML?",
    answers: [
      { id: 1, text: "<link>", correct: false },
      { id: 2, text: "<href>", correct: false },
      { id: 3, text: "<a>", correct: true },
      { id: 4, text: "<url>", correct: false },
    ],
  },
  {
    question: "Qual atributo define o texto alternativo em uma imagem?",
    answers: [
      { id: 1, text: "title", correct: false },
      { id: 2, text: "alt", correct: true },
      { id: 3, text: "src", correct: false },
      { id: 4, text: "desc", correct: false },
    ],
  },
  {
    question: "Qual tag é usada para criar o corpo de uma tabela?",
    answers: [
      { id: 1, text: "<table>", correct: false },
      { id: 2, text: "<tbody>", correct: true },
      { id: 3, text: "<section>", correct: false },
      { id: 4, text: "<main>", correct: false },
    ],
  },
  {
    question: "Qual tag define o maior título em HTML?",
    answers: [
      { id: 1, text: "<heading>", correct: false },
      { id: 2, text: "<h1>", correct: true },
      { id: 3, text: "<title>", correct: false },
      { id: 4, text: "<header>", correct: false },
    ],
  },
  {
    question: "Qual atributo é usado para abrir um link em nova aba?",
    answers: [
      { id: 1, text: "target='_self'", correct: false },
      { id: 2, text: "window='new'", correct: false },
      { id: 3, text: "target='_blank'", correct: true },
      { id: 4, text: "newtab='true'", correct: false },
    ],
  },
  {
    question: "Qual elemento HTML é usado para inserir JavaScript?",
    answers: [
      { id: 1, text: "<js>", correct: false },
      { id: 2, text: "<javascript>", correct: false },
      { id: 3, text: "<code>", correct: false },
      { id: 4, text: "<script>", correct: true },
    ],
  },
  {
    question: "Qual propriedade CSS muda a cor do texto?",
    answers: [
      { id: 1, text: "font-color", correct: false },
      { id: 2, text: "text-style", correct: false },
      { id: 3, text: "color", correct: true },
      { id: 4, text: "background-color", correct: false },
    ],
  },
  {
    question: "Como aplicar um arquivo CSS externo a um HTML?",
    answers: [
      { id: 1, text: "<style src='style.css'>", correct: false },
      { id: 2, text: "<css>style.css</css>", correct: false },
      { id: 3, text: "<link rel='stylesheet' href='style.css'>", correct: true },
      { id: 4, text: "<stylesheet>", correct: false },
    ],
  },
  {
    question: "Qual propriedade define o tamanho da fonte?",
    answers: [
      { id: 1, text: "font-style", correct: false },
      { id: 2, text: "font-size", correct: true },
      { id: 3, text: "text-size", correct: false },
      { id: 4, text: "size", correct: false },
    ],
  },
  {
    question: "Qual propriedade adiciona uma sombra em um texto?",
    answers: [
      { id: 1, text: "text-decoration", correct: false },
      { id: 2, text: "text-shadow", correct: true },
      { id: 3, text: "box-shadow", correct: false },
      { id: 4, text: "shadow-text", correct: false },
    ],
  },
  {
    question: "Qual unidade é relativa ao tamanho da tela?",
    answers: [
      { id: 1, text: "px", correct: false },
      { id: 2, text: "cm", correct: false },
      { id: 3, text: "vh e vw", correct: true },
      { id: 4, text: "pt", correct: false },
    ],
  },
  {
    question: "Qual propriedade controla o espaçamento interno de um elemento?",
    answers: [
      { id: 1, text: "margin", correct: false },
      { id: 2, text: "padding", correct: true },
      { id: 3, text: "spacing", correct: false },
      { id: 4, text: "border", correct: false },
    ],
  },
  {
    question: "Como declarar uma variável em JavaScript?",
    answers: [
      { id: 1, text: "variable x;", correct: false },
      { id: 2, text: "let x;", correct: true },
      { id: 3, text: "v x;", correct: false },
      { id: 4, text: "dim x;", correct: false },
    ],
  },
  {
    question: "Qual função exibe uma mensagem em um alerta na tela?",
    answers: [
      { id: 1, text: "alert()", correct: true },
      { id: 2, text: "print()", correct: false },
      { id: 3, text: "console()", correct: false },
      { id: 4, text: "display()", correct: false },
    ],
  },
  {
    question: "Qual operador compara valor e tipo de dado?",
    answers: [
      { id: 1, text: "==", correct: false },
      { id: 2, text: "=", correct: false },
      { id: 3, text: "===", correct: true },
      { id: 4, text: "!=", correct: false },
    ],
  },
  {
    question: "Como acessar um elemento pelo ID em JS?",
    answers: [
      { id: 1, text: "document.querySelector('#id')", correct: true },
      { id: 2, text: "get.id()", correct: false },
      { id: 3, text: "findElement()", correct: false },
      { id: 4, text: "document.Id()", correct: false },
    ],
  },
  {
    question: "Qual evento é disparado ao clicar em um botão?",
    answers: [
      { id: 1, text: "onhover", correct: false },
      { id: 2, text: "onload", correct: false },
      { id: 3, text: "onclick", correct: true },
      { id: 4, text: "onsubmit", correct: false },
    ],
  },
  {
    question: "O que significa DOM em JavaScript?",
    answers: [
      { id: 1, text: "Document Object Model", correct: true },
      { id: 2, text: "Data Object Mode", correct: false },
      { id: 3, text: "Dynamic Output Management", correct: false },
      { id: 4, text: "Document Output Model", correct: false },
    ],
  },
  {
    question: "Qual símbolo é usado para comentários de linha única em JavaScript?",
    answers: [
      { id: 1, text: "//", correct: true },
      { id: 2, text: "/* */", correct: false },
      { id: 3, text: "<!-- -->", correct: false },
      { id: 4, text: "**", correct: false },
    ],
  },
  {
    question: "Qual palavra-chave interrompe um loop em JS?",
    answers: [
      { id: 1, text: "exit", correct: false },
      { id: 2, text: "break", correct: true },
      { id: 3, text: "stop", correct: false },
      { id: 4, text: "cancel", correct: false },
    ],
  },
];

// ---- Elementos DOM ----
const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const usernameInput = document.getElementById("username");

const quizScreen = document.getElementById("quiz-screen");
const questionEl = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const quitBtn = document.getElementById("quit-btn");
const currentEl = document.getElementById("current");
const totalEl = document.getElementById("total");
const playerNameEl = document.getElementById("player-name");

const resultScreen = document.getElementById("result-screen");
const resultPlayer = document.getElementById("result-player");
const correctCountEl = document.getElementById("correct-count");
const wrongCountEl = document.getElementById("wrong-count");
const percentEl = document.getElementById("percent");
const performanceMessageEl = document.getElementById("performance-message");
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");
const chartCanvas = document.getElementById("result-chart");

let currentQuestionIndex = 0;
let score = 0;
let playerName = "";
let resultChart = null;

totalEl.textContent = questions.length;

// ---- Funções ----
function startQuiz() {
  playerName = usernameInput.value.trim() || "Anônimo";
  playerNameEl.textContent = playerName;
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.disabled = true;
  nextBtn.textContent = "Próxima";
  renderQuestion();
}

function renderQuestion() {
  resetState();
  const q = questions[currentQuestionIndex];
  questionEl.textContent = q.question;
  currentEl.textContent = currentQuestionIndex + 1;

  q.answers.forEach((ans) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.type = "button";
    btn.textContent = ans.text;
    btn.dataset.id = ans.id;
    btn.dataset.correct = ans.correct ? "true" : "false";
    btn.setAttribute("role", "listitem");

    // clique
    btn.addEventListener("click", (e) => handleAnswerSelection(e.currentTarget));

    answerButtons.appendChild(btn);
  });

  // se for última questão trocar texto
  if (currentQuestionIndex === questions.length - 1) {
    nextBtn.textContent = "Finalizar";
  } else {
    nextBtn.textContent = "Próxima";
  }
  nextBtn.disabled = true;
}

function resetState() {
  // limpar alternativas
  while (answerButtons.firstChild) answerButtons.removeChild(answerButtons.firstChild);
}

function handleAnswerSelection(button) {
  const isCorrect = button.dataset.correct === "true";

  // marca seleção
  if (isCorrect) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("incorrect");
    // mostra qual é a correta
    const children = Array.from(answerButtons.children);
    const correctBtn = children.find((b) => b.dataset.correct === "true");
    if (correctBtn) correctBtn.classList.add("correct");
  }

  // desabilita todas
  Array.from(answerButtons.children).forEach((b) => {
    b.classList.add("disabled");
    b.disabled = true;
  });

  // anima pequena para feedback
  button.animate([{ transform: "scale(1.0)" }, { transform: "scale(1.02)" }, { transform: "scale(1.0)" }], {
    duration: 220,
    easing: "ease-out",
  });

  nextBtn.disabled = false;
}

function handleNext() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  resultPlayer.textContent = playerName;
  correctCountEl.textContent = score;
  const wrong = questions.length - score;
  wrongCountEl.textContent = wrong;
  const percent = Math.round((score / questions.length) * 100);
  percentEl.textContent = percent + "%";

  // mensagem de desempenho
  performanceMessageEl.className = "performance message";
  if (percent >= 80) {
    performanceMessageEl.textContent = "Excelente!";
    performanceMessageEl.classList.add("excellent");
  } else if (percent >= 50) {
    performanceMessageEl.textContent = "Bom desempenho";
    performanceMessageEl.classList.add("good");
  } else {
    performanceMessageEl.textContent = "Precisa melhorar";
    performanceMessageEl.classList.add("bad");
  }

  // desenha gráfico (doughnut)
  drawChart(score, wrong);
}

// desenha ou atualiza gráfico
function drawChart(correct, wrong) {
  if (resultChart) resultChart.destroy();
  const ctx = chartCanvas.getContext("2d");
  resultChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Acertos", "Erros"],
      datasets: [
        {
          data: [correct, wrong],
          backgroundColor: ["#16a34a", "#ef4444"],
          hoverOffset: 8,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom", labels: { color: "#eaf6ff" } },
      },
    },
  });
}

// reiniciar para começo com nome mantido
function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  usernameInput.value = playerName; // mantém o nome para rapidez
  startScreen.classList.remove("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
}

// voltar ao início (limpa nome)
function goHome() {
  usernameInput.value = "";
  startScreen.classList.remove("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  playerNameEl.textContent = "";
  if (resultChart) resultChart.destroy();
}

// ---- eventos ----
startBtn.addEventListener("click", () => {
  if (usernameInput.value.trim() === "") {
    // se estiver vazio, permite mas avisa visualmente
    usernameInput.focus();
    usernameInput.animate([{ boxShadow: "0 0 0 rgba(255,255,255,0)" }, { boxShadow: "0 6px 18px rgba(255,100,100,0.12)" }], { duration: 380 });
    return;
  }
  startQuiz();
});

nextBtn.addEventListener("click", () => {
  handleNext();
});

quitBtn.addEventListener("click", () => {
  // confirmação simples
  if (confirm("Deseja realmente sair do quiz? Progresso será perdido.")) {
    goHome();
  }
});

restartBtn.addEventListener("click", () => {
  restartQuiz();
});
homeBtn.addEventListener("click", () => {
  goHome();
});

// permite Enter para iniciar
usernameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") startBtn.click();
});

// acessibilidade: pular para próximo com tecla N após escolher
document.addEventListener("keydown", (e) => {
  if (!quizScreen.classList.contains("hidden") && !nextBtn.disabled && (e.key === "n" || e.key === "N")) {
    nextBtn.click();
  }
});
