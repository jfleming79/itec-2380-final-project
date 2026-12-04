"use strict";

const donationForm = document.querySelector("#donation-form");
const previewButton = document.querySelector("#preview-donation");
const formStatus = document.querySelector("#form-status");

previewButton.addEventListener("click", () => {
  if (!donationForm.reportValidity()) {
    return;
  }

  formStatus.textContent = "Form complete. This demo does not collect or send payment information.";
});
