const menuToggle = document.querySelector(".menu-toggle");
const navlinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navlinks.classList.toggle("open");
});

navlinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navlinks.classList.remove("open");
  });
});

const questions = [
  {
    q: "What's your ideal morning?",
    a: [
      ["Slow and peaceful", "latte"],
      ["Let's get things done", "espresso"],
      ["Chill with some music", "cold"],
      ["Something refreshing", "matcha"],
    ],
  },
  {
    q: "Pick a flavour profile.",
    a: [
      ["A cosy reading corner", "latte"],
      ["A busy city morning", "espresso"],
      ["A sunny afternoon", "cold"],
      ["A peaceful garden", "matcha"],
    ],
  },
  {
    q: "What's your energy today?",
    a: [
      ["Soft and relaxed", "latte"],
      ["Focused and ambitious", "espresso"],
      ["Laid-back and easygoing", "cold"],
      ["Calm and balanced", "matcha"],
    ],
  },
  {
    q: "Pick a little treat.",
    a: [
      ["Vanilla cake", "latte"],
      ["Dark chocolate", "espresso"],
      ["Ice cream", "cold"],
      ["A fresh fruit bowl", "matcha"],
    ],
  },
];

const results = {
  latte: {
    name: "The Comfort Seeker",
    drink: "Vanilla Oat Latte",
    description:
      "You love the little things. Comfort, warmth and a familiar favourite. Your coffee should feel like a warm blanket.",
  },
  espresso: {
    name: "The Ambitious Achiever",
    drink: "Classic Espresso",
    description:
      "You are driven and focused. You want your coffee to fuel your day and keep you energized.",
  },
  cold: {
    name: "The Refreshing Soul",
    drink: "Classic Cold Brew",
    description:
      "You prefer something cool and invigorating. Your coffee should be a breath of fresh air.",
  },
  matcha: {
    name: "The Mindful Meditator",
    drink: "Iced Matcha Latte",
    description:
      "You value mindfulness and tranquility. Your coffee should be a moment of peace in your day.",
  },
};

let currentQuestion = 0;
let scores = {
  latte: 0,
  espresso: 0,
  cold: 0,
  matcha: 0,
};

const startQuiz = document.getElementById("startQuiz");
const quizArea = document.getElementById("quizArea");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const quizResult = document.getElementById("quizResult");
const quizStep = document.getElementById("quizStep");
const progress = document.getElementById("progress");
const restartQuiz = document.getElementById("restartQuiz");

startQuiz.addEventListener("click", () => {
  startQuiz.classList.add("hidden");
  quizArea.classList.remove("hidden");
  currentQuestion = 0;

  scores = {
    latte: 0,
    espresso: 0,
    cold: 0,
    matcha: 0,
  };
  showQuestion();
});

function showQuestion() {
  const data = questions[currentQuestion];
  quizStep.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  progress.style.width = `${(currentQuestion / questions.length) * 100}%`;

  questionElement.textContent = data.q;
  answersElement.innerHTML = "";
  data.a.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;
    button.addEventListener("click", () => {
      scores[answer[1]]++;
      currentQuestion++;
      if (currentQuestion < questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    });
    answersElement.appendChild(button);
  });
}

function showResult() {
  const winner = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b,
  );
  const result = results[winner];

  questionElement.textContent = "Your coffee personality is...";

  answersElement.classList.add("hidden");
  quizResult.classList.remove("hidden");
  restartQuiz.classList.remove("hidden");
  quizResult.innerHTML = `
    <h3>${result.name}</h3>
    <p>Your perfect match: <strong>${result.drink}</strong></p>
    <p>${result.description}</p>
  `;
}

restartQuiz.addEventListener("click", () => {
  currentQuestion = 0;
  scores = {
    latte: 0,
    espresso: 0,
    cold: 0,
    matcha: 0,
  };

  answersElement.classList.remove("hidden");
  quizResult.classList.add("hidden");
  restartQuiz.classList.add("hidden");

  showQuestion();
});

const selections = {
  coffee: "Latte",
  milk: "Oat Milk",
  sweetness: "Little Sweetness",
};

document.querySelectorAll(".option-buttons").forEach((group) => {
  group.querySelectorAll(".option").forEach((button) => {
    button.addEventListener("click", () => {
      const category = group.dataset.group;
      group.querySelectorAll(".option").forEach((item) => {
        item.classList.remove("selected");
      });
      button.classList.add("active");
      selections[category] = button.dataset.value;

      updateBrew();
    });
  });
});

function updateBrew() {
  const name = `${selections.milk} ${selections.coffee}`;

  document.getElementById("brewName").textContent = name;
  document.getElementById("previewName").textContent = name;

  const colors = {
    Latte: "#a87951",
    Espresso: "#422619",
    "Cold Brew": "#68412e",
  };

  document.getElementById("cupliquid").style.backgroundColor =
    colors[selections.coffee];
}

document.getElementById("createBrew").addEventListener("click", () => {
  const message = document.getElementById("brewMessage");

  message.textContent = `Your custom brew, ${selections.coffee} ${selections.milk.toLowerCase()} and ${selections.sweetness.toLowerCase()} s ready in spirit. That's your signature brew! ☕`;
});

updateBrew();
