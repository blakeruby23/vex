
// VEX — ACCESS TRIALS
// Demo gate only. Answers are visible to visitors.

const trials = [
  {
    question: `
      You cannot see it, stop it or bring it back.
      Everyone has it, but nobody knows how much they have left.
      What is it?
    `,
    answers: ["time", "время"]
  },
  {
    question: `
      <div style="text-align:center;">
        <p>Which figure completes the sequence?</p>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;font-size:36px;">
          <span>○</span>
          <span>△</span>
          <span>□</span>
          <span>○</span>
          <span>△</span>
          <span>?</span>
        </div>
      </div>
    `,
    answers: ["square", "квадрат"]
  },
  {
    question: `
      What is the name of our galaxy?
    `,
    answers: ["milky way", "млечный путь"]
  }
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

  label.textContent = `TRIAL 0${currentTrial + 1} / 03`;
  counter.textContent = `TRIAL 0${currentTrial + 1} — 03`;

  document.querySelectorAll(".trial-step").forEach((step, index) => {
    step.classList.toggle("is-current", index === currentTrial);
    step.classList.toggle("is-complete", index < currentTrial);
  });

  title.innerHTML = trial.question;
  copy.textContent = "Take your time. When it feels right, enter your answer below.";

  input.disabled = false;
  input.placeholder = "Type your answer…";
  form.querySelector("button").disabled = false;

  feedback.textContent = "";
  input.value = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const supplied = input.value.trim().toLocaleLowerCase();
  const accepted = trials[currentTrial].answers;

  if (!accepted.includes(supplied)) {
    feedback.textContent = "Not quite. Take another look and try again.";
    input.focus();
    return;
  }

  currentTrial++;

  if (currentTrial < trials.length) {
    renderTrial();
    return;
  }

  sessionStorage.setItem("vex-demo-gate-passed", "true");
  window.location.assign("./");
});

renderTrial();
