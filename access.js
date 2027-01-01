// VEX — AUTHENTICATION

const card = document.querySelector("#trial-form");
const heading = document.querySelector(".access-content h1");
const description = document.querySelector(".access-description");
const progress = document.querySelector(".trial-progress");
const counter = document.querySelector("#access-counter");
const footnote = document.querySelector(".access-footnote");

let mode = "signup";

heading.innerHTML = 'Your VEX<br><span class="hero-italic">begins here.</span>';
description.textContent = "Create your account and become part of the VEX world.";
progress.hidden = true;
counter.textContent = "ACCOUNT ACCESS";
footnote.innerHTML = '<span class="live-dot"></span> ONE ACCOUNT. A WORLD OF POSSIBILITIES.';

function showMessage(message, isError = false) {
  const feedback = document.querySelector("#auth-feedback");
  feedback.textContent = message;
  feedback.style.color = isError ? "var(--orange)" : "var(--acid)";
}

function renderForm() {
  const isSignup = mode === "signup";

  card.innerHTML = `
    <div class="trial-card-head">
      <span>${isSignup ? "CREATE ACCOUNT" : "WELCOME BACK"}</span>
      <span class="trial-lock">✳</span>
    </div>

    <h2>${isSignup ? "Join the VEX world." : "Good to see you again."}</h2>

    <p>
      ${isSignup
        ? "A little curiosity can take you a long way."
        : "Sign in and continue your journey."}
    </p>

    <label for="auth-email">EMAIL ADDRESS</label>
    <div class="answer-row">
      <input
        id="auth-email"
        type="email"
        autocomplete="email"
        placeholder="you@example.com"
        required
      >
    </div>

    <label for="auth-password" style="margin-top:18px;">PASSWORD</label>
    <div class="answer-row">
      <input
        id="auth-password"
        type="password"
        autocomplete="${isSignup ? "new-password" : "current-password"}"
        placeholder="At least 8 characters"
        minlength="8"
        required
      >
    </div>

    <button class="primary-button" type="submit" style="width:100%;margin-top:20px;">
      ${isSignup ? "Create account" : "Sign in"} <span>↗</span>
    </button>

    <p class="trial-feedback" id="auth-feedback" role="status" aria-live="polite"></p>

    <button class="mission-button" id="auth-switch" type="button" style="margin-top:12px;">
      ${isSignup ? "Already have an account? Sign in" : "New to VEX? Create account"}
    </button>
  `;
}

card.addEventListener("click", (event) => {
  if (event.target.id === "auth-switch") {
    mode = mode === "signup" ? "login" : "signup";
    renderForm();
  }
});

card.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.querySelector("#auth-email").value.trim();
  const password = document.querySelector("#auth-password").value;

  const submitButton = card.querySelector('button[type="submit"]');
  submitButton.disabled = true;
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
        showMessage("Account created. Check your email and confirm your address before signing in.");
        submitButton.disabled = false;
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
    submitButton.disabled = false;
  }
});

async function start() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    renderForm();
    showMessage("Could not check your session. Please try again.", true);
    return;
  }

  if (data.session) {
    sessionStorage.setItem("vex-demo-gate-passed", "true");
    window.location.replace("./");
    return;
  }

  renderForm();
}

start();
