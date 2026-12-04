"use strict";

/*
 * Lab 10 — vanilla JavaScript slideshow.
 * Supports previous/next buttons, dot navigation, keyboard arrows,
 * and autoplay with a play/pause control. Autoplay stays off when the
 * visitor prefers reduced motion, and it pauses while the slideshow
 * is hovered or focused.
 */

const slideshow = document.querySelector("#interests-slideshow");

if (slideshow) {
  const slides = Array.from(slideshow.querySelectorAll(".slide"));
  const dots = Array.from(slideshow.querySelectorAll(".slide-dot"));
  const prevButton = slideshow.querySelector(".slide-prev");
  const nextButton = slideshow.querySelector(".slide-next");
  const playPauseButton = slideshow.querySelector(".slide-playpause");
  const liveCaption = slideshow.querySelector(".slide-counter");

  const AUTOPLAY_DELAY = 5000;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let currentIndex = 0;
  let autoplayTimer = null;
  let autoplayEnabled = !prefersReducedMotion;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const isActive = i === currentIndex;
      slide.classList.toggle("is-active", isActive);
      slide.toggleAttribute("hidden", !isActive);
    });

    dots.forEach((dot, i) => {
      const isActive = i === currentIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-pressed", String(isActive));
    });

    liveCaption.textContent = "Slide " + (currentIndex + 1) + " of " + slides.length;
  }

  function stopAutoplay() {
    if (autoplayTimer !== null) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (autoplayEnabled) {
      autoplayTimer = setInterval(() => showSlide(currentIndex + 1), AUTOPLAY_DELAY);
    }
  }

  function updatePlayPauseButton() {
    playPauseButton.textContent = autoplayEnabled ? "❚❚ Pause" : "▶ Play";
    playPauseButton.setAttribute(
      "aria-label",
      autoplayEnabled ? "Pause the slideshow" : "Play the slideshow"
    );
  }

  prevButton.addEventListener("click", () => {
    showSlide(currentIndex - 1);
    startAutoplay();
  });

  nextButton.addEventListener("click", () => {
    showSlide(currentIndex + 1);
    startAutoplay();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      showSlide(i);
      startAutoplay();
    });
  });

  playPauseButton.addEventListener("click", () => {
    autoplayEnabled = !autoplayEnabled;
    updatePlayPauseButton();
    startAutoplay();
  });

  slideshow.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      showSlide(currentIndex - 1);
      startAutoplay();
    } else if (event.key === "ArrowRight") {
      showSlide(currentIndex + 1);
      startAutoplay();
    }
  });

  // Pause while the visitor is reading or interacting, resume afterward.
  slideshow.addEventListener("mouseenter", stopAutoplay);
  slideshow.addEventListener("mouseleave", startAutoplay);
  slideshow.addEventListener("focusin", stopAutoplay);
  slideshow.addEventListener("focusout", startAutoplay);

  showSlide(0);
  updatePlayPauseButton();
  startAutoplay();
}
