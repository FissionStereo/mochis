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
  "Amo tu sonrisa porque me cambia el día.",
  "Amo tu ternura, incluso en los momentos más simples.",
  "Amo que contigo todo se siente más bonito.",
  "Amo tus ojitos y esa paz que me das.",
  "Amo cuidarte y hacerte sentir amada.",
  "Amo nuestras fotos porque guardan mi felicidad.",
  "Amo que seas tu, exactamente tu.",
  "Amo imaginar un futuro donde sigamos juntos."
];

const memories = [
  {
    image: "assets/foto-1.png",
    title: "Tu ternura",
    text:
      "Me encanta esa forma tuya de hacer que todo se sienta más suave, más bonito y más nuestro."
  },
  {
    image: "assets/foto-2.png",
    title: "Nuestra alegria",
    text:
      "A tu lado hasta una foto movida guarda algo perfecto: nosotros felices, juntos, siendo equipo."
  },
  {
    image: "assets/foto-3.png",
    title: "Tu sonrisa",
    text:
      "Tu sonrisa tiene algo que me calma y me emociona al mismo tiempo. Es de mis cosas favoritas del mundo."
  },
  {
    image: "assets/foto-4.png",
    title: "Mi lugar favorito",
    text:
      "Cuando estoy cerca de ti, todo se acomoda. No necesito demasiado si te tengo a mi lado."
  },
  {
    image: "assets/foto-5.png",
    title: "Lo nuestro",
    text:
      "Cada recuerdo contigo me confirma lo mismo: te amo muchísimo y quiero seguir construyendo momentos contigo."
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
      "Listo, amor. Desbloqueaste los recuerdos más bonitos.";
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
  const pieces = 76;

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
  const hearts = 42;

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
      gameNote.textContent = "Cada corazón tiene una razón por la que te amo.";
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
