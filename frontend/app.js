const INTERESTS = ["Nature", "Culture", "Food", "Wellness", "Adventure", "Romance", "History", "Nightlife"];
const COLORS = ["#52634e", "#8d9b84", "#ce775a", "#d9c8a5", "#292b28"];
const DEMO_DESTINATIONS = [
  { id: "kyoto", name: "Kyoto", country: "Japan", region: "Asia", budget: "Moderate", cost: 2010, image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=85", interests: ["History", "Culture", "Food", "Nature"], bestFor: "Temple gardens, seasonal cuisine, and reflective walks", description: "Kyoto rewards a slower rhythm, moving between temple gardens, intimate food traditions, and quiet lanes at the city's edges." },
  { id: "singapore", name: "Singapore", country: "Singapore", region: "Asia", budget: "Premium", cost: 2156, image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=85", interests: ["Food", "Culture", "Nature", "Wellness"], bestFor: "Hawker culture, ambitious architecture, and tropical gardens", description: "Singapore pairs precise urban design with layered migrant food cultures, lush reserves, and bold contemporary architecture." },
  { id: "rio-de-janeiro", name: "Rio de Janeiro", country: "Brazil", region: "Americas", budget: "Moderate", cost: 1786, image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=85", interests: ["Nightlife", "Nature", "Adventure", "Culture"], bestFor: "Dramatic landscapes, music, and beach-to-mountain days", description: "Rio's beaches, granite peaks, forest, and music culture create days that feel both urban and deeply shaped by nature." },
  { id: "cape-town", name: "Cape Town", country: "South Africa", region: "Africa", budget: "Moderate", cost: 2304, image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1000&q=85", interests: ["Nature", "Food", "Adventure"], bestFor: "Mountain-to-ocean adventure and an inventive food scene", description: "Cape Town's mountain, coast, creative neighborhoods, and nearby wine country make it unusually varied for a short city stay." },
  { id: "paris", name: "Paris", country: "France", region: "Europe", budget: "Premium", cost: 2398, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85", interests: ["Culture", "Food", "Romance", "History"], bestFor: "Major art, intimate streets, and long table lunches", description: "Paris rewards a neighborhood rhythm: landmark museums in the morning, market streets at lunch, and the Seine after dark." },
  { id: "rome", name: "Rome", country: "Italy", region: "Europe", budget: "Moderate", cost: 2052, image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1000&q=85", interests: ["History", "Culture", "Food", "Romance"], bestFor: "Ancient history, piazza evenings, and classic Roman cooking", description: "Ancient ruins sit beside lively markets and residential lanes, creating a city where history and daily life remain inseparable." },
  { id: "sydney", name: "Sydney", country: "Australia", region: "Oceania", budget: "Premium", cost: 2210, image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1000&q=85", interests: ["Nature", "Food", "Adventure"], bestFor: "Harbour walks, coastal swims, and a lively dining scene", description: "Sydney's bright harbour, coastal paths, and distinct neighborhoods make it easy to pair city days with the outdoors." },
  { id: "nairobi", name: "Nairobi", country: "Kenya", region: "Africa", budget: "Value", cost: 1985, image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85", interests: ["Nature", "Adventure", "Culture"], bestFor: "Wild landscapes, local craft, and a creative city energy", description: "A fast-moving capital with green escapes, generous food traditions, and a unique closeness to the natural world." },
  { id: "muscat", name: "Muscat", country: "Oman", region: "Middle East", budget: "Moderate", cost: 1870, image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1000&q=85", interests: ["History", "Culture", "Nature"], bestFor: "Quiet coastlines, mountain roads, and generous hospitality", description: "Muscat follows the curve of the sea, with old souks, striking architecture, and rugged landscapes just beyond the city." },
  { id: "barcelona", name: "Barcelona", country: "Spain", region: "Europe", budget: "Moderate", cost: 2125, image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1000&q=85", interests: ["Culture", "Food", "Romance", "Nightlife"], bestFor: "Modernist design, Mediterranean meals, and urban beaches", description: "Barcelona balances bold architecture with market culture, seafront energy, and compact neighborhoods made for wandering." },
  { id: "istanbul", name: "Istanbul", country: "Turkey", region: "Europe", budget: "Value", cost: 1790, image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1000&q=85", interests: ["Culture", "Food", "History"], bestFor: "Layered history, ferry crossings, and generous street food", description: "Istanbul layers Byzantine monuments, Ottoman markets, ferry culture, and inventive modern dining." },
  { id: "bali", name: "Bali", country: "Indonesia", region: "Asia", budget: "Value", cost: 1680, image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85", interests: ["Wellness", "Nature", "Adventure"], bestFor: "Restorative stays, rice landscapes, and warm-water adventure", description: "Bali combines forested highlands, village rituals, volcanic terrain, and coastal days with a deep wellness culture." },
  { id: "reykjavik", name: "Reykjavík", country: "Iceland", region: "Europe", budget: "Premium", cost: 2580, image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=1000&q=85", interests: ["Nature", "Adventure", "Wellness"], bestFor: "Geothermal bathing, elemental landscapes, and road trips", description: "A compact creative capital becomes the gateway to lava fields, waterfalls, black-sand coast, and geothermal water." }
];
let DESTINATIONS = DEMO_DESTINATIONS;
const API_BASE_URL = String(window.VOYA_CONFIG?.apiBaseUrl || "").trim().replace(/\/+$/, "");

const ACTIVITY_TEMPLATES = [
  { name: "Fushimi Inari at sunrise", category: "Culture", time: "6:30 AM", duration: 2.5, cost: 0, description: "Walk the vermilion trail paths before the morning crowds arrive." },
  { name: "Arashiyama and temple gardens", category: "Nature", time: "8:00 AM", duration: 4, cost: 32, description: "Pair the bamboo grove with the quieter landscape gardens of Tenryū-ji." },
  { name: "Gion tea ceremony", category: "Food", time: "3:00 PM", duration: 1.5, cost: 86, description: "Learn the seasonal rituals of tea, sweets, and the tearoom." },
  { name: "Nishiki Market tasting walk", category: "Food", time: "1:00 PM", duration: 2, cost: 74, description: "Taste pickles, tea, grilled seafood, and regional wagashi." },
  { name: "Philosopher's Path stroll", category: "Wellness", time: "9:00 AM", duration: 2, cost: 0, description: "Follow a reflective canal-side path linking small neighborhood temples." },
  { name: "Kinkaku-ji and northwest Kyoto", category: "Culture", time: "1:30 PM", duration: 3, cost: 28, description: "Visit the Golden Pavilion, then continue to a quieter Zen rock garden." },
  { name: "Local neighborhood food tour", category: "Food", time: "5:00 PM", duration: 2, cost: 55, description: "Meet local makers and sample a few favorite neighborhood dishes." },
  { name: "A quiet garden morning", category: "Nature", time: "9:30 AM", duration: 2, cost: 18, description: "Take a slow walk through a tucked-away garden and its seasonal paths." }
];

const DEFAULT_PREFS = {
  interests: ["Nature", "Culture", "Food"],
  region: "All regions",
  budget: "Any",
  travelers: 2,
  totalBudget: 3000,
  startDate: "2027-03-15",
  endDate: "2027-03-17",
  pace: "Balanced",
  travelGroup: "None"
};

const STORAGE_KEY = "voya-static-preview-v2";
const stored = API_BASE_URL ? {} : JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
const state = {
  page: location.hash.slice(1) || "discover",
  preferences: { ...DEFAULT_PREFS, ...(stored.preferences || {}) },
  destinationId: stored.destinationId || "kyoto",
  itinerary: stored.itinerary || buildItinerary("kyoto"),
  tripName: stored.tripName || "Kyoto in early spring",
  savedTrips: stored.savedTrips || [],
  favorites: stored.favorites || [],
  costOverrides: stored.costOverrides || {},
  apiConnected: false,
  apiMessage: API_BASE_URL ? "Checking backend connection…" : "",
  apiRecommendations: null,
  savedTab: "trips",
  modalOpen: false,
  activityPickerOpen: false,
  visibleCount: 9,
  query: "",
  selectedCountry: "All countries",
  selectedInterestFilters: [],
  discoveryRegion: "All regions",
  discoveryBudget: "Any",
  toastTimer: null
};

function backendPreferences() {
  return {
    interests: state.preferences.interests,
    travelGroup: state.preferences.travelGroup,
    tripPace: state.preferences.pace,
    budget: state.preferences.budget,
    region: state.preferences.region,
    startDate: state.preferences.startDate,
    endDate: state.preferences.endDate,
    travelers: state.preferences.travelers,
    totalBudget: state.preferences.totalBudget
  };
}

async function apiRequest(path, { method = "GET", body } = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      credentials: "include",
      headers: {
        "X-Voya-Request": "1",
        ...(account ? { "X-Voya-Account": account.id } : {}),
        ...(body !== undefined ? { "Content-Type": "application/json" } : {})
      },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
  } catch (error) {
    throw new Error(`Could not reach ${API_BASE_URL}: ${error.message}`);
  }

  const responseText = await response.text();
  let data;
  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error(`The VOYA API returned an invalid response (${response.status}).`);
  }

  if (response.status === 401 && account) resetPage();
  if (!response.ok) {
    const error = new Error(data.message || `VOYA API request failed (${response.status}).`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

function normalizeDestination(destination) {
  const fallback = DEMO_DESTINATIONS.find(
    item => item.id === destination.id
  ) || {};

  const estimatedBase = Number(
    destination.personalization?.estimatedBaseCost
  );

  const costEstimate = Object.values(
    destination.estimatedCosts || {}
  ).reduce((sum, value) => sum + Number(value || 0), 0);

  const image =
    typeof destination.image === "string" &&
    /^https?:\/\//i.test(destination.image)
      ? destination.image
      : fallback.image || "";

  return {
    ...fallback,
    ...destination,
    image,
    alt: destination.alt || fallback.alt || destination.name,
    interests: Array.isArray(destination.interests)
      ? destination.interests
      : fallback.interests || [],
    bestFor: destination.bestFor || fallback.bestFor || "",
    description: destination.description || fallback.description || "",
    cost: Number.isFinite(estimatedBase) && estimatedBase > 0
      ? estimatedBase
      : costEstimate || fallback.cost || 0
  };
}

function normalizeItinerary(days) {
  return days.map((day, dayIndex) => ({
    day: day.day || dayIndex + 1,
    activities: (day.activities || []).map((activity, activityIndex) => {
      const duration = Number(activity.durationHours) || Number.parseFloat(activity.duration) || 1;
      return {
        ...activity,
        time: suggestedActivityTime(activity) || "Flexible",
        duration,
        durationLabel: activity.duration || `${duration} hrs`,
        cost: activity.cost == null ? null : Number(activity.cost) || 0
      };
    })
  }));
}

async function refreshRecommendations() {
  try {
    const result = await apiRequest("/recommendations/destinations", {
      method: "POST",
      body: backendPreferences()
    });
    if (!Array.isArray(result.recommendations)) {
      throw new Error("The recommendations endpoint returned no destination list.");
    }
    state.apiRecommendations = result.recommendations.map(normalizeDestination);
    state.apiMessage = `Connected to backend · ${result.totalRecommendations} recommendations`;
    render();
  } catch (error) {
    state.apiRecommendations = null;
    state.apiMessage = `Backend connected, but recommendations are unavailable: ${error.message}`;
    render();
    notify("Using the local destination list because the recommendation request failed.");
  }
}

async function connectBackend() {
  try {
    const health = await apiRequest("/health");
    if (health.database !== "connected") {
      throw new Error("The API is running, but its database is not connected.");
    }
    const destinations = await apiRequest("/destinations");
    if (!Array.isArray(destinations) || destinations.length === 0) {
      throw new Error("The destinations endpoint returned an empty catalog.");
    }
    DESTINATIONS = destinations.map(normalizeDestination);
    state.apiConnected = true;
    state.apiMessage = `Connected to backend · ${DESTINATIONS.length} destinations`;
    await refreshRecommendations();
    try { await refreshSavedTrips(); } catch (error) { notify(`Saved trips could not be loaded: ${error.message}`); }
    render();
  } catch (error) {
    accountScreen = "offline";
    state.apiConnected = false;
    render();
  }
}

function persist() {
  if (API_BASE_URL) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    preferences: state.preferences,
    destinationId: state.destinationId,
    itinerary: state.itinerary,
    tripName: state.tripName,
    savedTrips: state.savedTrips,
    favorites: state.favorites,
    costOverrides: state.costOverrides
  }));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function money(value) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Number(value) || 0);
}

function selectedDestination() {
  return DESTINATIONS.find(destination => destination.id === state.destinationId) || DESTINATIONS[0];
}

function buildItinerary(destinationId) {
  const place = DESTINATIONS.find(destination => destination.id === destinationId) || DESTINATIONS[0];
  return [1, 2, 3].map(day => ({
    day,
    activities: ACTIVITY_TEMPLATES.slice((day - 1) * 2, day * 2).map((activity, index) => {
      const localized = place.id === "kyoto" ? activity : {
        ...activity,
        name: [
          `${place.name} neighborhood walk`,
          `A day among ${place.name}'s gardens`,
          `A local ${activity.category.toLowerCase()} experience`,
          `${place.name} market tasting`,
          `A slow morning in ${place.name}`,
          `${place.name} after the afternoon`,
          `Meet the makers of ${place.name}`,
          `A quiet corner of ${place.name}`
        ][(day - 1) * 2 + index] || activity.name
      };
      return { ...localized, id: `${place.id}-activity-${(day - 1) * 2 + index + 1}`, durationLabel: `${localized.duration} hrs` };
    })
  }));
}

function currentDateLabel(offset = 0) {
  const date = new Date(`${state.preferences.startDate}T12:00:00`);
  date.setDate(date.getDate() + offset);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function tripDateRange() {
  const start = new Date(`${state.preferences.startDate}T12:00:00`);
  const end = new Date(`${state.preferences.endDate}T12:00:00`);
  const sameMonth = start.getMonth() === end.getMonth();
  const startText = start.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const endText = end.toLocaleDateString("en-US", { ...(sameMonth ? {} : { month: "short" }), day: "numeric" });
  return `${startText}–${endText}`;
}

function totalActivityCost() {
  return state.itinerary.flatMap(day => day.activities).reduce((total, activity) => total + Number(activity.cost || 0), 0);
}

function tripCosts() {
  const place = selectedDestination();
  const overrides = state.costOverrides[state.destinationId] || {};
  if (place.id === "kyoto") {
    return {
      accommodation: overrides.accommodation ?? 980,
      transport: overrides.transport ?? 210,
      food: overrides.food ?? 450,
      activities: totalActivityCost(),
      other: overrides.other ?? 150
    };
  }
  const total = place.cost;
  return {
    accommodation: overrides.accommodation ?? Math.round(total * .49),
    transport: overrides.transport ?? Math.round(total * .105),
    food: overrides.food ?? Math.round(total * .224),
    activities: totalActivityCost(),
    other: overrides.other ?? Math.round(total * .074)
  };
}

function estimatedTotal() {
  return Object.values(tripCosts()).reduce((sum, value) => sum + value, 0);
}

function navMarkup() {
  const links = [
    ["discover", "⌾", "Discover"],
    ["itinerary", "☷", "Itinerary"],
    ["budget", "▣", "Budget"],
    ["saved-trips", "♧", "Saved trips"]
  ];
  return `<header class="site-header"><div class="nav-inner">
    <a class="wordmark" href="#discover" aria-label="VOYA home">VOYA<span>.</span></a>
    <nav class="main-nav" aria-label="Main navigation">
      ${links.map(([page, icon, label]) => `<a class="nav-link ${state.page === page ? "active" : ""}" href="#${page}"><span class="nav-icon" aria-hidden="true">${icon}</span>${label}</a>`).join("")}
    </nav>
    ${account ? `<div class="account-nav"><span title="${escapeHTML(account.email)}">${escapeHTML(account.email)}</span><button type="button" class="button button-small" data-action="logout">Sign out</button></div>`
      : '<div class="current-trip"><strong>Local preview</strong></div>'}
  </div></header>`;
}

function footerMarkup() {
  return `<footer class="site-footer">
    <div><div class="footer-brand">VOYA<span>.</span></div><p>Thoughtful trips, clearly planned.</p></div>
    <div class="footer-note">Demo estimates in USD for the whole trip. No live prices or bookings.</div>
  </footer>`;
}

function summaryMarkup() {
  const prefs = state.preferences;
  return `<div class="trip-summary">
    <span class="eyebrow">Your trip</span>
    <strong>${escapeHTML(prefs.interests.join(" · ") || "No interests selected")}</strong>
    <span class="summary-detail">${escapeHTML(prefs.pace)} pace · ${escapeHTML(prefs.travelGroup === "None" ? "No preference" : prefs.travelGroup)} · ${escapeHTML(prefs.region)} · ${escapeHTML(prefs.travelers)} travelers · ${tripDateRange()} · $${money(prefs.totalBudget)} budget</span>
  </div>`;
}

function filteredDestinations() {
  const query = state.query.trim().toLowerCase();
  const destinations = state.apiRecommendations || DESTINATIONS;
  return destinations.filter(destination => {
    const text = `${destination.name} ${destination.country} ${destination.region} ${destination.description}`.toLowerCase();
    const matchesQuery = !query || text.includes(query);
    const matchesRegion = state.discoveryRegion === "All regions" || destination.region === state.discoveryRegion;
    const matchesCountry = state.selectedCountry === "All countries" || destination.country === state.selectedCountry;
    const matchesBudget = state.discoveryBudget === "Any" || destination.budget === state.discoveryBudget;
    const chosenInterests = state.selectedInterestFilters;
    const matchesInterests = !chosenInterests.length || chosenInterests.some(interest => destination.interests.includes(interest));
    return matchesQuery && matchesRegion && matchesCountry && matchesBudget && matchesInterests;
  });
}

function destinationCard(destination) {
  const isFavorite = state.favorites.includes(destination.id);
  const matched = state.preferences.interests.filter(interest => destination.interests.includes(interest));
  const costText = `$${money(destination.personalization?.estimatedBaseCost || destination.cost)}`;
  return `<article class="destination-card">
    <div class="card-image"><img src="${escapeHTML(destination.image)}" alt="${escapeHTML(destination.name)}" loading="lazy">
      <span class="budget-badge">${escapeHTML(destination.budget)} · Approx. ${costText}</span>
      <button class="favorite-button ${isFavorite ? "is-favorite" : ""}" type="button" aria-label="${isFavorite ? "Remove" : "Add"} ${escapeHTML(destination.name)} ${isFavorite ? "from" : "to"} favorites" data-action="favorite" data-id="${destination.id}">${isFavorite ? "♥" : "♡"}</button>
    </div>
    <div class="card-body">
      <div class="card-location">${escapeHTML(destination.country)} · ${escapeHTML(destination.region)}</div>
      <h3>${escapeHTML(destination.name)}</h3>
      <p class="card-description">${escapeHTML(destination.description)}</p>
      <div class="best-for"><b>Best for</b> ${escapeHTML(destination.bestFor)}</div>
      <div class="card-tags">${destination.interests.map(escapeHTML).join("　")}</div>
      <div class="match-copy"><span>✣ &nbsp;Matches ${escapeHTML(matched.length ? matched.join(" + ") : "your travel style")}</span><span>Within your selected budget</span></div>
      <button class="explore-link" type="button" data-action="explore" data-id="${destination.id}"><span>Explore ${escapeHTML(destination.name)}</span><span aria-hidden="true">→</span></button>
    </div>
  </article>`;
}

function discoverMarkup() {
  const filtered = filteredDestinations();
  const visible = filtered.slice(0, state.visibleCount);
  const destinations = state.apiRecommendations || DESTINATIONS;
  const regions = ["All regions", ...new Set(destinations.map(destination => destination.region))];
  const countries = ["All countries", ...new Set(destinations.filter(destination => state.discoveryRegion === "All regions" || destination.region === state.discoveryRegion).map(destination => destination.country))];
  const countryCount = new Set(filtered.map(destination => destination.country)).size;
  const destinationCount = filtered.length;
  return `<section class="hero">
    <div class="hero-content"><div class="eyebrow">✣ &nbsp;Travel, shaped around you</div>
      <h1>What makes a trip<br>feel like <em>you?</em></h1>
      <p class="hero-copy">Tell us what draws you in. We'll help turn those preferences into a trip that feels considered from the first idea to the final day.</p>
      <button class="button button-light" type="button" data-action="open-preferences">Start exploring <span aria-hidden="true">→</span></button>
    </div><span class="hero-location">KYOTO, JAPAN · 35.0116° N</span>
  </section>
  <section class="discover-section page-width" id="destinations">
    <div class="section-heading"><div><div class="eyebrow">Curated for your pace</div><h2>Find somewhere worth going</h2></div>
      <button class="button button-text" type="button" data-action="open-preferences">✎ &nbsp;Edit preferences</button>
    </div>
    ${summaryMarkup()}
    <div class="filter-row">
      <label class="search-box"><span aria-hidden="true">⌕</span><input class="field-input" type="search" placeholder="Search destinations" value="${escapeHTML(state.query)}" aria-label="Search destinations" data-input="query"></label>
      <select class="field-select" aria-label="Filter by region" data-select="region">${regions.map(region => `<option ${region === state.discoveryRegion ? "selected" : ""}>${escapeHTML(region)}</option>`).join("")}</select>
      <select class="field-select" aria-label="Filter by country" data-select="country">${countries.map(country => `<option ${country === state.selectedCountry ? "selected" : ""}>${escapeHTML(country)}</option>`).join("")}</select>
      <select class="field-select" aria-label="Filter by budget" data-select="budget">${["Any", "Value", "Moderate", "Premium"].map(budget => `<option ${budget === state.discoveryBudget ? "selected" : ""}>${budget === "Any" ? "Any budget" : budget}</option>`).join("")}</select>
      <div class="filter-count">☷ &nbsp;${countryCount} ${countryCount === 1 ? "country" : "countries"} · ${destinationCount} ${destinationCount === 1 ? "destination" : "destinations"}</div>
    </div>
    <p class="filter-note">Interest filters show destinations matching any selected interest. Card estimates are illustrative USD whole-trip totals for two travelers and three days, including accommodation, local transport, food, starter activities, and other costs. International flights are excluded.</p>
    <div class="interest-pills">${INTERESTS.map(interest => {
      const selected = state.selectedInterestFilters.includes(interest);
      return `<button class="interest-pill ${selected ? "selected" : ""}" type="button" data-action="interest-filter" data-interest="${interest}">${interest}${selected ? '<span class="remove">×</span>' : ""}</button>`;
    }).join("")}<button class="clear-link" type="button" data-action="clear-filters">Clear filters</button></div>
    <div class="destination-grid">${visible.length ? visible.map(destinationCard).join("") : '<div class="empty-filter">No destinations match these filters. Try broadening your search.</div>'}</div>
    <div class="load-more"><span class="muted small">Showing ${visible.length} of ${destinationCount} destinations</span>${visible.length < destinationCount ? '<button class="button button-small" type="button" data-action="load-more">Load more destinations <span aria-hidden="true">＋</span></button>' : ""}</div>
  </section>`;
}

// DEF-07: Catalog times are suggestions, not confirmed reservations.
function suggestedActivityTime(activity) {
  const slot = activity.suggestedSlot;
  const time = typeof slot === "string" ? slot.split("·").pop().trim() : "";
  return /^\d{1,2}:\d{2}\s*(AM|PM)$/i.test(time) ? time : "";
}
function displayActivityTime(activity) {
  const record = activityCatalogs.get(state.destinationId)?.activities.find(item => item.id === activity.id);
  return suggestedActivityTime(record || {}) || suggestedActivityTime(activity) || "Flexible";
}
function activityTimeOrder(activity) {
  const match = displayActivityTime(activity).match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  return match ? (Number(match[1]) % 12 + (match[3].toUpperCase() === "PM" ? 12 : 0)) * 60 + Number(match[2]) : Infinity;
}

function activityCard(activity, dayIndex, activityIndex) {
  return `<article class="activity-card">
    <div class="activity-meta"><time>${escapeHTML(displayActivityTime(activity))}</time><span>${escapeHTML(activity.category)} · ${escapeHTML(activity.durationLabel || `${activity.duration} hrs`)}</span></div>
    <div class="activity-title-row"><h4>${escapeHTML(activity.name)}</h4></div>
    <p class="activity-description">${escapeHTML(activity.description)}</p>
    <div class="activity-detail"><strong>${activity.cost == null ? "Cost unavailable" : activity.cost ? `$${money(activity.cost)} est.` : "Free admission"}</strong>
      <div class="activity-controls">
        <button class="icon-button" type="button" aria-label="Remove activity" data-action="remove-activity" data-day="${dayIndex}" data-index="${activityIndex}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/></svg></button>
      </div>
    </div>
    <select class="activity-day-select" aria-label="Move activity to another day" data-change="move-day" data-day="${dayIndex}" data-index="${activityIndex}">
      ${state.itinerary.map((day, index) => `<option value="${index}" ${index === dayIndex ? "selected" : ""}>Day ${index + 1} · ${escapeHTML(currentDateLabel(index))}</option>`).join("")}
    </select>
  </article>`;
}

// DEF-04: Load the activity catalog for the current destination only.
const activityCatalogs = new Map();
function loadActivityCatalog(retry = false) {
  const id = state.destinationId;
  if (!state.apiConnected) return;
  const previous = activityCatalogs.get(id);
  if (previous && !(retry && previous.status === "error")) return;
  const entry = { status: "loading", activities: [] };
  activityCatalogs.set(id, entry);
  apiRequest(`/activities?destinationId=${encodeURIComponent(id)}`).then(records => {
    if (!Array.isArray(records)) throw new Error("Invalid activity catalog");
    entry.activities = records.filter(activity => activity.destinationId === id);
    entry.status = "ready";
  }).catch(() => { entry.status = "error"; }).finally(() => {
    if (state.destinationId === id && (state.page === "itinerary" || state.activityPickerOpen)) render();
  });
}
function availableActivities() {
  const planned = state.itinerary.flatMap(day => day.activities);
  return (activityCatalogs.get(state.destinationId)?.activities || []).filter(activity =>
    !planned.some(item => item.id === activity.id || item.name === activity.name));
}
function activityCatalogMessage() {
  const status = activityCatalogs.get(state.destinationId)?.status;
  return !state.apiConnected ? "Connect to the backend to browse destination activities."
    : status === "error" ? "Activities could not be loaded. Reopen Add activities to retry."
    : status !== "ready" ? "Loading destination activities…"
    : "No additional activities are available for this destination.";
}
function activityCostLabel(activity) {
  return activity.cost == null ? "Cost unavailable" : Number(activity.cost) === 0 ? "Free" : `$${money(activity.cost)}`;
}
function itineraryMarkup() {
  const destination = selectedDestination();
  const dayNames = state.itinerary.map((_, index) => {
    const date = new Date(`${state.preferences.startDate}T12:00:00`);
    date.setDate(date.getDate() + index);
    return date.toLocaleDateString("en-US", { weekday: "long" });
  });
  const dayHours = state.itinerary.map(day => day.activities.reduce((sum, activity) => sum + Number(activity.duration || 0), 0));
  const unsaved = !state.savedTrips.some(trip => trip.destinationId === state.destinationId && trip.tripName === state.tripName);
  return `<main class="page-main page-width">
    <div class="itinerary-top">
      <div class="page-intro"><div class="eyebrow">Your trip · ${tripDateRange()}, 2027</div>
        <div class="trip-title-row"><h1>${escapeHTML(state.tripName)}</h1></div>
        <p>3-day planning view in ${escapeHTML(destination.name)} · ${escapeHTML(state.preferences.travelers)} travelers · ${escapeHTML(state.preferences.pace)} pace · ${state.preferences.travelGroup === "None" ? "No preference" : escapeHTML(state.preferences.travelGroup)}</p>
      </div>
      <div class="itinerary-actions">
        <button class="button button-small" type="button" data-action="regenerate">⟲ &nbsp;Generate a new suggestion</button>
        <button class="button button-primary button-small" type="button" data-action="save-trip">♧ &nbsp;Save trip</button>
      </div>
    </div>
    <div class="save-status ${unsaved ? "" : "saved"}">${unsaved ? "Not saved" : "Saved"}</div>
    <div class="explanation-box"><span aria-hidden="true">✣</span><div><strong>How this suggestion was shaped</strong><p>This three-day suggestion reflects your selected interests, travel group, and pace. Activity times are suggested start times, not confirmed bookings or a conflict-checked schedule. Travel time and breaks are not included; costs are estimates. Your edited itinerary stays unchanged until you confirm a replacement.</p></div></div>
    <div class="itinerary-stats">
      <div class="stat-cell"><span>Trip dates</span><strong>${tripDateRange()}</strong></div>
      <div class="stat-cell"><span>Activities</span><strong>${state.itinerary.reduce((sum, day) => sum + day.activities.length, 0)} planned</strong></div>
      <div class="stat-cell"><span>Known activity estimate</span><strong>$${money(totalActivityCost())} USD</strong></div>
      <button class="button button-primary" type="button" data-action="open-activities">＋ &nbsp;Add activities</button>
    </div>
    <div class="day-grid">${state.itinerary.map((day, dayIndex) => `<section class="day-column">
      <header class="day-heading"><div class="day-heading-top"><span>Day ${day.day}</span><span>${dayHours[dayIndex]} hrs</span></div><h3>${dayNames[dayIndex]}</h3><p>${currentDateLabel(dayIndex)}, 2027</p></header>
      <div class="activity-list">${day.activities.length ? day.activities.map((activity, activityIndex) => ({ activity, activityIndex })).sort((a, b) => activityTimeOrder(a.activity) - activityTimeOrder(b.activity)).map(({ activity, activityIndex }) => activityCard(activity, dayIndex, activityIndex)).join("") : '<div class="day-empty">A little room to wander.</div>'}</div>
    </section>`).join("")}</div>
    <section class="memorable-section"><div class="eyebrow">Add something memorable</div><h2>${escapeHTML(destination.name)} experiences</h2><p class="muted small">A few more ideas to make the days your own.</p>
      <div class="mini-activity-grid">${availableActivities().slice(0, 2).map(activity => `<div class="mini-activity"><div><strong>${escapeHTML(activity.name)}</strong><span>${escapeHTML(activity.durationHours)} hours · ${activityCostLabel(activity)}</span></div><button class="icon-button" type="button" aria-label="Add activity" data-action="add-template" data-id="${escapeHTML(activity.id)}">＋</button></div>`).join("") || `<p class="muted small">${activityCatalogMessage()}</p>`}</div>
    </section>
  </main>`;
}

function budgetMarkup() {
  const costs = tripCosts();
  const total = estimatedTotal();
  const budget = Number(state.preferences.totalBudget);
  const remaining = budget - total;
  const categories = [
    ["Accommodation", costs.accommodation],
    ["Transport", costs.transport],
    ["Food", costs.food],
    ["Activities", costs.activities],
    ["Other", costs.other]
  ];
  let position = 0;
  const stops = categories.map(([, value], index) => {
    const start = position;
    position += total ? value / total * 100 : 0;
    return `${COLORS[index]} ${start}% ${position}%`;
  }).join(", ");
  const dayCount = Math.max(1, Math.round((new Date(`${state.preferences.endDate}T12:00:00`) - new Date(`${state.preferences.startDate}T12:00:00`)) / 86400000) + 1);
  return `<main class="page-main page-width">
    <div class="page-intro"><div class="eyebrow">${escapeHTML(selectedDestination().name)} · ${escapeHTML(state.preferences.travelers)} travelers · USD</div>
      <h1>Keep the big picture in view</h1>
      <p>Illustrative whole-trip estimates are seeded for two travelers and three days; they do not automatically reprice for your party or dates. International flights are excluded.</p>
    </div>
    <section class="budget-overview">
      <div class="budget-total"><label for="total-budget">Total trip budget</label><div class="budget-input-row"><span class="currency">$</span><input id="total-budget" aria-label="Total trip budget in dollars" type="number" min="0" value="${budget}"><small>USD</small></div><p>For ${escapeHTML(state.preferences.travelers)} travelers · ${tripDateRange()}, 2027</p></div>
      <div class="budget-metric"><span>Estimated total</span><strong>$${money(total)}</strong><p>Accommodation, transport, food, itinerary &amp; other</p></div>
      <div class="budget-metric"><span>${remaining < 0 ? "Over budget" : "Remaining"}</span><strong>$${money(Math.abs(remaining))}</strong><p>${remaining < 0 ? "Estimated costs exceed your budget" : remaining === 0 ? "Your estimated budget is fully allocated" : "Available for flexibility"}</p></div>
    </section>
    <div class="budget-panels">
      <section class="budget-panel"><div class="eyebrow">Estimated allocation</div><h2>Where the trip budget goes</h2>
        <div class="donut-wrap"><div class="donut" style="background: conic-gradient(${stops})"><div class="donut-center"><span>Estimated</span><strong>$${money(total)}</strong></div></div>
          <div class="legend">${categories.map(([name, value], index) => `<div class="legend-row"><span class="legend-dot" style="background:${COLORS[index]}"></span><span>${name}</span><strong>$${money(value)}</strong><small>${total ? Math.round(value / total * 100) : 0}%</small></div>`).join("")}</div>
        </div>
      </section>
      <section class="budget-panel"><div class="eyebrow">Adjust estimates</div><h2>Trip cost details</h2><p class="muted small">Activity costs update automatically from your itinerary.</p>
        <div class="cost-list">${categories.filter(([name]) => name !== "Activities").map(([name, value]) => `<div class="cost-row"><label><strong>${name}</strong><span>Illustrative whole-trip estimate</span></label><div class="cost-input"><span>$</span><input type="number" min="0" aria-label="${name} estimate" value="${Number(value)}" data-cost="${name.toLowerCase()}"></div></div>`).join("")}</div>
        <div class="activity-cost-box"><span><strong>Activities</strong><br><span class="muted">Known costs from ${state.itinerary.reduce((sum, day) => sum + day.activities.length, 0)} itinerary items</span></span><strong>$${money(costs.activities)}</strong></div>
      </section>
    </div>
    <p class="muted small" style="margin-top:12px">Selected trip: ${dayCount} days and ${escapeHTML(state.preferences.travelers)} travelers. Estimates cover the three-day planning preview and use a two-traveler baseline unless manually adjusted. No live prices or bookings.</p>
  </main>`;
}

function savedTripsMarkup() {
  const favorites = DESTINATIONS.filter(destination => state.favorites.includes(destination.id));
  const trips = state.savedTrips;
  const content = state.savedTab === "trips"
    ? (trips.length
      ? `<div class="saved-trip-list">${trips.map(trip => `<article class="saved-trip-card"><div><div class="eyebrow">${escapeHTML(trip.destinationName)} · ${escapeHTML(trip.dateRange)}</div><h3>${escapeHTML(trip.tripName)}</h3><p>${trip.days.reduce((sum, day) => sum + day.activities.length, 0)} planned experiences · $${money(trip.activityCost)} known activity estimate</p></div><div class="saved-trip-actions"><button class="button button-small" type="button" data-action="open-saved-trip" data-id="${escapeHTML(trip.id)}">Open itinerary</button><button class="button button-small" type="button" data-action="delete-trip" data-id="${escapeHTML(trip.id)}">Delete</button></div></article>`).join("")}</div>`
      : `<div class="saved-empty"><div class="saved-icon" aria-hidden="true">♧</div><h2>Your first saved trip starts here</h2><p>Your current 3-day ${escapeHTML(selectedDestination().name)} itinerary is ready to save and reopen later.</p><button class="button button-primary button-small" type="button" data-action="save-trip">Save current trip</button><div style="display:flex;gap:6px;margin-top:3px"><button class="button button-small" type="button" data-action="go-itinerary">Go to itinerary</button></div></div>`)
    : (favorites.length
      ? `<div class="favorite-list">${favorites.map(destination => `<article class="favorite-card"><img src="${escapeHTML(destination.image)}" alt="${escapeHTML(destination.name)}"><div><h3>${escapeHTML(destination.name)}</h3><p>${escapeHTML(destination.country)} · ${escapeHTML(destination.region)}</p><button class="explore-link" type="button" data-action="explore" data-id="${destination.id}">Explore ${escapeHTML(destination.name)} <span>→</span></button></div></article>`).join("")}</div>`
      : `<div class="saved-empty"><div class="saved-icon" aria-hidden="true">♡</div><h2>Places to come back to</h2><p>Tap the heart on any destination to keep it close.</p><button class="button button-primary button-small" type="button" data-action="go-discover">Discover destinations →</button></div>`);
  return `<main class="page-main page-width">
    <div class="page-intro"><div class="eyebrow">Your travel shelf</div><h1>Saved for later</h1><p>${state.apiConnected ? "Your trips and favorites are private to your account." : "Offline trips and favorite destinations stay in this browser."}</p></div>
    <div class="saved-tabs">
      <button class="saved-tab ${state.savedTab === "trips" ? "active" : ""}" type="button" data-action="saved-tab" data-tab="trips">Trips <span class="count-bubble">${trips.length}</span></button>
      <button class="saved-tab ${state.savedTab === "favorites" ? "active" : ""}" type="button" data-action="saved-tab" data-tab="favorites">Favorite destinations <span class="count-bubble">${favorites.length}</span></button>
    </div>${content}
  </main>`;
}

function modalMarkup() {
  if (!state.modalOpen && !state.activityPickerOpen) return "";
  if (state.activityPickerOpen) {
    const choices = availableActivities();
    return `<div class="modal-backdrop" data-action="backdrop"><section class="preferences-modal activity-picker" role="dialog" aria-modal="true" aria-labelledby="picker-title" style="min-height:320px;grid-template-columns:1fr">
      <div class="modal-content"><button class="modal-close" type="button" aria-label="Close" data-action="close-activities">×</button><div class="eyebrow">Make the days your own</div><h2 id="picker-title">Add an experience</h2><p class="modal-subtitle">Choose where this activity belongs in your ${escapeHTML(selectedDestination().name)} itinerary.</p>
        <label class="form-label" for="activity-day">Add to day</label><select class="field-select" id="activity-day">${state.itinerary.map((day, index) => `<option value="${index}">Day ${index + 1} · ${escapeHTML(currentDateLabel(index))}</option>`).join("")}</select>
        <div class="saved-trip-list" style="margin-top:12px">${choices.map(activity => `<article class="saved-trip-card"><div><div class="eyebrow">${escapeHTML(activity.category)} · ${escapeHTML(activity.durationHours)} hours</div><h3>${escapeHTML(activity.name)}</h3><p>${escapeHTML(activity.description)} · ${activityCostLabel(activity)}</p></div><button class="button button-primary button-small" type="button" data-action="add-picker-activity" data-id="${escapeHTML(activity.id)}">Add</button></article>`).join("") || `<p class="muted small">${activityCatalogMessage()}</p>`}</div>
      </div>
    </section></div>`;
  }
  return `<div class="modal-backdrop" data-action="backdrop"><section class="preferences-modal" role="dialog" aria-modal="true" aria-labelledby="preferences-title">
    <aside class="modal-photo"><a href="#discover" class="wordmark">VOYA<span>.</span></a><div><h2>A good trip starts with what matters to you.</h2><p>Your interests. Your pace. Your next adventure.</p></div></aside>
    <form class="modal-content" data-form="preferences">
      <button class="modal-close" type="button" aria-label="Close preferences" data-action="close-preferences">×</button>
      <div class="eyebrow">Travel, your way</div><h2 id="preferences-title">Make this trip yours</h2><p class="modal-subtitle">Choose your interests, dates, and budget.</p>
      <span class="form-label">What draws you in?</span>
      <div class="interest-select-grid">${INTERESTS.map((interest, index) => `<button class="modal-interest ${state.preferences.interests.includes(interest) ? "selected" : ""}" type="button" data-action="modal-interest" data-interest="${interest}"><span aria-hidden="true">${["♧", "◉", "⚒", "♡", "△", "♡", "▤", "◷"][index]}</span>${interest}<span class="check">✓</span></button>`).join("")}</div>
      <div class="preference-fields">
        <label><span class="form-label">Region</span><select class="field-select" name="region">${["All regions", "Africa", "Americas", "Asia", "Europe", "Middle East", "Oceania"].map(value => `<option ${state.preferences.region === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
        <label><span class="form-label">Total trip budget (USD)</span><input class="field-input" type="number" name="totalBudget" min="0" value="${Number(state.preferences.totalBudget)}"></label>
        <label><span class="form-label">Travelers</span><input class="field-input" type="number" name="travelers" min="1" max="20" value="${state.preferences.travelers}"></label>
      </div>
      <div class="date-fields">
        <label><span class="form-label">Start date</span><input class="field-input" type="date" required name="startDate" value="${escapeHTML(state.preferences.startDate)}"></label>
        <label><span class="form-label">End date</span><input class="field-input" type="date" required name="endDate" value="${escapeHTML(state.preferences.endDate)}"></label>
      </div>
      <div class="more-preferences"><label for="pace-select">More preferences</label><select name="pace" id="pace-select"><option ${state.preferences.pace === "Relaxed" ? "selected" : ""}>Relaxed</option><option ${state.preferences.pace === "Balanced" ? "selected" : ""}>Balanced</option><option ${state.preferences.pace === "Packed" ? "selected" : ""}>Packed</option></select><select name="travelGroup" aria-label="Travel group"><option value="None" ${state.preferences.travelGroup === "None" ? "selected" : ""}>No preference</option><option ${state.preferences.travelGroup === "Solo" ? "selected" : ""}>Solo</option><option ${state.preferences.travelGroup === "Couple" ? "selected" : ""}>Couple</option><option ${state.preferences.travelGroup === "Family" ? "selected" : ""}>Family</option><option ${state.preferences.travelGroup === "Friends" ? "selected" : ""}>Friends</option></select></div>
      <p class="estimate-note"><span>ⓘ</span> Estimates use two travelers and three days; dates and party size do not reprice automatically. <u>More about estimates</u></p>
      <div class="modal-bottom"><button class="button" type="button" data-action="close-preferences">Cancel</button><button class="button button-primary" type="submit">Show destinations <span aria-hidden="true">→</span></button></div>
    </form>
  </section></div>`;
}

function render() {
  const locked = API_BASE_URL && (!account || !state.apiConnected);
  document.querySelector(".help-button").hidden = Boolean(locked);
  if (locked) {
    document.getElementById("app").innerHTML = accountMarkup();
    document.getElementById("modal-root").replaceChildren();
    return;
  }
  if (state.page === "itinerary" || state.activityPickerOpen) loadActivityCatalog();
  if (!["discover", "itinerary", "budget", "saved-trips"].includes(state.page)) state.page = "discover";
  const page = state.page === "discover" ? discoverMarkup()
    : state.page === "itinerary" ? itineraryMarkup()
      : state.page === "budget" ? budgetMarkup()
        : savedTripsMarkup();
  document.getElementById("app").innerHTML = `${navMarkup()}${backendStatusMarkup()}${page}${footerMarkup()}`;
  document.getElementById("modal-root").innerHTML = modalMarkup();
}

function notify(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

function backendStatusMarkup() {
  if (!API_BASE_URL) return `<div class="backend-status">Local preview only. Open the running VOYA server to sign in and save private trips.</div>`;
  if (state.apiConnected && !state.apiMessage.includes("unavailable") && !state.apiMessage.includes("using sample")) return "";
  return `<div class="backend-status ${state.apiConnected ? "connected" : "disconnected"}" role="status">${escapeHTML(state.apiMessage || "Connecting to backend…")}</div>`;
}

function navigate(page) {
  state.page = page;
  if (location.hash !== `#${page}`) location.hash = page;
  else render();
}

function toggleFavorite(id) {
  state.favorites = state.favorites.includes(id) ? state.favorites.filter(item => item !== id) : [...state.favorites, id];
  saveProfile({ favorites: state.favorites });
  persist();
  render();
}

const PACE_LIMITS = { Relaxed: 4, Balanced: 6, Packed: 8 };
function activityHours(activity) {
  return Number(activity.durationHours ?? activity.duration) || 0;
}
function canAddToDay(day, activity) {
  const pace = state.preferences.pace;
  const limit = PACE_LIMITS[pace] || 6;
  if (day.activities.reduce((sum, item) => sum + activityHours(item), 0) + activityHours(activity) <= limit) return true;
  alert(`Day ${day.day} would exceed the ${pace} pace limit of ${limit} hours. ${pace === "Packed" ? "Choose another day or remove an activity first. Packed is the maximum pace." : "Choose another day or change your trip pace in Discover > Edit preferences to add more activities."}`);
  return false;
}
function addCatalogActivity(id, dayIndex = 0) {
  const record = availableActivities().find(activity => activity.id === id);
  const day = state.itinerary[dayIndex];
  if (!record || !day) return;
  const activity = normalizeItinerary([{ day: day.day, activities: [record] }])[0].activities[0];
  activity.cost = record.cost;
  activity.time = suggestedActivityTime(record) || "Flexible";
  if (!canAddToDay(day, activity)) return;
  day.activities.push(activity);
  state.activityPickerOpen = false;
  persist();
  render();
  notify("Experience added to your itinerary.");
}

async function selectDestination(destinationId) {
  const destination = DESTINATIONS.find(item => item.id === destinationId);
  if (!destination) {
    notify("That destination is no longer available.");
    return;
  }
  state.destinationId = destinationId;
  state.tripName = `${destination.name} in early spring`;
  state.itinerary = buildItinerary(destinationId);
  persist();
  navigate("itinerary");

  if (!state.apiConnected) return;
  try {
    const result = await apiRequest("/itineraries/generate", {
      method: "POST",
      body: { destinationId, ...backendPreferences() }
    });
    if (!Array.isArray(result.days)) {
      throw new Error("The itinerary endpoint returned no day list.");
    }
    state.itinerary = normalizeItinerary(result.days);
    state.apiMessage = `Connected to backend · itinerary generated for ${destination.name}`;
    persist();
    render();
  } catch (error) {
    state.apiMessage = `Connected to backend · using sample itinerary: ${error.message}`;
    render();
    notify("The API itinerary could not be generated; the sample itinerary is still available.");
  }
}

async function generateNewSuggestion() {
  if (!state.apiConnected) {
    state.itinerary = buildItinerary(state.destinationId);
    persist();
    render();
    notify("A fresh sample itinerary suggestion is ready.");
    return;
  }
  try {
    const result = await apiRequest("/itineraries/generate", {
      method: "POST",
      body: { destinationId: state.destinationId, ...backendPreferences() }
    });
    if (!Array.isArray(result.days)) {
      throw new Error("The itinerary endpoint returned no day list.");
    }
    state.itinerary = normalizeItinerary(result.days);
    state.apiMessage = `Connected to backend · new itinerary suggestion generated`;
    persist();
    render();
  } catch (error) {
    state.apiMessage = `Connected to backend · using sample itinerary: ${error.message}`;
    render();
    notify("The API suggestion failed; your current itinerary was kept.");
  }
}

document.addEventListener("click", async event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id, interest, tab } = button.dataset;
  if (action === "backdrop" && event.target !== button) return;
  switch (action) {
    case "switch-account":
      accountScreen = accountScreen === "register" ? "login" : "register";
      render();
      document.querySelector('[name="email"]').focus();
      break;
    case "retry-account": resetPage(); break;
    case "logout": await signOut(); break;
    case "backdrop":
      state.modalOpen = false;
      state.activityPickerOpen = false;
      render();
      break;
    case "open-preferences": state.modalOpen = true; render(); break;
    case "close-preferences": state.modalOpen = false; render(); break;
    case "modal-interest":
      state.preferences.interests = state.preferences.interests.includes(interest)
        ? state.preferences.interests.filter(value => value !== interest)
        : [...state.preferences.interests, interest];
      button.classList.toggle("selected", state.preferences.interests.includes(interest));
      break;
    case "favorite": toggleFavorite(id); break;
    case "explore": void selectDestination(id); break;
    case "interest-filter":
      state.selectedInterestFilters = state.selectedInterestFilters.includes(interest)
        ? state.selectedInterestFilters.filter(value => value !== interest)
        : [...state.selectedInterestFilters, interest];
      state.visibleCount = 9;
      render();
      break;
    case "clear-filters":
      state.query = "";
      state.discoveryRegion = "All regions";
      state.discoveryBudget = "Any";
      state.selectedCountry = "All countries";
      state.selectedInterestFilters = [];
      state.visibleCount = 9;
      render();
      break;
    case "load-more": state.visibleCount = Math.min(filteredDestinations().length, state.visibleCount + 3); render(); break;
    case "save-trip": saveCurrentTrip(); break;
    case "regenerate":
      if (confirm("Replace the activities in this itinerary with a fresh suggestion?")) {
        void generateNewSuggestion();
      }
      break;
    case "open-activities": state.activityPickerOpen = true; loadActivityCatalog(true); render(); break;
    case "close-activities": state.activityPickerOpen = false; render(); break;
    case "add-picker-activity": addCatalogActivity(id, Number(document.getElementById("activity-day").value)); break;
    case "add-template": state.activityPickerOpen = true; loadActivityCatalog(true); render(); break;
    case "move-activity": {
      const dayIndex = Number(button.dataset.day);
      const index = Number(button.dataset.index);
      const direction = Number(button.dataset.direction);
      const target = index + direction;
      if (target >= 0 && target < state.itinerary[dayIndex].activities.length) {
        const [activity] = state.itinerary[dayIndex].activities.splice(index, 1);
        state.itinerary[dayIndex].activities.splice(target, 0, activity);
        persist();
        render();
      }
      break;
    }
    case "remove-activity": {
      state.itinerary[Number(button.dataset.day)].activities.splice(Number(button.dataset.index), 1);
      persist();
      render();
      break;
    }
    case "saved-tab": state.savedTab = tab; render(); break;
    case "go-itinerary": navigate("itinerary"); break;
    case "go-discover": navigate("discover"); break;
    case "open-saved-trip": {
      const trip = state.savedTrips.find(item => item.id === id);
      if (trip) {
        state.destinationId = trip.destinationId;
        state.tripName = trip.tripName;
        state.itinerary = JSON.parse(JSON.stringify(trip.days));
        if (trip.costOverrides) state.costOverrides[trip.destinationId] = { ...trip.costOverrides };
        state.preferences = { ...state.preferences, ...trip.preferences };
        persist();
        navigate("itinerary");
      }
      break;
    }
    case "delete-trip":
      if (confirm("Delete this saved trip?")) {
        const trip = state.savedTrips.find(item => item.id === id);
        if (state.apiConnected && trip?._id) {
          try { await apiRequest(`/trips/${trip._id}`, { method: "DELETE" }); }
          catch (error) { alert(error.message); break; }
        }
        state.savedTrips = state.savedTrips.filter(trip => trip.id !== id);
        persist();
        render();
        notify("Saved trip deleted.");
      }
      break;
    case "help": notify(account ? "Preferences and favorites sync automatically. Use Save trip to keep your itinerary." : "Local preview only. Changes stay in this browser."); break;
    default: break;
  }
});

document.addEventListener("input", event => {
  const target = event.target;
  if (target.matches('[data-input="query"]')) {
    state.query = target.value;
    state.visibleCount = 9;
    const selection = [target.selectionStart, target.selectionEnd];
    render();
    const input = document.querySelector('[data-input="query"]');
    input.focus();
    input.setSelectionRange(...selection);
  }
});

document.addEventListener("change", event => {
  const target = event.target;
  if (target.dataset.select === "region") {
    state.discoveryRegion = target.value;
    state.selectedCountry = "All countries";
    state.visibleCount = 9;
    render();
  } else if (target.dataset.select === "country") {
    state.selectedCountry = target.value;
    state.visibleCount = 9;
    render();
  } else if (target.dataset.select === "budget") {
    state.discoveryBudget = target.value === "Any budget" ? "Any" : target.value;
    state.visibleCount = 9;
    render();
  } else if (target.dataset.cost) {
    const key = target.dataset.cost;
    state.costOverrides[state.destinationId] ||= {};
    state.costOverrides[state.destinationId][key] = Math.max(0, Number(target.value) || 0);
    persist();
    render();
  } else if (target.id === "total-budget") {
    state.preferences.totalBudget = Math.max(0, Number(target.value) || 0);
    saveProfile({ preferences: backendPreferences() });
    persist();
    render();
  } else if (target.dataset.change === "move-day") {
    const from = Number(target.dataset.day);
    const to = Number(target.value);
    if (from === to) return;
    const activityToMove = state.itinerary[from]?.activities[Number(target.dataset.index)];
    if (!activityToMove || !state.itinerary[to]) return;
    if (!canAddToDay(state.itinerary[to], activityToMove)) { target.value = String(from); return; }
    const [activity] = state.itinerary[from].activities.splice(Number(target.dataset.index), 1);
    state.itinerary[to].activities.push(activity);
    persist();
    render();
  }
});

document.addEventListener("submit", event => {
  const form = event.target;
  if (form.dataset.form === "account") {
    event.preventDefault();
    void submitAccount(form);
    return;
  }
  if (form.dataset.form === "preferences") {
    event.preventDefault();
    const formData = new FormData(form);
    const endDate = String(formData.get("endDate"));
    const startDate = String(formData.get("startDate"));
    if (endDate < startDate) {
      notify("End date must be on or after the start date.");
      return;
    }
    state.preferences = {
      ...state.preferences,
      region: String(formData.get("region")),
      totalBudget: Math.max(0, Number(formData.get("totalBudget")) || 0),
      travelers: Math.max(1, Number(formData.get("travelers")) || 1),
      startDate,
      endDate,
      pace: String(formData.get("pace")),
      travelGroup: String(formData.get("travelGroup"))
    };
    saveProfile({ preferences: backendPreferences() });
    state.modalOpen = false;
    state.selectedInterestFilters = [];
    state.discoveryRegion = state.preferences.region;
    state.selectedCountry = "All countries";
    state.visibleCount = 9;
    persist();
    render();
    document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
    if (state.apiConnected) void refreshRecommendations();
    return;
  }

});

async function refreshSavedTrips() {
  const result = await apiRequest("/trips");
  state.savedTrips = result.trips.map(trip => ({
    ...trip, id: trip._id, days: normalizeItinerary(trip.days),
    preferences: { ...DEFAULT_PREFS, ...trip.preferences, pace: trip.preferences.tripPace },
    dateRange: `${trip.preferences.startDate || ""} – ${trip.preferences.endDate || ""}`,
    activityCost: trip.summary?.totalActivityCost ?? 0
  }));
  persist();
}
async function saveCurrentTrip() {
  if (state.apiConnected) {
    const body = {
      destinationId: state.destinationId, destinationName: selectedDestination().name,
      tripName: state.tripName, preferences: backendPreferences(),
      costOverrides: state.costOverrides[state.destinationId] || {},
      days: state.itinerary.map(day => ({ ...day, activities: day.activities.map(activity => ({ ...activity, durationHours: activityHours(activity) })) })),
      isCustomized: true
    };
    try {
      const existing = state.savedTrips.find(trip => trip._id && trip.destinationId === state.destinationId && trip.tripName === state.tripName);
      if (existing) await apiRequest(`/trips/${existing._id}`, { method: "PUT", body });
      else await apiRequest("/trips", { method: "POST", body });
      await refreshSavedTrips();
      render(); notify("Your trip is saved to your account.");
    } catch (error) { alert(error.message); }
    return;
  }
  const existingIndex = state.savedTrips.findIndex(trip => trip.destinationId === state.destinationId && trip.tripName === state.tripName);
  const trip = {
    id: existingIndex >= 0 ? state.savedTrips[existingIndex].id : `trip-${Date.now()}`,
    destinationId: state.destinationId,
    destinationName: selectedDestination().name,
    tripName: state.tripName,
    dateRange: tripDateRange(),
    preferences: { ...state.preferences },
    days: JSON.parse(JSON.stringify(state.itinerary)),
    activityCost: totalActivityCost()
  };
  if (existingIndex >= 0) state.savedTrips[existingIndex] = trip;
  else state.savedTrips.unshift(trip);
  persist();
  render();
  notify("Your trip is saved on this device.");
}

window.addEventListener("hashchange", () => {
  state.page = location.hash.slice(1) || "discover";
  render();
});

render();
if (API_BASE_URL) void restoreAccount();
