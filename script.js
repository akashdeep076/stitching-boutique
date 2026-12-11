// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Service Category Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.category;

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");

    serviceCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

// Set minimum selectable appointment date to today
const preferredDateInput = document.getElementById("preferredDate");
if (preferredDateInput) {
  const todayISO = new Date().toISOString().split("T")[0];
  preferredDateInput.min = todayISO;
}

// Appointment Form Validation & Confirmation
const bookingForm = document.getElementById("bookingForm");
const confirmationBox = document.getElementById("formConfirmation");

if (bookingForm && confirmationBox) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("clientName");
    const phoneInput = document.getElementById("clientPhone");
    const garmentInput = document.getElementById("garmentType");
    const dateInput = document.getElementById("preferredDate");

    const nameError = document.getElementById("nameError");
    const phoneError = document.getElementById("phoneError");
    const dateError = document.getElementById("dateError");

    nameError.textContent = "";
    phoneError.textContent = "";
    dateError.textContent = "";
    confirmationBox.hidden = true;

    let isValid = true;

    const nameVal = nameInput.value.trim();
    const digitsOnly = phoneInput.value.replace(/\D/g, "");
    const dateVal = dateInput.value;

    if (nameVal.length < 2) {
      nameError.textContent = "Please enter your full name.";
      isValid = false;
    }

    if (digitsOnly.length < 10) {
      phoneError.textContent = "Please enter a valid phone number (at least 10 digits).";
      isValid = false;
    }

    if (!dateVal) {
      dateError.textContent = "Please select a preferred appointment date.";
      isValid = false;
    }

    if (!isValid) return;

    confirmationBox.hidden = false;
    confirmationBox.innerHTML = `
      <strong>Request received for ${escapeHTML(nameVal)}.</strong>
      We have noted your interest in <strong>${escapeHTML(garmentInput.value)}</strong>
      for <strong>${escapeHTML(dateVal)}</strong> and will reach out shortly to confirm your slot.
    `;

    bookingForm.reset();
    if (preferredDateInput) {
      preferredDateInput.min = new Date().toISOString().split("T")[0];
    }
  });
}

function escapeHTML(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Dynamic Copyright Year
const yearSpan = document.getElementById("currentYear");
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}