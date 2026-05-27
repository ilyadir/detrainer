const state = {
  pool: [],
  current: null,
  completed: new Set(JSON.parse(localStorage.getItem("de_completed") || "[]")),
  shown: new Set(JSON.parse(localStorage.getItem("de_shown") || "[]")),
};

const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const sourceEl = document.getElementById("source");
const topicFilterEl = document.getElementById("topicFilter");

function save() {
  localStorage.setItem("de_completed", JSON.stringify([...state.completed]));
  localStorage.setItem("de_shown", JSON.stringify([...state.shown]));
}

function updateStats() {
  const total = QUESTIONS.length;
  const completed = state.completed.size;
  const shown = state.shown.size;
  document.getElementById("completedCount").textContent = completed;
  document.getElementById("totalCount").textContent = total;
  document.getElementById("coverage").textContent = `${Math.round((shown / total) * 100)}%`;
  document.getElementById("retention").textContent = `${Math.round((completed / total) * 100)}%`;
}

function populateTopics() {
  const topics = ["Все", ...new Set(QUESTIONS.map((q) => q.topic))];
  topicFilterEl.innerHTML = topics.map((t) => `<option value="${t}">${t}</option>`).join("");
}

function refillPool() {
  const topic = topicFilterEl.value;
  state.pool = QUESTIONS.filter((q) => topic === "Все" || q.topic === topic);
}

function renderCard(card) {
  state.current = card;
  state.shown.add(card.id);
  questionEl.textContent = card.question;
  answerEl.textContent = card.answer;
  answerEl.classList.add("blurred");
  sourceEl.innerHTML = `Источник: <a href="${card.source}" target="_blank" rel="noreferrer">${card.source}</a>`;
  save();
  updateStats();
}

function nextCard() {
  if (state.pool.length === 0) refillPool();
  const card = state.pool[Math.floor(Math.random() * state.pool.length)];
  renderCard(card);
}

document.getElementById("toggleAnswer").addEventListener("click", () => {
  answerEl.classList.toggle("blurred");
});

document.getElementById("markDone").addEventListener("click", () => {
  if (!state.current) return;
  state.completed.add(state.current.id);
  save();
  updateStats();
});

document.getElementById("nextCard").addEventListener("click", nextCard);
topicFilterEl.addEventListener("change", () => {
  refillPool();
  nextCard();
});

document.getElementById("resetProgress").addEventListener("click", () => {
  state.completed.clear();
  state.shown.clear();
  save();
  updateStats();
});

populateTopics();
refillPool();
nextCard();
