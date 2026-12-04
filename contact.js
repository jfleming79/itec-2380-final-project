"use strict";

const contactForm = document.querySelector("#contact-form");
const previewMessageButton = document.querySelector("#preview-message");
const contactStatus = document.querySelector("#form-status");

previewMessageButton.addEventListener("click", () => {
  if (!contactForm.reportValidity()) {
    return;
  }

  const name = document.querySelector("#contact-name").value.trim();
  const wantsReply = document.querySelector("#contact-reply").checked;

  contactStatus.textContent =
    "Thanks, " + name + "! Your message is ready." +
    (wantsReply ? " A reply would be sent by email." : "") +
    " This demo does not actually send anything.";
});
