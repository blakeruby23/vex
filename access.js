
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
          <span>○</span><span>△</span><span>□</span>
          <span>○</span><span>△</span><span>?</span>
        </div>
      </div>
    `,
    answers: ["square", "квадрат"]
  },
  {
    question: "What is the name of our galaxy?",
    answers: ["milky way", "млечный путь"]
  }
];

let currentTrial = 0;
let stage = "trials";
let mode = "signup";

const form = document.querySelector("#trial-form");
const title = document.querySelector("#trial-title");
const copy = document.querySelector("#trial-copy");
const counter = document.querySelector("#access-counter");
const heading = document.querySelector(".access-content h1");
const description = document.querySelector(".access-description");
const progress = document.querySelector(".trial-progress");
const footnote = document.querySelector(".access-footnote");

function showMessage(message, isError = false) {
  const feedback = document.querySelector("#auth-feedback");
  if (!feedback) return;

  feedback.textContent = message;
  feedback.style.color = isError ? "#e28b70" : "#b7d88a";
}

function renderTrial() {
  stage = "trials";

  const trial = trials[currentTrial];

  heading.innerHTML = 'First, a little<br><span class="hero-italic">curiosity.</span>';
  description.textContent =
    "Three trials stand between you and the VEX world. Take them one at a time.";
  progress.hidden = false;
  counter.textContent = `TRIAL 0${currentTrial + 1} — 03`;

  document.querySelectorAll(".trial-step").forEach((step, index) => {
    step.classList.toggle("is-current", index === currentTrial);
    step.classList.toggle("is-complete", index < currentTrial);
  });

  form.innerHTML = `
    <div class="trial-card-head">
      <span id="trial-label">TRIAL 0${currentTrial + 1} / 03</span>
      <span class="trial-lock">✳</span>
    </div>
    <h2 id="trial-title">${trial.question}</h2>
    <p id="trial-copy">Take your time. When it feels right, enter your answer below.</p>
    <label for="trial-answer">YOUR ANSWER</label>
    <div class="answer-row">
      <input id="trial-answer" autocomplete="off" placeholder="Type your answer…" required>
      <button class="primary-button" type="submit">Submit <span>↗</span></button>
    </div>
    <p class="trial-feedback" id="trial-feedback" role="status"></p>
  `;
}

function renderAccount() {
  stage = "account";
  mode = "signup";

  heading.innerHTML = 'You made it.<br><span class="hero-italic">Welcome.</span>';
  description.textContent =
    "You've passed all three trials. Now create your VEX account.";
  counter.textContent = "ACCESS UNLOCKED";

  document.querySelectorAll(".trial-step").forEach(step => {
    step.classList.remove("is-current");
    step.classList.add("is-complete");
  });

  footnote.innerHTML =
    '<span class="live-dot"></span> THREE TRIALS. ONE NEW WORLD.';

  renderAccountForm();
}

function renderAccountForm() {
  const isSignup = mode === "signup";

  form.innerHTML = `
    <div class="trial-card-head">
      <span>${isSignup ? "CREATE ACCOUNT" : "WELCOME BACK"}</span>
      <span class="trial-lock">✳</span>
    </div>

    <h2>${isSignup ? "Join the VEX world." : "Good to see you again."}</h2>
    <p>${isSignup
      ? "A little curiosity can take you a long way."
      : "Sign in and continue your journey."}</p>

    <label for="auth-email">EMAIL ADDRESS</label>
    <div class="answer-row">
      <input id="auth-email" type="email"
        autocomplete="email" placeholder="you@example.com" required>
    </div>

    <label for="auth-password" style="margin-top:18px;">PASSWORD</label>
    <div class="answer-row">
      <input id="auth-password" type="password"
        autocomplete="${isSignup ? "new-password" : "current-password"}"
        placeholder="At least 8 characters" minlength="8" required>
    </div>

    <button class="primary-button" type="submit"
      style="width:100%;margin-top:20px;">
      ${isSignup ? "Create account" : "Sign in"} <span>↗</span>
    </button>

    <p class="trial-feedback" id="auth-feedback"
      role="status" aria-live="polite"></p>

    <button class="mission-button" id="auth-switch" type="button"
      style="margin-top:12px;">
      ${isSignup
        ? "Already have an account? Sign in"
        : "New to VEX? Create account"}
    </button>
  `;
}

form.addEventListener("click", event => {
  if (event.target.closest("#auth-switch")) {
    mode = mode === "signup" ? "login" : "signup";
    renderAccountForm();
  }
});

form.addEventListener("submit", async event => {
  event.preventDefault();

  if (stage === "trials") {
    const input = document.querySelector("#trial-answer");
    const feedback = document.querySelector("#trial-feedback");
    const supplied = input.value.trim().toLocaleLowerCase();

    if (!trials[currentTrial].answers.includes(supplied)) {
      feedback.textContent = "Not quite. Take another look and try again.";
      input.focus();
      return;
    }

    currentTrial++;

    if (currentTrial < trials.length) {
      renderTrial();
    } else {
      renderAccount();
    }

    return;
  }

  const email = document.querySelector("#auth-email").value.trim();
  const password = document.querySelector("#auth-password").value;
  const button = form.querySelector('button[type="submit"]');

  button.disabled = true;
  showMessage("Connecting to VEX...");

  try {
    if (mode === "signup") {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: new URL("./access.html", window.location.href).href
        }
      });

      if (error) throw error;

      if (data.session) {
        sessionStorage.setItem("vex-demo-gate-passed", "true");
        window.location.replace("./");
      } else {
        showMessage("Account created. Check your email and confirm your address.");
        button.disabled = false;
      }
    } else {
      const { error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      sessionStorage.setItem("vex-demo-gate-passed", "true");
      window.location.replace("./");
    }
  } catch (error) {
    showMessage(error.message || "Something went wrong. Please try again.", true);
    button.disabled = false;
  }
});

async function start() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    renderTrial();
    return;
  }

  if (data.session) {
    sessionStorage.setItem("vex-demo-gate-passed", "true");
    window.location.replace("./");
    return;
  }

  renderTrial();
}

start();
