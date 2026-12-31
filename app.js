if (sessionStorage.getItem("vex-demo-gate-passed") !== "true") {
  window.location.replace("access.html");
}

const missions = [
  { id: "notice", category: "OBSERVATION", title: "Notice something new", description: "Find one tiny detail you normally walk right past.", points: 40, symbol: "◎" },
  { id: "make", category: "MAKE SOMETHING", title: "Make a 10-second masterpiece", description: "A doodle, a beat, a very dramatic paper airplane. It counts.", points: 60, symbol: "✳" },
  { id: "connect", category: "GOOD HUMAN ENERGY", title: "Send a little good energy", description: "Tell someone one thing you genuinely appreciate about them.", points: 50, symbol: "↗" },
];

const storageKey = "vex-demo-player";
const defaultPlayer = { name: "", completed: [], points: 0 };
const readPlayer = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!stored || typeof stored !== "object") return { ...defaultPlayer };
    const name = typeof stored.name === "string" ? stored.name.slice(0, 20) : "";
    const completed = Array.isArray(stored.completed) ? stored.completed.filter((id) => missions.some((mission) => mission.id === id)) : [];
    return { name, completed, points: completed.reduce((total, id) => total + missions.find((mission) => mission.id === id).points, 0) };
  } catch {
    return { ...defaultPlayer };
  }
};
const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}[character]));

let player = readPlayer();
const missionList = document.querySelector("#mission-list");

function savePlayer() {
  localStorage.setItem(storageKey, JSON.stringify(player));
}

function renderMissions() {
  missionList.innerHTML = missions.map((mission, index) => {
    const completed = player.completed.includes(mission.id);
    return `<article class="mission ${completed ? "mission-complete" : ""}">
      <span class="mission-index">0${index + 1}</span><span class="mission-symbol">${mission.symbol}</span>
      <div class="mission-copy"><span class="mission-category">${mission.category}</span><h3>${mission.title}</h3><p>${mission.description}</p></div>
      <div class="mission-action"><span class="mission-points">+${mission.points} <small>PTS</small></span><button class="mission-button" type="button" data-mission="${mission.id}" aria-label="${completed ? "Undo" : "Complete"} ${mission.title}">${completed ? "✓ DONE" : "I DID IT ↗"}</button></div>
    </article>`;
  }).join("");
}

function renderProfile() {
  const displayName = player.name || "New here?";
  document.querySelector("#header-name").textContent = player.name ? player.name.toUpperCase() : "VISITOR";
  document.querySelector("#header-avatar").textContent = player.name ? player.name[0].toUpperCase() : "V";
  document.querySelector("#profile-avatar").textContent = player.name ? player.name[0].toUpperCase() : "V";
  document.querySelector("#profile-name").textContent = displayName;
  document.querySelector("#profile-handle").textContent = player.name ? `@${player.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}` : "@your-next-chapter";
  document.querySelector("#profile-points").textContent = String(player.points).padStart(3, "0");
  document.querySelector("#profile-completed").textContent = String(player.completed.length).padStart(2, "0");
}

function renderLeaderboard() {
  const entries = [
    { name: "sol.aria", points: 580, mark: "S", tone: "coral" },
    { name: "milo.wav", points: 510, mark: "M", tone: "blue" },
    { name: "littleorbit", points: 440, mark: "L", tone: "lime" },
    ...(player.name ? [{ name: player.name, points: player.points, mark: player.name[0].toUpperCase(), tone: "user" }] : []),
    { name: "cloud.collector", points: 320, mark: "C", tone: "purple" },
  ].sort((a, b) => b.points - a.points).slice(0, 5);
  document.querySelector("#leaderboard").innerHTML = entries.map((entry, index) => `<li class="${entry.tone === "user" ? "leaderboard-user" : ""}"><span class="rank">0${index + 1}</span><span class="leader-avatar avatar-${entry.tone}">${escapeHtml(entry.mark)}</span><span class="leader-name">${escapeHtml(entry.name)}</span><span class="leader-points">${entry.points}<small> PTS</small></span></li>`).join("");
}

function render() {
  renderMissions();
  renderProfile();
  renderLeaderboard();
}

const dialog = document.querySelector("#profile-dialog");
document.querySelectorAll("#edit-profile, #edit-profile-secondary").forEach((button) => button.addEventListener("click", () => {
  document.querySelector("#player-name").value = player.name;
  dialog.showModal();
}));

document.querySelector("#profile-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  player.name = new FormData(form).get("player-name").trim();
  savePlayer();
  render();
  dialog.close();
  showToast(`Welcome to VEX, ${player.name}.`);
});

missionList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-mission]");
  if (!button) return;
  const id = button.dataset.mission;
  if (player.completed.includes(id)) {
    player.completed = player.completed.filter((completedId) => completedId !== id);
    showToast("Mission moved back to your list.");
  } else {
    player.completed.push(id);
    showToast("Nice one. Points added.");
  }
  player.points = player.completed.reduce((total, completedId) => total + missions.find((mission) => mission.id === completedId).points, 0);
  savePlayer();
  render();
});

let toastTimer;
function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("toast-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("toast-visible"), 2600);
}

render();
