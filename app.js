const PERSONAS = {
  A: {
    id: "A",
    title: "THE ECO-ARCHITECT",
    archetype: "The Maker",
    traits: ["CREATIVE TINKERER", "SYSTEMS BUILDER", "TECH INNOVATOR"],
    description:
      "You are the one who naturally brings abstract ideas to life. You love figuring out how things work, building prototypes, and designing smart solutions that make sustainability functional and exciting.",
    heroImg: "./assets/role-a-long.jpg",
    bestieImg: "./assets/role-a.jpg",
    bestieRole: "D",
    tourName: "Energy and Water Tour",
    tourImg: "./assets/Nature and Sustainability Tour Energy and Water.jpg",
    tourUrl:
      "https://www.eventbrite.sg/e/nature-and-sustainability-tour-energy-and-water-dec26-tickets-2005110920740?aff=ebdsoporgprofile",
  },
  B: {
    id: "B",
    title: "THE WILDLIFE GUARDIAN",
    archetype: "The Protector",
    traits: ["GROUND-UP RESEARCHER", "NATURE LOVER", "DETAIL-ORIENTED"],
    description:
      "You are the one who wholeheartedly connects with the natural world. You value ground-level facts, care deeply about preserving biodiversity, and notice the critical ecological details others often miss.",
    heroImg: "./assets/role-b-long.jpg",
    bestieImg: "./assets/role-b.jpg",
    bestieRole: "C",
    tourName: "Urban Biodiversity Walk",
    tourImg: "./assets/Nature & Sustainability Tour Urban Biodiversity Walk.jpg",
    tourUrl:
      "https://www.eventbrite.sg/e/nature-sustainability-tour-urban-biodiversity-walk-dec26-tickets-2005111462360?aff=ebdsoporgprofile",
  },
  C: {
    id: "C",
    title: "THE FOOD LOVER",
    archetype: "The Collaborator",
    traits: ["COMMUNITY CONNECTOR", "COLLABORATION BUILDER", "WARM PRESENCE"],
    description:
      "You are the one who naturally brings people together. Whether through shared meals, community spaces, or fostering local collaboration, you know that sustainability thrives on human connection.",
    heroImg: "./assets/role-c-long.jpg",
    bestieImg: "./assets/role-c.jpg",
    bestieRole: "B",
    tourName: "The Secret Life of Pollinators",
    tourImg: "./assets/Nature & Sustainability Tour The Secret Life of Pollinators.jpg",
    tourUrl:
      "https://www.eventbrite.sg/e/nature-sustainability-tour-the-secret-life-of-pollinators-dec26-tickets-2005111065172?aff=ebdsoporgprofile",
  },
  D: {
    id: "D",
    title: "THE CLIMATE CHANGEMAKER",
    archetype: "The Visionary",
    traits: ["MACRO THINKER", "PATTERN FINDER", "STRATEGIC PLANNER"],
    description:
      "You are the one who naturally zooms out to see the whole board. You analyse global trends, understand complex policy systems, and look for deep structural solutions to secure a sustainable future.",
    heroImg: "./assets/role-d-long.jpg",
    bestieImg: "./assets/role-d.jpg",
    bestieRole: "A",
    tourName: "Biodiversity and Ecosystems Tour",
    tourImg: "./assets/Nature and Sustainability Tour Biodiversity & Ecosystems.jpg",
    tourUrl:
      "https://www.eventbrite.sg/e/nature-sustainability-tour-biodiversity-ecosystems-dec-26-tickets-2005111015022?aff=ebdsoporgprofile",
  },
};

const QUESTIONS = [
  {
    question: "What’s your ideal way to spend a chill Saturday morning?",
    options: [
      { letter: "A", text: "Heading outdoors for a walk in nature to unwind and recharge.", role: "B" },
      { letter: "B", text: "Tinkering with a fun craft or project and letting my creative juices flow.", role: "A" },
      { letter: "C", text: "Journaling, reflecting on the week, and catching up on an insightful podcast or book.", role: "D" },
      { letter: "D", text: "Preparing a cozy homemade meal to share with people I love.", role: "C" },
    ],
  },
  {
    question: "What do you like most about starting a new project?",
    options: [
      { letter: "A", text: "Designing the master blueprint—mapping out how all the moving pieces fit into the big picture.", role: "D" },
      { letter: "B", text: "Encouraging the team - making sure that everyone is well-fed, energised and ready to collaborate", role: "C" },
      { letter: "C", text: "Making the physical or digital prototype—turning an abstract idea into something tangible.", role: "A" },
      { letter: "D", text: "Doing the preliminary fieldwork—getting out into the space, observing details, and gathering facts.", role: "B" },
    ],
  },
  {
    question: "What kind of environment helps you to think?",
    options: [
      { letter: "A", text: "A dynamic work space packed with different tools and materials.", role: "A" },
      { letter: "B", text: "A quiet nook with a cup of coffee/tea and a notebook.", role: "D" },
      { letter: "C", text: "A calming space in nature surrounded by greenery.", role: "B" },
      { letter: "D", text: "A warm communal space filled with conversation, food, and good energy.", role: "C" },
    ],
  },
  {
    question: "What is/was your favourite subject in school?",
    options: [
      { letter: "A", text: "Home Economics/Food and Consumer Education (FCE): Learning how to put together a delicious and nutritious menu", role: "C" },
      { letter: "B", text: "Biology/Geography: Understanding ecosystems, and how the physical world works.", role: "B" },
      { letter: "C", text: "History/Social Studies: Understanding how our actions affect the world around us", role: "D" },
      { letter: "D", text: "Design & Technology/Art: Hands-on creation and bringing ideas to life visually.", role: "A" },
    ],
  },
  {
    question: "What is your favourite movie genre?",
    options: [
      { letter: "A", text: "Nature Documentaries: Immersive, grounded stories showcasing hidden natural wonders.", role: "B" },
      { letter: "B", text: "Sci-Fi: Full of futuristic gadgets and cool visual effects.", role: "A" },
      { letter: "C", text: "Thrillers/Dramas: Complex narratives packed with strategy and high-stakes decisions.", role: "D" },
      { letter: "D", text: "Romantic Comedies/Reality TV: Feel-good stories centered around human connection and community.", role: "C" },
    ],
  },
  {
    question: "What's your travel style when exploring a brand-new city?",
    options: [
      { letter: "A", text: "Visiting national museums and learning the history and culture of a city.", role: "D" },
      { letter: "B", text: "Visiting bustling local markets and eating where the locals gather.", role: "C" },
      { letter: "C", text: "Hunting down hidden creative spaces and visiting modern design museums.", role: "A" },
      { letter: "D", text: "Exploring natural parks, botanical reserves, and coastal trails.", role: "B" },
    ],
  },
];

let currentIndex = 0;
const answers = new Array(QUESTIONS.length).fill(null);
let assetsPreloaded = false;
let isAdvancing = false;

function getElements() {
  return {
    screens: {
      landing: document.getElementById("screen-landing"),
      quiz: document.getElementById("screen-quiz"),
      calculating: document.getElementById("screen-calculating"),
      result: document.getElementById("screen-result"),
    },
    btnBack: document.getElementById("btn-back"),
    progressLabel: document.getElementById("progress-label"),
    progressBar: document.getElementById("progress-bar"),
    progressFill: document.getElementById("progress-fill"),
    questionText: document.getElementById("question-text"),
    optionsList: document.getElementById("options-list"),
  };
}

function showScreen(key) {
  const { screens } = getElements();
  Object.entries(screens).forEach(([name, el]) => {
    if (!el) return;
    if (name === key) {
      el.classList.add("screen--active");
      el.style.display = "flex";
    } else {
      el.classList.remove("screen--active");
      el.style.display = "none";
    }
  });
}

function preloadAllAssets() {
  if (assetsPreloaded) return;
  assetsPreloaded = true;
  const urls = new Set();
  Object.values(PERSONAS).forEach((p) => {
    urls.add(p.heroImg);
    urls.add(p.bestieImg);
    urls.add(p.tourImg);
  });
  urls.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

function renderQuestion(index) {
  const { btnBack, progressLabel, progressBar, progressFill, questionText, optionsList } = getElements();
  const q = QUESTIONS[index];
  const step = index + 1;
  const total = QUESTIONS.length;

  if (btnBack) btnBack.hidden = index === 0;
  if (progressLabel) progressLabel.textContent = `Question ${step} of ${total}`;
  if (progressBar) progressBar.setAttribute("aria-valuenow", String(step));
  if (progressFill) progressFill.style.width = `${(step / total) * 100}%`;
  if (questionText) questionText.textContent = q.question;

  if (!optionsList) return;
  optionsList.innerHTML = "";

  q.options.forEach((opt, optIdx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-card";

    const badge = document.createElement("span");
    badge.className = "option-letter";
    badge.textContent = opt.letter;

    const label = document.createElement("span");
    label.textContent = opt.text;

    btn.appendChild(badge);
    btn.appendChild(label);

    btn.addEventListener("click", () => handleSelectOption(index, opt.role, btn, optIdx));
    optionsList.appendChild(btn);
  });
}

function handleSelectOption(index, role, clickedBtn, optIdx) {
  if (isAdvancing) return;
  isAdvancing = true;

  answers[index] = role;
  if (clickedBtn) clickedBtn.blur();

  const { optionsList } = getElements();
  if (optionsList) {
    optionsList.querySelectorAll(".option-card").forEach((card, i) => {
      card.classList.toggle("is-selected", i === optIdx);
    });
  }

  setTimeout(() => {
    if (index < QUESTIONS.length - 1) {
      currentIndex = index + 1;
      renderQuestion(currentIndex);
      isAdvancing = false;
    } else {
      startCalculating();
    }
  }, 220);
}

function calculateWinner() {
  const scores = { A: 0, B: 0, C: 0, D: 0 };
  answers.forEach((role) => {
    if (role && scores[role] !== undefined) {
      scores[role] += 1;
    }
  });

  const maxScore = Math.max(scores.A, scores.B, scores.C, scores.D);
  const topRoles = Object.keys(scores).filter((role) => scores[role] === maxScore);

  if (topRoles.length === 1) {
    return topRoles[0];
  }

  const q1Role = answers[0];
  if (q1Role && topRoles.includes(q1Role)) {
    return q1Role;
  }
  return q1Role || topRoles[0];
}

function startCalculating() {
  showScreen("calculating");
  const winnerRole = calculateWinner();
  populateResult(winnerRole);

  setTimeout(() => {
    showScreen("result");
    isAdvancing = false;
  }, 1500);
}

function populateResult(roleId) {
  const hero = PERSONAS[roleId];
  const bestie = PERSONAS[hero.bestieRole];

  const heroImgEl = document.getElementById("result-hero-img");
  if (heroImgEl) {
    heroImgEl.src = hero.heroImg;
    heroImgEl.alt = `${hero.title} illustration`;
  }

  const titleEl = document.getElementById("result-title");
  if (titleEl) titleEl.textContent = hero.title;

  const archEl = document.getElementById("result-archetype");
  if (archEl) archEl.textContent = hero.archetype;

  const traitsEl = document.getElementById("result-traits");
  if (traitsEl) {
    traitsEl.innerHTML = "";
    hero.traits.forEach((trait) => {
      const pill = document.createElement("span");
      pill.className = "trait-pill";
      pill.textContent = trait;
      traitsEl.appendChild(pill);
    });
  }

  const descEl = document.getElementById("result-description");
  if (descEl) descEl.textContent = hero.description;

  const bestieImgEl = document.getElementById("result-bestie-img");
  if (bestieImgEl) {
    bestieImgEl.src = bestie.bestieImg;
    bestieImgEl.alt = `${bestie.title} illustration`;
  }

  const bestieNameEl = document.getElementById("result-bestie-name");
  if (bestieNameEl) bestieNameEl.textContent = formatDisplayName(bestie.title);

  const tourImgEl = document.getElementById("result-tour-img");
  if (tourImgEl) {
    tourImgEl.src = hero.tourImg;
    tourImgEl.alt = hero.tourName;
  }

  const tourNameEl = document.getElementById("result-tour-name");
  if (tourNameEl) tourNameEl.textContent = hero.tourName;

  const tourLinkEl = document.getElementById("result-tour-link");
  if (tourLinkEl) tourLinkEl.href = hero.tourUrl;
}

function formatDisplayName(allCapsTitle) {
  return allCapsTitle
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

document.addEventListener("click", (event) => {
  if (event.target.closest("#btn-start")) {
    event.preventDefault();
    currentIndex = 0;
    answers.fill(null);
    isAdvancing = false;
    renderQuestion(0);
    showScreen("quiz");
    preloadAllAssets();
    return;
  }

  if (event.target.closest("#btn-back")) {
    event.preventDefault();
    if (isAdvancing || currentIndex === 0) return;
    currentIndex -= 1;
    renderQuestion(currentIndex);
  }
});