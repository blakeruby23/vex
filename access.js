// Add each trial's prompt and accepted answer here when they're ready.
// Answers in this static demo are visible to visitors and are not secure authentication.
const trials = [
  { question: "", answer: "" },
  { question: "", answer: "" },
  { question: "", answer: "" },
];

let currentTrial = 0;
const form = document.querySelector("#trial-form");
const input = document.querySelector("#trial-answer");
const title = document.querySelector("#trial-title");
const copy = document.querySelector("#trial-copy");
const feedback = document.querySelector("#trial-feedback");
const label = document.querySelector("#trial-label");
const counter = document.querySelector("#access-counter");

function renderTrial() {
  const trial = trials[currentTrial];
  const configured = Boolean(trial.question.trim() && trial.answer.trim());
  label.textContent = `TRIAL 0${currentTrial + 1} / 03`;
  counter.textContent = `TRIAL 0${currentTrial + 1} — 03`;
  document.querySelectorAll(".trial-step").forEach((step, index) => {
    step.classList.toggle("is-current", index === currentTrial);
    step.classList.toggle("is-complete", index < currentTrial);
  });
  title.innerHTML = configured ? trial.question : `The ${["first", "second", "third"][currentTrial]} question<br>is taking shape.`;
  copy.textContent = configured ? "Take your time. When it feels right, enter your answer below." : "This trial hasn't been configured yet. Its question and accepted answer can be added in access.js.";
  input.disabled = !configured;
  input.placeholder = configured ? "Type your answer…" : "Waiting for the question…";
  form.querySelector("button").disabled = !configured;
  feedback.textContent = "";
  input.value = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const expected = trials[currentTrial].answer.trim().toLocaleLowerCase();
  const supplied = input.value.trim().toLocaleLowerCase();
  if (supplied !== expected) {
    feedback.textContent = "Not quite. Take another look and try again.";
    input.focus();
    return;
  }
  currentTrial += 1;
  if (currentTrial < trials.length) {
    renderTrial();
    return;
  }
  sessionStorage.setItem("vex-demo-gate-passed", "true");
  window.location.assign("./");
});

renderTrial();
