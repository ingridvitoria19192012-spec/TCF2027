
const questions = {
  letters: [
    {q:"Qual palavra começa com a letra B?",a:["Casa","Bola","Dado"],c:1},
    {q:"Complete: CA + SA =",a:["Casa","Boca","Mala"],c:0},
    {q:"Qual é a primeira letra de ESCOLA?",a:["A","E","O"],c:1}
  ],
  numbers: [
    {q:"Quanto é 5 + 3?",a:["6","8","9"],c:1},
    {q:"Quanto é 10 - 4?",a:["5","6","7"],c:1},
    {q:"Quanto é 3 × 4?",a:["7","12","15"],c:1}
  ]
};

let currentWorld = "";
let currentQuestion = 0;
let score = 0;
let coins = 20;
let xp = 0;
let level = 1;
let answered = false;
let completed = 0;
let boughtItems = [];

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => {
    s.classList.remove("active");
  });

  const screen = document.getElementById(id);
  if (screen) screen.classList.add("active");
  window.scrollTo(0,0);
}

function startChallenge(world) {
  currentWorld = world;
  currentQuestion = 0;
  score = 0;
  showScreen("challenge");
  displayQuestion();
}

function displayQuestion() {
  const list = questions[currentWorld];
  const q = list[currentQuestion];

  answered = false;

  document.getElementById("challenge-tag").textContent =
    currentWorld === "letters" ? "MUNDO DAS LETRAS" : "MUNDO DOS NÚMEROS";

  document.getElementById("progress").textContent =
    `${currentQuestion+1}/${list.length}`;

  document.getElementById("question").textContent = q.q;

  document.getElementById("instruction").textContent =
    "Escolha a resposta correta!";

  document.getElementById("feedback").textContent = "";

  const answers = document.getElementById("answers");
  answers.innerHTML = "";

  q.a.forEach((answer,index) => {
    const button = document.createElement("button");
    button.textContent = answer;

    button.onclick = () => checkAnswer(index,button);

    answers.appendChild(button);
  });

  document.getElementById("next").classList.add("hidden");
}

function checkAnswer(index,button) {
  if(answered) return;

  answered = true;

  const q = questions[currentWorld][currentQuestion];
  const buttons = document.querySelectorAll("#answers button");

  buttons.forEach((b,i) => {
    b.disabled = true;

    if(i === q.c) b.classList.add("correct");
  });

  const feedback = document.getElementById("feedback");

  if(index === q.c) {
    score++;
    feedback.textContent = "🎉 Muito bem! Resposta correta!";
  } else {
    button.classList.add("wrong");
    feedback.textContent = "💜 Quase! A resposta certa está marcada.";
  }

  document.getElementById("next").classList.remove("hidden");
}

function nextQuestion() {
  currentQuestion++;

  if(currentQuestion < questions[currentWorld].length) {
    displayQuestion();
  } else {
    finishChallenge();
  }
}

function finishChallenge() {
  const earned = score * 10;

  coins += earned;
  xp += score * 15;
  completed++;

  level = Math.floor(xp / 100) + 1;

  updateStats();

  document.getElementById("result-text").textContent =
    `Você acertou ${score} de 3 perguntas e ganhou ${earned} moedas!`;

  showScreen("result");
}

function updateStats() {
  document.getElementById("coins").textContent = coins;
  document.getElementById("xp").textContent = xp;
  document.getElementById("level").textContent = level;

  document.getElementById("mission-one").textContent =
    `${Math.min(completed,1)}/1`;

  document.getElementById("mission-two").textContent =
    `${Math.min(coins,30)}/30`;

  document.getElementById("rank-score").textContent = xp;
}

function buyItem(name,price) {
  const message = document.getElementById("shop-message");

  if(boughtItems.includes(name)) {
    message.textContent = "Você já possui esse acessório!";
    return;
  }

  if(coins < price) {
    message.textContent = "Você ainda não tem moedas suficientes!";
    return;
  }

  coins -= price;
  boughtItems.push(name);

  updateStats();

  message.textContent = `🎀 Você comprou ${name}!`;
}

updateStats();
