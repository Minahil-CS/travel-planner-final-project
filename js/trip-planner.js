document.addEventListener("DOMContentLoaded", () => {

  const STORAGE_KEY = "planner_trips";

  let currentStep = 1;
  let adults = 1;
  let children = 0;
  let tripType = "Solo";
  let travelMode = "Flight";
  let preferences = [];
  let editingTripId = null;

  const form = document.getElementById("tripPlannerForm");
  const destination = document.getElementById("tripPlannerDestination");
  const startDate = document.getElementById("tripPlannerStartDate");
  const endDate = document.getElementById("tripPlannerEndDate");
  const steps = document.querySelectorAll(".trip-planner-step");

  function getTrips() {
    try {
      const trips = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(trips) ? trips : [];
    } catch (error) {
      console.error("Unable to read saved trips:", error);
      return [];
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function formatDate(date) {
    if (!date) return "Not selected";

    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function getDuration(start, end) {
    if (!start || !end) return 0;

    const first = new Date(start + "T00:00:00");
    const last = new Date(end + "T00:00:00");

    return Math.round((last - first) / 86400000) + 1;
  }

  function updateDuration() {
    const durationElement = document.getElementById("tripPlannerLiveDuration");

    const start = startDate.value;
    const end = endDate.value;

    if (!start || !end) {
      durationElement.textContent = "Select your travel dates";
      return;
    }

    const duration = getDuration(start, end);

    durationElement.textContent = duration > 0
      ? `${duration} ${duration === 1 ? "day" : "days"}`
      : "Please check your dates";
  }

  startDate.addEventListener("change", () => {
    endDate.min = startDate.value;
    updateDuration();
  });

  endDate.addEventListener("change", updateDuration);

  function showStep(step) {
    currentStep = step;

    steps.forEach(section => {
      section.classList.toggle(
        "active",
        Number(section.dataset.step) === step
      );
    });

    document.getElementById("tripPlannerStepCount").textContent =
      `STEP ${step} OF 4`;

    document.getElementById("tripPlannerProgressFill").style.width =
      `${step * 25}%`;

    document.querySelectorAll(".trip-planner-progress-label").forEach((label, index) => {
      label.classList.toggle("active", index < step);
    });

    document.querySelectorAll(".trip-planner-error").forEach(error => {
      error.textContent = "";
    });

    if (step === 4) {
      updateReview();
    }

    updateDuration();
  }

  function validateStep(step) {
    const errorElement = document.getElementById(
      `tripPlannerStep${step}Error`
    );

    errorElement.textContent = "";

    if (step === 1) {
      if (!destination.value.trim()) {
        errorElement.textContent = "Please enter your destination.";
        destination.focus();
        return false;
      }

      if (!startDate.value || !endDate.value) {
        errorElement.textContent = "Please select both travel dates.";
        return false;
      }

      if (endDate.value < startDate.value) {
        errorElement.textContent =
          "End date cannot be before the start date.";
        endDate.focus();
        return false;
      }
    }

    if (step === 2 && adults < 1) {
      errorElement.textContent =
        "At least one adult is required for your trip.";
      return false;
    }

    return true;
  }

  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
      if (validateStep(currentStep)) {
        showStep(Number(button.dataset.next));
      }
    });
  });

  document.querySelectorAll("[data-prev]").forEach(button => {
    button.addEventListener("click", () => {
      showStep(Number(button.dataset.prev));
    });
  });

  document.querySelectorAll("[data-edit]").forEach(button => {
    button.addEventListener("click", () => {
      showStep(Number(button.dataset.edit));
    });
  });

  document.querySelectorAll("[data-counter]").forEach(button => {
    button.addEventListener("click", () => {
      const type = button.dataset.counter;
      const change = Number(button.dataset.change);

      if (type === "adults") {
        adults = Math.max(0, adults + change);
        document.getElementById("tripPlannerAdults").textContent = adults;
      }

      if (type === "children") {
        children = Math.max(0, children + change);
        document.getElementById("tripPlannerChildren").textContent = children;
      }
    });
  });

  document.querySelectorAll("[data-type]").forEach(button => {
    button.addEventListener("click", () => {
      tripType = button.dataset.type;

      document.querySelectorAll("[data-type]").forEach(option => {
        option.classList.toggle("selected", option === button);
      });
    });
  });

  document.querySelectorAll("[data-mode]").forEach(button => {
    button.addEventListener("click", () => {
      travelMode = button.dataset.mode;

      document.querySelectorAll("[data-mode]").forEach(option => {
        option.classList.toggle("selected", option === button);
      });
    });
  });

  document.querySelectorAll("[data-preference]").forEach(button => {
    button.addEventListener("click", () => {
      const preference = button.dataset.preference;

      if (preferences.includes(preference)) {
        preferences = preferences.filter(item => item !== preference);
        button.classList.remove("selected");
      } else {
        preferences.push(preference);
        button.classList.add("selected");
      }
    });
  });

  function updateReview() {
    const duration = getDuration(startDate.value, endDate.value);

    document.getElementById("tripPlannerReviewDestination").innerHTML = `
      <div class="trip-planner-review-content">
        <strong>${escapeHTML(destination.value.trim())}</strong><br>
        ${formatDate(startDate.value)} – ${formatDate(endDate.value)}<br>
        Duration: ${duration} ${duration === 1 ? "day" : "days"}
      </div>
    `;

    document.getElementById("tripPlannerReviewTravelers").innerHTML = `
      <div class="trip-planner-review-content">
        Adults: ${adults}<br>
        Children: ${children}<br>
        Trip type: ${escapeHTML(tripType)}<br>
        Total travelers: ${adults + children}
      </div>
    `;

    document.getElementById("tripPlannerReviewPreferences").innerHTML = `
      <div class="trip-planner-review-content">
        Transport: ${escapeHTML(travelMode)}<br>
        Interests: ${
          preferences.length
            ? preferences.map(escapeHTML).join(", ")
            : "No specific preferences selected"
        }
      </div>
    `;

    document.getElementById("tripPlannerSaveButton").textContent =
      editingTripId ? "💚 Update Trip" : "💚 Save Trip";
  }

  function resetForm() {
    form.reset();

    adults = 1;
    children = 0;
    tripType = "Solo";
    travelMode = "Flight";
    preferences = [];
    editingTripId = null;

    document.getElementById("tripPlannerAdults").textContent = "1";
    document.getElementById("tripPlannerChildren").textContent = "0";

    document.querySelectorAll("[data-type]").forEach(button => {
      button.classList.toggle("selected", button.dataset.type === "Solo");
    });

    document.querySelectorAll("[data-mode]").forEach(button => {
      button.classList.toggle("selected", button.dataset.mode === "Flight");
    });

    document.querySelectorAll("[data-preference]").forEach(button => {
      button.classList.remove("selected");
    });

    document.getElementById("tripPlannerSaveButton").textContent = "💚 Save Trip";

    endDate.removeAttribute("min");
    updateDuration();
    showStep(1);
  }

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!validateStep(1) || !validateStep(2)) {
      showStep(1);
      return;
    }

    const errorElement = document.getElementById("tripPlannerStep4Error");
    errorElement.textContent = "";

    const trips = getTrips();

    const tripData = {
      id: editingTripId || (
        window.crypto && crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString()
      ),
      destination: destination.value.trim(),
      startDate: startDate.value,
      endDate: endDate.value,
      duration: getDuration(startDate.value, endDate.value),
      adults,
      children,
      tripType,
      travelMode,
      preferences: [...preferences]
    };

    const existingIndex = trips.findIndex(
      trip => trip.id === editingTripId
    );

    if (existingIndex >= 0) {
      trips[existingIndex] = tripData;
    } else {
      trips.push(tripData);
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));

      alert(editingTripId
        ? "Your trip has been updated successfully!"
        : "Your trip has been saved successfully!");

      resetForm();
      renderSavedTrips();

    } catch (error) {
      console.error("Unable to save trip:", error);
      errorElement.textContent =
        "Unable to save your trip. Please check your browser storage.";
    }
  });

  function renderSavedTrips() {
    const container = document.getElementById("tripPlannerSavedTrips");
    const trips = getTrips();

    document.getElementById("tripPlannerTripCount").textContent =
      `${trips.length} ${trips.length === 1 ? "Trip" : "Trips"}`;

    if (trips.length === 0) {
      container.innerHTML = `
        <div class="trip-planner-empty">
          <span>🧳</span>
          <h3>No trips saved yet</h3>
          <p>Your next adventure is just a few clicks away!</p>
        </div>
      `;

      updateCountdown(trips);
      return;
    }

    container.innerHTML = trips.map(trip => `
      <article class="trip-planner-saved-card">
        <div class="trip-planner-saved-card-top">
          <span>🌍</span>
          <h3>${escapeHTML(trip.destination)}</h3>
        </div>

        <div class="trip-planner-saved-card-body">
          <p>📅 ${formatDate(trip.startDate)} – ${formatDate(trip.endDate)}</p>
          <p>⏱ ${trip.duration} ${trip.duration === 1 ? "day" : "days"}</p>
          <p>👥 ${trip.adults} Adults, ${trip.children} Children</p>
          <p>🧭 ${escapeHTML(trip.tripType)}</p>
          <p>🚗 ${escapeHTML(trip.travelMode)}</p>

          <div class="trip-planner-saved-card-actions">
            <button class="btn btn-outline" data-action="edit" data-id="${escapeHTML(trip.id)}">
              ✏ Edit
            </button>
            <button class="btn btn-danger" data-action="delete" data-id="${escapeHTML(trip.id)}">
              🗑 Delete
            </button>
          </div>
        </div>
      </article>
    `).join("");

    updateCountdown(trips);
  }

  function editTrip(id) {
    const trip = getTrips().find(item => item.id === id);
    if (!trip) return;

    editingTripId = trip.id;

    destination.value = trip.destination;
    startDate.value = trip.startDate;
    endDate.value = trip.endDate;
    endDate.min = trip.startDate;

    adults = trip.adults;
    children = trip.children;
    tripType = trip.tripType;
    travelMode = trip.travelMode;
    preferences = [...trip.preferences];

    document.getElementById("tripPlannerAdults").textContent = adults;
    document.getElementById("tripPlannerChildren").textContent = children;

    document.querySelectorAll("[data-type]").forEach(button => {
      button.classList.toggle("selected", button.dataset.type === tripType);
    });

    document.querySelectorAll("[data-mode]").forEach(button => {
      button.classList.toggle("selected", button.dataset.mode === travelMode);
    });

    document.querySelectorAll("[data-preference]").forEach(button => {
      button.classList.toggle(
        "selected",
        preferences.includes(button.dataset.preference)
      );
    });

    updateDuration();
    showStep(1);

    document.getElementById("tripPlannerFormCard").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function deleteTrip(id) {
    if (!confirm("Are you sure you want to delete this trip?")) return;

    const trips = getTrips().filter(trip => trip.id !== id);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));

      if (editingTripId === id) {
        resetForm();
      }

      renderSavedTrips();
    } catch (error) {
      alert("Unable to delete the trip. Please try again.");
      console.error(error);
    }
  }

  document.getElementById("tripPlannerSavedTrips").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const id = button.dataset.id;

    if (button.dataset.action === "edit") {
      editTrip(id);
    }

    if (button.dataset.action === "delete") {
      deleteTrip(id);
    }
  });

  function updateCountdown(trips) {
    const countdownText = document.getElementById("tripPlannerCountdownText");
    const countdownDestination = document.getElementById("tripPlannerCountdownDestination");

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingTrips = trips
      .filter(trip => {
        const date = new Date(trip.startDate + "T00:00:00");
        return !Number.isNaN(date.getTime()) && date >= today;
      })
      .sort((a, b) => a.startDate.localeCompare(b.startDate));

    if (upcomingTrips.length === 0) {
      countdownText.textContent = trips.length
        ? "All your planned trips have started or passed!"
        : "Your next adventure awaits!";

      countdownDestination.textContent = trips.length
        ? "Create a new trip to plan your next journey."
        : "Save a trip to see your countdown.";

      return;
    }

    const nextTrip = upcomingTrips[0];
    const tripDate = new Date(nextTrip.startDate + "T00:00:00");
    const daysLeft = Math.round((tripDate - today) / 86400000);

    countdownText.textContent = daysLeft === 0
      ? "Your trip starts today! 🎉"
      : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left!`;

    countdownDestination.textContent =
      `Next destination: ${nextTrip.destination}`;
  }

  document.getElementById("tripPlannerPrintButton").addEventListener("click", () => {
    if (getTrips().length === 0) {
      alert("Please save at least one trip before printing.");
      return;
    }

    window.print();
  });

  showStep(1);
  renderSavedTrips();

});
