const burger = document.querySelector(".header__burger");
const nav = document.querySelector(".header__nav");
const menuLinks = document.querySelectorAll(".header__link");

function setMenuOpen(isOpen) {
   nav.classList.toggle("header__nav--open", isOpen);
   burger.classList.toggle("header__burger--active", isOpen);
   burger.setAttribute("aria-expanded", isOpen);
   burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
   document.body.classList.toggle("menu-open", isOpen);
}

burger.addEventListener("click", () => {
   setMenuOpen(!nav.classList.contains("header__nav--open"));
});

menuLinks.forEach((link) => {
   link.addEventListener("click", () => {
      setMenuOpen(false);
   });
});

const lang = document.querySelector(".header__lang");
const langBtn = document.querySelector(".header__lang-btn");
const langCurrent = document.querySelector(".header__lang-current");
const langOptions = document.querySelectorAll(".header__lang-option");

function setLangOpen(isOpen) {
   lang.classList.toggle("header__lang--open", isOpen);
   langBtn.setAttribute("aria-expanded", isOpen);
}

langBtn.addEventListener("click", (event) => {
   event.stopPropagation();
   setLangOpen(!lang.classList.contains("header__lang--open"));
});

langOptions.forEach((option) => {
   option.addEventListener("click", () => {
      langCurrent.textContent = option.textContent;
      setLangOpen(false);
   });
});

document.addEventListener("click", (event) => {
   if (!lang.contains(event.target)) {
      setLangOpen(false);
   }
});

const videoBlock = document.querySelector(".video");
const videoPlayBtn = document.querySelector(".video__play");
const videoIframe = document.querySelector(".video__item");

if (videoBlock && videoPlayBtn && videoIframe) {
   videoPlayBtn.addEventListener("click", () => {
      const src = videoIframe.dataset.src;
      if (!src || videoBlock.classList.contains("video--playing")) return;

      videoIframe.src = src;
      videoBlock.classList.add("video--playing");
   });
}
