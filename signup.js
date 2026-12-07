const form = document.querySelector("form");
const nameInput = form.elements.namedItem("name");
const emailInput = form.elements.namedItem("email");
const statusMessage = document.querySelector("#status");

function showError(input, message) {
  document.getElementById(input.id + "-error").textContent = message;
  input.setAttribute("aria-invalid", String(Boolean(message)));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (form.dataset.submitted) return;

  const nameError = nameInput.value.trim() ? "" : "Enter your name.";
  const emailError = emailInput.validity.valid ? "" : "Enter a valid email address.";
  showError(nameInput, nameError);
  showError(emailInput, emailError);
  if (nameError || emailError) {
    (nameError ? nameInput : emailInput).focus();
    return;
  }

  form.dataset.submitted = "true";
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({event: "generate_lead", plan: "starter"});
  statusMessage.textContent = "Thanks, " + nameInput.value.trim() + "! Your Starter signup is complete.";
  for (const control of [nameInput, emailInput, form.querySelector("button")]) {
    control.disabled = true;
  }
});
