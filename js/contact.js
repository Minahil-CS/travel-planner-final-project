document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const charCounter = document.getElementById("charCounter");
  const successBanner = document.getElementById("successBanner");

  const MAX_MESSAGE_LENGTH = 500;
  const MIN_MESSAGE_LENGTH = 20;

  // Apply green (valid) or red (invalid) classes and inline error text
  function setValidationState(input, errorId, isValid, message = "") {
    const errorEl = document.getElementById(errorId);
    if (isValid) {
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
      errorEl.textContent = "";
    } else {
      input.classList.remove("is-valid");
      input.classList.add("is-invalid");
      errorEl.textContent = message;
    }
    return isValid;
  }

  function validateFullName() {
    const value = fullNameInput.value.trim();
    if (!value) {
      return setValidationState(fullNameInput, "fullNameError", false, "Full name is required.");
    }
    if (value.length < 2) {
      return setValidationState(fullNameInput, "fullNameError", false, "Full name must be at least 2 characters.");
    }
    return setValidationState(fullNameInput, "fullNameError", true);
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!value) {
      return setValidationState(emailInput, "emailError", false, "Email address is required.");
    }
    if (!emailPattern.test(value)) {
      return setValidationState(emailInput, "emailError", false, "Enter a valid email address.");
    }
    return setValidationState(emailInput, "emailError", true);
  }

  function validatePhone() {
    const value = phoneInput.value.trim();
    const digitsOnly = value.replace(/\D/g, "");
    const phonePattern = /^[+]?[\d\s\-()]{7,20}$/;
    if (!value) {
      return setValidationState(phoneInput, "phoneError", false, "Phone number is required.");
    }
    if (!phonePattern.test(value) || digitsOnly.length < 7 || digitsOnly.length > 15) {
      return setValidationState(phoneInput, "phoneError", false, "Enter a valid phone number (7 to 15 digits).");
    }
    return setValidationState(phoneInput, "phoneError", true);
  }

  function validateSubject() {
    if (!subjectInput.value) {
      return setValidationState(subjectInput, "subjectError", false, "Please select a subject.");
    }
    return setValidationState(subjectInput, "subjectError", true);
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (!value) {
      return setValidationState(messageInput, "messageError", false, "Message is required.");
    }
    if (value.length < MIN_MESSAGE_LENGTH) {
      return setValidationState(
        messageInput,
        "messageError",
        false,
        `Message must be at least ${MIN_MESSAGE_LENGTH} characters (${value.length}/${MIN_MESSAGE_LENGTH}).`
      );
    }
    return setValidationState(messageInput, "messageError", true);
  }

  // Update live character counter and re-validate message if already touched
  function updateCounter() {
    const count = messageInput.value.length;
    charCounter.textContent = `${count} / ${MAX_MESSAGE_LENGTH}`;
    charCounter.classList.remove("near-limit", "at-limit");

    if (count >= MAX_MESSAGE_LENGTH) {
      charCounter.classList.add("at-limit");
    } else if (count >= 425) {
      charCounter.classList.add("near-limit");
    }

    if (messageInput.classList.contains("is-valid") || messageInput.classList.contains("is-invalid")) {
      validateMessage();
    }
  }

  messageInput.addEventListener("input", updateCounter);
  messageInput.addEventListener("blur", validateMessage);

  fullNameInput.addEventListener("input", validateFullName);
  fullNameInput.addEventListener("blur", validateFullName);

  emailInput.addEventListener("input", validateEmail);
  emailInput.addEventListener("blur", validateEmail);

  phoneInput.addEventListener("input", validatePhone);
  phoneInput.addEventListener("blur", validatePhone);

  subjectInput.addEventListener("change", validateSubject);
  subjectInput.addEventListener("blur", validateSubject);

  // Handle form submission, localStorage persistence, and UI reset
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const validName = validateFullName();
    const validEmail = validateEmail();
    const validPhone = validatePhone();
    const validSubject = validateSubject();
    const validMessage = validateMessage();

    if (!validName || !validEmail || !validPhone || !validSubject || !validMessage) {
      return;
    }

    const entry = {
      id: Date.now(),
      fullName: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      subject: subjectInput.value,
      message: messageInput.value.trim(),
      createdAt: new Date().toISOString()
    };

    const stored = JSON.parse(localStorage.getItem("contact_messages")) || [];
    stored.push(entry);
    localStorage.setItem("contact_messages", JSON.stringify(stored));

    form.reset();
    updateCounter();

    [fullNameInput, emailInput, phoneInput, subjectInput, messageInput].forEach((field) => {
      field.classList.remove("is-valid", "is-invalid");
    });

    successBanner.classList.remove("hidden");
    successBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // FAQ accordion: keep only one item open at a time
  const accordionItems = document.querySelectorAll("#faqAccordion .accordion-item");
  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");

    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");

      accordionItems.forEach((otherItem) => {
        otherItem.classList.remove("is-open");
        const otherTrigger = otherItem.querySelector(".accordion-trigger");
        if (otherTrigger) {
          otherTrigger.setAttribute("aria-expanded", "false");
        }
      });

      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
});