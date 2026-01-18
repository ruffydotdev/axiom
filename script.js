
// Handling grid....
const grids = document.querySelectorAll(".grid");
const accordions = document.querySelectorAll(".accordion");
const panels = document.querySelectorAll(".panel");
const plusIcons = document.querySelectorAll(".fa-plus");
const cursor = document.querySelector(".cursor");
const taglineModel = document.querySelector(".words-tagline-model");
const words = document.querySelectorAll(".word-container");
const wordsSlider = document.querySelector(".word-carousel");

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lenis
  const lenis = new Lenis({
    autoRaf: true,
  });

  // Listen for the scroll event and log the event data
  lenis.on("scroll", (e) => {
    console.log(e);
  });
  // handelCursor();
  createGridDot(grids);
  handleAccordion(accordions);
  wordsShuffle();
  // handleTaglineModel()
});

gsap.registerPlugin(ScrollTrigger);

let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".cards-section",
    pin: true,
    start: "top top",
    end: "+=3500",
    scrub: 1,
  },
});

tl.to(".cards-container", {
  rotateY: -300,
});

// create grid for all splitter...
function createGridDot(grids) {
  grids.forEach((grid) => {
    for (let i = 0; i < 9; i++) {
      const dot = document.createElement("div");
      let names = `grid-dot`;
      dot.classList.add(names);
      grid.appendChild(dot);
    }
  });
}

// handel accordions display...
function handleAccordion(accordions) {
  accordions.forEach((question) => {
    question.addEventListener("click", () => {
      const panel = question.querySelector(".panel");
      const toggle = panel.getAttribute("area-expanded");
      const icon = question.querySelector(".fa-plus");
      const rotate = icon.getAttribute("icon-rotate");
      panels.forEach((panel) => {
        panel.setAttribute("area-expanded", "false");
      });
      plusIcons.forEach((plus) => {
        plus.setAttribute("icon-rotate", "false");
      });
      if (rotate == "false") {
        icon.setAttribute("icon-rotate", "true");
      }
      if (toggle == "false") {
        panel.setAttribute("area-expanded", "true");
      }
    });
  });
}

// handel cursor..
function handelCursor() {
  window.addEventListener("mouseover", (e) => {
    let x = e.clientX + "px";
    let y = e.clientY + "px";
    cursor.style.transform = `translate(-50%,-50%) translate(${x},${y})`;
  });
}

// handle words shuffling...
function wordsShuffle() {
  let currentSilde = 0;
  setInterval(() => {
    words.forEach((word) => {
      word.classList.remove("current-slide");
      word.classList.remove("next-slide");
      word.classList.remove("pre-slide");
    });
    let nextSlide = currentSilde === words.length - 1 ? 0 : currentSilde + 1;
    let preSlide = currentSilde === 0 ? words.length - 1 : currentSilde - 1;
    words[currentSilde].classList.add("current-slide");
    words[nextSlide].classList.add("next-slide");
    words[preSlide].classList.add("pre-slide");
    taglineModel.innerText = words[currentSilde].dataset.id;
    currentSilde = currentSilde === words.length - 1 ? 0 : currentSilde + 1;
  }, 2000);
}

function handleTaglineModel() {
  wordsSlider.addEventListener("mouseover", (e) => {
    console.log(e);
    taglineModel.style.top = e.clientY + "px";
    taglineModel.style.left = e.clientX + "px";
  });
}
