
document.addEventListener("DOMContentLoaded", () => {
  const cardsContainer = document.querySelector("#roadCards");
  const searchInput = document.querySelector("#searchInput");
  const conditionFilter = document.querySelector("#conditionFilter");
  const sortSelect = document.querySelector("#sortSelect");
  const summary = document.querySelector("#summary");
  const emptyMessage = document.querySelector("#emptyMessage");
  const loadError = document.querySelector("#loadError");
  const reportForm = document.querySelector("#reportForm");

  let roadRecords = [];
  let favorites = JSON.parse(
    localStorage.getItem("thimiRoadFavorites") || "[]"
  );

  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));

  const saveFavorites = () => {
    localStorage.setItem(
      "thimiRoadFavorites",
      JSON.stringify(favorites)
    );
  };

  // Convert severity into a condition label.
const getCondition = (record) => {
  const severity = String(record.severity || "").toLowerCase();

  if (severity === "high") return "Severely damaged";
  if (severity === "medium") return "Damaged";
  if (severity === "low") return "Good";

  return "Unknown";
};

  const getVisibleRecords = () => {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const condition = conditionFilter?.value || "all";

    let visible = roadRecords.filter((record) => {
      const searchable = [
        record.tole,
        record.damage,
        record.severity,
        record.maintenance,
        record.lastChecked
      ].join(" ").toLowerCase();

      const matchesSearch = searchable.includes(query);

      const matchesCondition =
        condition === "all" ||
        getCondition(record) === condition;

      return matchesSearch && matchesCondition;
    });

    if (sortSelect?.value === "asc") {
      visible.sort((a, b) =>
        Number(a.damagedLength) - Number(b.damagedLength)
      );
    }

    if (sortSelect?.value === "desc") {
      visible.sort((a, b) =>
        Number(b.damagedLength) - Number(a.damagedLength)
      );
    }

    return visible;
  };

  const render = () => {
    if (!cardsContainer) {
      console.error("HTML element #roadCards was not found.");
      return;
    }

    const visible = getVisibleRecords();

    cardsContainer.innerHTML = visible.map((record) => {
      const isFavorite = favorites.includes(record.id);
      const condition = getCondition(record);

      const severityClass =
        condition === "Good" ? "good" :
        condition === "Unknown" ? "" : "bad";

      return `
        <article class="road-card">
          <h3>${escapeHTML(record.tole || "Unknown Tole")}</h3>

          <p class="card-meta">
            Tole: ${escapeHTML(record.tole || "Not provided")}
          </p>

          <p>
            <span class="tag ${severityClass}">
              ${escapeHTML(condition)}
            </span>
          </p>

          <p><strong>Damage:</strong>
            ${escapeHTML(record.damage || "Not provided")}
          </p>

          <p><strong>Severity:</strong>
            ${escapeHTML(record.severity || "Not provided")}
          </p>

          <p><strong>Damaged length:</strong>
            ${escapeHTML(record.damagedLength ?? "Not provided")} m
          </p>

          <p><strong>Maintenance:</strong>
            ${escapeHTML(record.maintenance || "Not provided")}
          </p>

          <p class="card-meta">
            Last checked:
            ${escapeHTML(record.lastChecked || "Not provided")}
          </p>

          <button class="favorite" type="button"
            data-favorite-id="${escapeHTML(record.id)}"
            aria-pressed="${isFavorite}">
            ${isFavorite ? "Remove favourite" : "Save favourite"}
          </button>
        </article>
      `;
    }).join("");

    if (emptyMessage) {
      emptyMessage.hidden = visible.length !== 0;
    }

    const damagedCount = visible.filter(
      record => getCondition(record) !== "Good"
    ).length;

    const totalLength = visible.reduce(
      (total, record) =>
        total + (Number(record.damagedLength) || 0),
      0
    );

    if (summary) {
      summary.textContent =
        `${visible.length} of ${roadRecords.length} road reports shown · ` +
        `${damagedCount} damaged roads · ` +
        `${totalLength} m combined damaged length`;
    }
  };

  const loadRoadData = async () => {
    try {
      const response = await fetch("./data.json");

      if (!response.ok) {
        throw new Error(`Could not load data.json: HTTP ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("data.json must contain an array.");
      }

      roadRecords = data;

      console.log("Road data loaded:", roadRecords);

      render();

    } catch (error) {
      if (loadError) {
        loadError.hidden = false;
        loadError.textContent = "Unable to load road data.";
      }

      if (summary) {
        summary.textContent = "Road data is unavailable.";
      }

      console.error("Road data error:", error);
    }
  };

  [searchInput, conditionFilter, sortSelect].forEach((control) => {
    control?.addEventListener("input", render);
    control?.addEventListener("change", render);
  });

  cardsContainer?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-favorite-id]");

    if (!button) return;

    const id = Number(button.dataset.favoriteId);

    favorites = favorites.includes(id)
      ? favorites.filter(item => item !== id)
      : [...favorites, id];

    saveFavorites();
    render();
  });

  if (reportForm) {
    reportForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const formError = document.querySelector("#formError");
      const formSuccess = document.querySelector("#formSuccess");

      const formData = new FormData(reportForm);
      const suggestion = Object.fromEntries(formData.entries());

      if (formError) formError.textContent = "";
      if (formSuccess) formSuccess.textContent = "";

      if (
        (suggestion.roadName || "").trim().length < 3 ||
        (suggestion.location || "").trim().length < 3 ||
        !suggestion.damageType ||
        !suggestion.severity ||
        (suggestion.details || "").trim().length < 10
      ) {
        if (formError) {
          formError.textContent = "Please complete every field correctly.";
        }
        return;
      }

      const saved = JSON.parse(
        localStorage.getItem("thimiRoadSuggestions") || "[]"
      );

      saved.push({
        ...suggestion,
        submittedAt: new Date().toISOString(),
        verified: false
      });

      localStorage.setItem(
        "thimiRoadSuggestions",
        JSON.stringify(saved)
      );

      reportForm.reset();

      if (formSuccess) {
        formSuccess.textContent =
          "Your suggestion has been saved in this browser.";
      }
    });
  }

  loadRoadData();
});
