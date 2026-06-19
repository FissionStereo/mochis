const screens = document.querySelectorAll(".screen");
const heartBoard = document.querySelector("#heartBoard");
const heartTarget = document.querySelector("#heartTarget");
const heartCount = document.querySelector("#heartCount");
const progressFill = document.querySelector("#progressFill");
const gameNote = document.querySelector("#gameNote");
const openMemories = document.querySelector("#openMemories");
const openFinal = document.querySelector("#openFinal");
const quizResult = document.querySelector("#quizResult");
const memoryImage = document.querySelector("#memoryImage");
const memoryStep = document.querySelector("#memoryStep");
const memoryTitle = document.querySelector("#memoryTitle");
const memoryText = document.querySelector("#memoryText");
const memoryDots = document.querySelector("#memoryDots");
const loveBg = document.querySelector("#loveBg");

const totalHearts = 8;
let collectedHearts = 0;
let currentMemory = 0;

const loveNotes = [
  "Este corazoncito dice que eres mi persona favorita.",
  "Me encanta cuando te tengo cerquita, todo se siente más bonito.",
  "Tus ojitos tienen esa magia que me arregla cualquier día.",
  "Quiero cuidarte bonito y hacerte sentir amada siempre.",
  "Eres mi calma, mi sonrisa y mi lugar seguro.",
  "Gracias por existir así de linda en mi vida.",
  "Mi corazón te escoge a ti sin pensarlo dos veces.",
  "Te amo muchísimo, mi mochi preciosa."
];

const memories = [
  {
    image: "assets/foto-1.png",
    title: "Razón 1",
    text: "Amo cuando silbas al dormir."
  },
  {
    image: "assets/foto-2.png",
    title: "Razón 2",
    text: "Amo cuando reniegas porque piensas que no te amo."
  },
  {
    image: "assets/foto-3.png",
    title: "Razón 3",
    text: "Amo besarte las manos y tenerte conmigo."
  },
  {
    image: "assets/foto-4.png",
    title: "Razón 4",
    text:
      "Amo que cada recuerdo contigo me confirma lo mismo: te amo muchísimo y quiero seguir construyendo momentos contigo."
  },
  {
    image: "assets/foto-5.png",
    title: "Razón 5",
    text: "Te amo porque para eso nací, para amarte por siempre."
  }
];

function showScreen(name) {
  screens.forEach((screen) => {
    screen.classList.toggle("is-active", screen.dataset.screen === name);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (name === "final") {
    makeConfetti();
  }
}

function moveHeart() {
  const board = heartBoard.getBoundingClientRect();
  const target = heartTarget.getBoundingClientRect();
  const maxX = Math.max(board.width - target.width - 18, 0);
  const maxY = Math.max(board.height - target.height - 18, 0);
  const nextX = 9 + Math.random() * maxX;
  const nextY = 9 + Math.random() * maxY;

  heartTarget.style.left = `${nextX}px`;
  heartTarget.style.top = `${nextY}px`;
}

function popHeart(x, y) {
  const labels = ["+ amor", "+ besito", "+ te amo"];

  labels.forEach((label, index) => {
    const pop = document.createElement("span");
    pop.className = "pop-heart";
    pop.textContent = label;
    pop.style.left = `${x + index * 14}px`;
    pop.style.top = `${y - index * 10}px`;
    pop.style.animationDelay = `${index * 70}ms`;
    heartBoard.appendChild(pop);
    pop.addEventListener("animationend", () => pop.remove());
  });
}

function collectHeart(event) {
  if (collectedHearts >= totalHearts) {
    return;
  }

  collectedHearts += 1;
  heartCount.textContent = collectedHearts;
  progressFill.style.width = `${(collectedHearts / totalHearts) * 100}%`;
  gameNote.textContent = loveNotes[collectedHearts - 1];

  const boardBox = heartBoard.getBoundingClientRect();
  popHeart(event.clientX - boardBox.left, event.clientY - boardBox.top);
  heartBoard.animate(
    [
      { transform: "translateY(-6px) rotate(0deg)" },
      { transform: "translateY(-6px) rotate(-0.5deg)" },
      { transform: "translateY(-6px) rotate(0.5deg)" },
      { transform: "translateY(-6px) rotate(0deg)" }
    ],
    { duration: 280, easing: "ease-out" }
  );

  if (collectedHearts === totalHearts) {
    heartTarget.classList.add("hidden");
    openMemories.classList.remove("hidden");
    gameNote.textContent =
      "Listo, mi amor. Te dejé más cositas lindas para ti.";
    return;
  }

  moveHeart();
}

function renderMemory() {
  const memory = memories[currentMemory];
  memoryImage.src = memory.image;
  memoryImage.alt = `Recuerdo ${currentMemory + 1} de nosotros`;
  memoryStep.textContent = `Recuerdo ${currentMemory + 1} de ${memories.length}`;
  memoryTitle.textContent = memory.title;
  memoryText.textContent = memory.text;

  [...memoryDots.children].forEach((dot, index) => {
    dot.classList.toggle("is-active", index === currentMemory);
  });
}

function changeMemory(direction) {
  currentMemory =
    (currentMemory + direction + memories.length) % memories.length;
  renderMemory();
}

function buildMemoryDots() {
  memoryDots.innerHTML = "";

  memories.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ver recuerdo ${index + 1}`);
    dot.addEventListener("click", () => {
      currentMemory = index;
      renderMemory();
    });
    memoryDots.appendChild(dot);
  });
}

function handleQuiz(button) {
  document.querySelectorAll("[data-answer]").forEach((option) => {
    option.classList.toggle("is-picked", option === button);
  });

  const responses = {
    small: "Sí, mucho... pero esa palabra todavía se queda chiquita.",
    big: "Exacto: muchísimo, todos los días y en todas las versiones.",
    forever:
      "Esa es la respuesta más cercana: te amo más de lo que cabe en esta página."
  };

  quizResult.textContent = responses[button.dataset.answer];
  openFinal.classList.remove("hidden");
}

function makeConfetti() {
  const pieces = 34;

  for (let index = 0; index < pieces; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = index % 3 === 0 ? "\u2665" : "\u2726";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.animationDelay = `${Math.random() * 1300}ms`;
    piece.style.color =
      index % 4 === 0 ? "#b92d73" : index % 2 === 0 ? "#e84470" : "#21a7a1";
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

function buildFloatingHearts() {
  if (!loveBg) {
    return;
  }

  const colors = ["#e84470", "#b92d73", "#ff795d", "#21a7a1", "#f5b84b"];
  const hearts = window.matchMedia("(max-width: 700px)").matches ? 10 : 16;

  loveBg.innerHTML = "";

  for (let index = 0; index < hearts; index += 1) {
    const heart = document.createElement("span");
    heart.textContent = index % 5 === 0 ? "\u2661" : "\u2665";
    heart.style.setProperty("--x", `${Math.random() * 100}vw`);
    heart.style.setProperty("--size", `${18 + Math.random() * 34}px`);
    heart.style.setProperty("--dur", `${9 + Math.random() * 12}s`);
    heart.style.setProperty("--delay", `${Math.random() * -18}s`);
    heart.style.setProperty("--drift", `${-70 + Math.random() * 140}px`);
    heart.style.setProperty("--color", colors[index % colors.length]);
    loveBg.appendChild(heart);
  }
}

document.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]");
  const answer = event.target.closest("[data-answer]");

  if (answer) {
    handleQuiz(answer);
    return;
  }

  if (!action) {
    return;
  }

  const actions = {
    start: () => {
      showScreen("game");
      moveHeart();
    },
    memories: () => showScreen("memories"),
    "prev-memory": () => changeMemory(-1),
    "next-memory": () => changeMemory(1),
    quiz: () => showScreen("quiz"),
    final: () => showScreen("final"),
    restart: () => {
      collectedHearts = 0;
      currentMemory = 0;
      heartCount.textContent = "0";
      progressFill.style.width = "0%";
      gameNote.textContent = "Un mensajito bonito pa ti, mi amor.";
      heartTarget.classList.remove("hidden");
      openMemories.classList.add("hidden");
      openFinal.classList.add("hidden");
      quizResult.textContent =
        "Elige una respuesta. Pista: todas se quedan cortas.";
      document.querySelectorAll("[data-answer]").forEach((option) => {
        option.classList.remove("is-picked");
      });
      renderMemory();
      showScreen("intro");
    }
  };

  actions[action.dataset.action]?.();
});

heartTarget.addEventListener("click", collectHeart);
buildFloatingHearts();
buildMemoryDots();
renderMemory();
