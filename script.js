const cardsContainer = document.querySelector("#roadCards");
const searchInput = document.querySelector("#searchInput");
const conditionFilter = document.querySelector("#conditionFilter");
const sortSelect = document.querySelector("#sortSelect");
const summary = document.querySelector("#summary");
const emptyMessage = document.querySelector("#emptyMessage");
const loadError = document.querySelector("#loadError");
const reportForm = document.querySelector("#reportForm");

let roadRecords = [];
let favorites = JSON.parse(localStorage.getItem("thimiRoadFavorites") || "[]");

const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

const saveFavorites = () => localStorage.setItem("thimiRoadFavorites", JSON.stringify(favorites));


const getVisibleRecords = () => {
  const query = searchInput.value.trim().toLowerCase();
  const condition = conditionFilter.value;

  let visible = roadRecords.filter((record) => {
    const searchable = [
      record.tole,
      record.damage,
      record.severity,
      record.maintenance
    ].join(" ").toLowerCase();

    return searchable.includes(query);
  });

  if (sortSelect.value === "asc") {
    visible.sort((a, b) =>
      Number(a.damagedLength) - Number(b.damagedLength)
    );
  }

  if (sortSelect.value === "desc") {
    visible.sort((a, b) =>
      Number(b.damagedLength) - Number(a.damagedLength)
    );
  }

  return visible;
};



const render = () => {
  const visible = getVisibleRecords();

  cardsContainer.innerHTML = visible.map((record) => {
    const isFavorite = favorites.includes(record.id);

    const severityClass =
      record.condition === "Good"
        ? "good"
        : (record.condition === "Damaged" ||
           record.condition === "Severely damaged" ? "bad" : "");

    return `
      <article class="road-card">
        <h3>${escapeHTML(record.tole)}</h3>

        <p class="card-meta">
          Tole: ${escapeHTML(record.tole)}
        </p>

        <p>
          <span class="tag ${severityClass}">
            ${escapeHTML(record.condition)}
          </span>
        </p>

        <p><strong>Damage:</strong> ${escapeHTML(record.damage)}</p>

        <p><strong>Severity:</strong> ${escapeHTML(record.severity)}</p>

        <p><strong>Damaged length:</strong>
          ${escapeHTML(record.damagedLength)} m
        </p>

        <p><strong>Maintenance:</strong>
          ${escapeHTML(record.maintenance)}
        </p>

        <p class="card-meta">
          Last checked: ${escapeHTML(record.lastChecked)}
        </p>

        <button class="favorite" type="button"
          data-favorite-id="${escapeHTML(record.id)}"
          aria-pressed="${isFavorite}">
          ${isFavorite ? "Remove favourite" : "Save favourite"}
        </button>
      </article>
    `;
  }).join("");

  emptyMessage.hidden = visible.length !== 0;

  const damagedCount = visible.filter(
    record => record.condition !== "Good"
  ).length;

  const totalLength = visible.reduce(
    (total, record) => total + (Number(record.damagedLength) || 0),
    0
  );

  summary.textContent =
    `${visible.length} of ${roadRecords.length} road reports shown · ` +
    `${damagedCount} damaged roads · ${totalLength} m combined damaged length`;
};


const loadRoadData = async () => {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("data.json must contain an array");
    roadRecords = data;
    render();
    if (roadRecords.length === 0) {
      summary.textContent = "No field records have been added yet. Collect and verify at least 15 road observations, then add them to data.json.";
    }
  } catch (error) {
    loadError.hidden = false;
    summary.textContent = "Road data is unavailable.";
    console.error("Could not load data.json:", error);
  }
};

[searchInput, conditionFilter, sortSelect].forEach((control) => control.addEventListener("input", render));

cardsContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-favorite-id]");
  if (!button) return;
  const id = Number(button.dataset.favoriteId);
  favorites = favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id];
  saveFavorites();
  render();
});

reportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formError = document.querySelector("#formError");
  const formSuccess = document.querySelector("#formSuccess");
  const formData = new FormData(reportForm);
  const suggestion = Object.fromEntries(formData.entries());
  formError.textContent = "";
  formSuccess.textContent = "";

  if (suggestion.roadName.trim().length < 3 || suggestion.location.trim().length < 3 ||
      !suggestion.damageType || !suggestion.severity || suggestion.details.trim().length < 10) {
    formError.textContent = "Please complete every field. Road name and location need at least 3 characters; details need at least 10.";
    return;
  }

  const saved = JSON.parse(localStorage.getItem("thimiRoadSuggestions") || "[]");
  saved.push({ ...suggestion, submittedAt: new Date().toISOString(), verified: false });
  localStorage.setItem("thimiRoadSuggestions", JSON.stringify(saved));
  reportForm.reset();
  formSuccess.textContent = "Your suggestion has been saved in this browser. It is unverified and has not been added to the public road records.";
});

loadRoadData();
