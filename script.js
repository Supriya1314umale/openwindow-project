
/* SCROLL REVEAL */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 80) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


/* COUNTER ANIMATION */
const counters = document.querySelectorAll(".counter");
let counterStarted = false;

function runCounters() {
  const statsSection = document.querySelector(".stats-section");
  const position = statsSection.getBoundingClientRect().top;

  if (position < window.innerHeight && !counterStarted) {
    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      let count = 0;
      const increment = target / 200;

      const updateCount = () => {
        count += increment;
        if (count < target) {
          counter.innerText = Math.floor(count).toLocaleString();
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = target.toLocaleString();
        }
      };

      updateCount();
    });

    counterStarted = true;
  }
}

window.addEventListener("scroll", runCounters);
