// Connected mode loads the profile from the server before rendering any trips.
// The static preview never reads or caches account data.
let account = null;
let accountScreen = "checking";
let profileWrites = Promise.resolve();
const sessionChannel = typeof BroadcastChannel === "function" ? new BroadcastChannel("voya-session") : null;

function resetPage() {
  document.getElementById("app").replaceChildren();
  document.getElementById("modal-root").replaceChildren();
  location.reload();
}

sessionChannel?.addEventListener("message", resetPage);
window.addEventListener("pageshow", event => {
  if (event.persisted && API_BASE_URL) resetPage();
});

function accountMarkup() {
  const register = accountScreen === "register";
  const title = register ? "Create your account" : "Welcome back";
  const intro = register ? "Save your trips, favorite places and travel preferences in one account." :
    "Sign in to pick up where you left off.";
  let content;
  if (accountScreen === "checking") {
    content = '<p role="status">Opening VOYA…</p>';
  } else if (accountScreen === "offline") {
    content = `<h1>Unable to connect</h1><p>Check the VOYA server and database, then try again.</p>
      <button type="button" class="button button-primary" data-action="retry-account">Try again</button>`;
  } else {
    content = `<h1>${title}</h1><p>${intro}</p>
      <form method="post" data-form="account">
        <label>Email address
          <input class="field-input" autocomplete="username" name="email" type="email" maxlength="254" required placeholder="you@example.com">
        </label>
        <label>Password
          <input class="field-input" name="password" type="password" minlength="12" maxlength="128" required
            autocomplete="${register ? "new-password" : "current-password"}" aria-describedby="password-help">
        </label>
        <small id="password-help">${register ? "Use 12 to 128 characters. Choose a password unique to this demo." : ""}</small>
        <div role="alert" class="account-error"></div>
        <button class="button button-primary" type="submit">${register ? "Create account" : "Sign in"} <span aria-hidden="true">→</span></button>
        <div class="account-switch">${register ? "Already have an account?" : "New to VOYA?"}
          <button type="button" class="button button-text" data-action="switch-account">${register ? "Sign in" : "Create account"}</button>
        </div>
      </form>`;
  }
  return `<main class="account-screen"><div class="account-panel">
      <aside class="account-art" aria-label="Kyoto, Japan"><span class="wordmark">VOYA<span>.</span></span>
        <span class="eyebrow">Kyoto, Japan</span></aside>
      <section class="account-form"><div class="eyebrow">Personal travel planner</div>${content}</section>
    </div></main>`;
}

async function openAccount(user) {
  if (!user) {
    accountScreen = "login";
    render();
    return;
  }
  account = user;
  state.preferences = { ...DEFAULT_PREFS, ...user.preferences, pace: user.preferences.tripPace };
  state.discoveryRegion = state.preferences.region;
  state.favorites = user.favorites;
  await connectBackend();
}

async function restoreAccount() {
  try {
    const { user } = await apiRequest("/auth/me");
    await openAccount(user);
  } catch {
    accountScreen = "offline";
    render();
  }
}

async function submitAccount(form) {
  const fields = new FormData(form);
  const buttons = form.querySelectorAll("button");
  buttons.forEach(button => button.disabled = true);
  const errorBox = form.querySelector(".account-error");
  errorBox.textContent = "";
  try {
    const { user } = await apiRequest("/auth/" + accountScreen, {
      method: "POST", body: Object.fromEntries(fields)
    });
    form.reset();
    sessionChannel?.postMessage("changed");
    await openAccount(user);
  } catch (error) {
    errorBox.textContent = error.message;
    buttons.forEach(button => button.disabled = false);
  }
}

function saveProfile(changes) {
  if (!account) return;
  const snapshot = structuredClone(changes);
  // Preserve click order for rapid favorites or budget changes.
  profileWrites = profileWrites.then(() => apiRequest("/auth/profile", {
    method: "PUT", body: snapshot
  })).catch(error => notify("Could not save your account changes. " + error.message));
}

async function signOut() {
  try {
    await profileWrites;
    await apiRequest("/auth/logout", { method: "POST" });
    sessionChannel?.postMessage("changed");
    history.replaceState(null, "", location.pathname + location.search);
    resetPage();
  } catch {
    notify("Sign out failed. Check your connection and try again.");
  }
}
