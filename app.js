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
let currentResultRole = null;
let isAdvancing = false;

function getElements() {
  return {
    screens: {
      landing: document.getElementById("screen-landing"),
      quiz: document.getElementById("screen-quiz"),
      calculating: document.getElementById("screen-calculating"),
      result: document.getElementById("screen-result"),
    },
    btnStart: document.getElementById("btn-start"),
    btnBack: document.getElementById("btn-back"),
    btnSaveCard: document.getElementById("btn-save-card"),
    saveStatus: document.getElementById("save-status"),
    progressLabel: document.getElementById("progress-label"),
    progressBar: document.getElementById("progress-bar"),
    progressFill: document.getElementById("progress-fill"),
    questionText: document.getElementById("question-text"),
    optionsList: document.getElementById("options-list"),
  };
}

function showScreen(key) {
  const { screens } = getElements();
  Object.values(screens).forEach((el) => {
    if (el) el.classList.remove("screen--active");
  });
  if (screens[key]) {
    screens[key].classList.add("screen--active");
  }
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
    if (answers[index] === opt.role) {
      btn.classList.add("is-selected");
    }

    const badge = document.createElement("span");
    badge.className = "option-letter";
    badge.textContent = opt.letter;

    const label = document.createElement("span");
    label.textContent = opt.text;

    btn.appendChild(badge);
    btn.appendChild(label);

    btn.addEventListener("click", () => handleSelectOption(index, opt.role, optIdx));
    optionsList.appendChild(btn);
  });
}

function handleSelectOption(index, role, optIdx) {
  if (isAdvancing) return;
  isAdvancing = true;

  answers[index] = role;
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
  currentResultRole = winnerRole;
  populateResult(winnerRole);

  setTimeout(() => {
    showScreen("result");
    isAdvancing = false;
  }, 1500);
}

function populateResult(roleId) {
  const { saveStatus } = getElements();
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

  if (saveStatus) saveStatus.textContent = "";
}

function formatDisplayName(allCapsTitle) {
  return allCapsTitle
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawCoverImage(ctx, img, x, y, w, h, offsetYRatio = 0.5) {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = (img.height - sh) * offsetYRatio;
  }

  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 6) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  let linesDrawn = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line !== "") {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
      linesDrawn += 1;
      if (linesDrawn >= maxLines) return currentY;
    } else {
      line = testLine;
    }
  }
  if (line && linesDrawn < maxLines) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

async function generate9x16ShareCard() {
  const { btnSaveCard, saveStatus } = getElements();
  if (!currentResultRole) return;
  if (btnSaveCard) btnSaveCard.disabled = true;
  if (saveStatus) saveStatus.textContent = "Creating your 9:16 card...";

  try {
    const hero = PERSONAS[currentResultRole];
    const bestie = PERSONAS[hero.bestieRole];

    const [heroImg, bestieImg, tourImg] = await Promise.all([
      loadImage(hero.heroImg),
      loadImage(bestie.bestieImg),
      loadImage(hero.tourImg),
    ]);

    const W = 1080;
    const H = 1920;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, "#f5efe4");
    bgGrad.addColorStop(0.55, "#e8f0ec");
    bgGrad.addColorStop(1, "#f2dfd2");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const pad = 54;
    const cardX = pad;
    const cardY = 64;
    const cardW = W - pad * 2;
    const cardH = 1130;

    ctx.fillStyle = "#f9f6f0";
    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 44);
    ctx.fill();

    const bannerPad = 26;
    const bannerW = cardW - bannerPad * 2;
    const bannerH = (bannerW * 9) / 16;
    const bannerX = cardX + bannerPad;
    const bannerY = cardY + bannerPad;

    ctx.save();
    drawRoundedRect(ctx, bannerX, bannerY, bannerW, bannerH, 30);
    ctx.clip();
    drawCoverImage(ctx, heroImg, bannerX, bannerY, bannerW, bannerH, 0.5);
    ctx.restore();

    const textX = bannerX + 10;
    let cursorY = bannerY + bannerH + 54;

    ctx.fillStyle = "#27302c";
    ctx.font = "800 54px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.fillText(hero.title, textX, cursorY);
    cursorY += 44;

    ctx.fillStyle = "#4e5d56";
    ctx.font = "italic 600 34px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.fillText(hero.archetype, textX, cursorY);
    cursorY += 52;

    let pillX = textX;
    ctx.font = "700 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    hero.traits.forEach((trait) => {
      const tw = ctx.measureText(trait).width + 36;
      ctx.fillStyle = "#dfeae4";
      drawRoundedRect(ctx, pillX, cursorY - 28, tw, 44, 22);
      ctx.fill();

      ctx.fillStyle = "#27302c";
      ctx.fillText(trait, pillX + 18, cursorY + 2);
      pillX += tw + 14;
    });
    cursorY += 56;

    ctx.fillStyle = "#4e5d56";
    ctx.font = "400 31px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    wrapText(ctx, hero.description, textX, cursorY, bannerW - 20, 44, 6);

    const splitY = cardY + cardH + 32;
    const splitH = H - splitY - 64;
    const gap = 28;
    const halfW = (cardW - gap) / 2;

    ctx.fillStyle = "#f9f6f0";
    drawRoundedRect(ctx, cardX, splitY, halfW, splitH, 40);
    ctx.fill();

    ctx.fillStyle = "#6f7d76";
    ctx.font = "800 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.fillText("YOUR ECO BESTIE", cardX + 24, splitY + 42);

    const sqSize = halfW - 48;
    const sqY = splitY + 62;
    ctx.save();
    drawRoundedRect(ctx, cardX + 24, sqY, sqSize, sqSize, 26);
    ctx.clip();
    drawCoverImage(ctx, bestieImg, cardX + 24, sqY, sqSize, sqSize, 0.22);
    ctx.restore();

    ctx.fillStyle = "#27302c";
    ctx.font = "700 30px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    wrapText(ctx, formatDisplayName(bestie.title), cardX + 24, sqY + sqSize + 42, sqSize, 36, 2);

    const rightX = cardX + halfW + gap;
    ctx.fillStyle = "#f9f6f0";
    drawRoundedRect(ctx, rightX, splitY, halfW, splitH, 40);
    ctx.fill();

    ctx.fillStyle = "#6f7d76";
    ctx.font = "800 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.fillText("YOUR RECOMMENDED FREE TOUR", rightX + 24, splitY + 42);

    ctx.save();
    drawRoundedRect(ctx, rightX + 24, sqY, sqSize, sqSize, 26);
    ctx.clip();
    drawCoverImage(ctx, tourImg, rightX + 24, sqY, sqSize, sqSize, 0.5);
    ctx.restore();

    ctx.fillStyle = "#27302c";
    ctx.font = "700 30px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    wrapText(ctx, hero.tourName, rightX + 24, sqY + sqSize + 42, sqSize, 36, 2);

    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `sustainability-hero-${hero.id.toLowerCase()}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (saveStatus) saveStatus.textContent = "Saved! Check your downloads or photos.";
  } catch (err) {
    if (saveStatus) saveStatus.textContent = "Could not export image. Ensure assets are served over HTTP/HTTPS.";
  } finally {
    if (btnSaveCard) btnSaveCard.disabled = false;
  }
}

document.addEventListener("click", (event) => {
  const startBtn = event.target.closest("#btn-start");
  if (startBtn) {
    preloadAllAssets();
    currentIndex = 0;
    answers.fill(null);
    isAdvancing = false;
    renderQuestion(0);
    showScreen("quiz");
    return;
  }

  const backBtn = event.target.closest("#btn-back");
  if (backBtn) {
    if (isAdvancing || currentIndex === 0) return;
    currentIndex -= 1;
    renderQuestion(currentIndex);
    return;
  }

  const saveBtn = event.target.closest("#btn-save-card");
  if (saveBtn) {
    generate9x16ShareCard();
  }
});