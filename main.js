var preloader = document.getElementsByClassName("preloader")[0];
var header = document.getElementsByClassName("header")[0];

var offers = document.getElementsByClassName("offers__item");

window.onload = function () {
  setTimeout(function () {
    preloader.style.transition = "opacity 300ms";
    preloader.style.opacity = 0;

    setTimeout(function () {
      preloader.style.display = "none";
    }, 400);
  }, 1000);
};

window.onscroll = function () {
  if (scrollY >= 450) {
    header.classList.add("fixed-bar");
    offers[0].style.animation = "fadeInUp 1.5s forwards";
    offers[1].style.animation = "fadeInUp 1.5s .4s forwards";
    offers[2].style.animation = "fadeInUp 1.5s .8s forwards";
  } else {
    header.classList.remove("fixed-bar");
  }
};
window.onscroll = function () {
  if (scrollY >= 450) {
    header.classList.add("fixed-bar");

    for (let i = 0; i < offers.length; i++) {
      offers[i].style.animation = `fadeInUp 1.5s ${i * 0.4}s forwards`;
    }
  } else {
    header.classList.remove("fixed-bar");
  }
};
document.addEventListener("DOMContentLoaded", function () {
  const groups = [
    {
      selector: ".hero__heading, .hero__text, .hero__content a",
      anim: "fade-up",
      dur: 1.1,
      stagger: 0.15,
    },
    { selector: ".hero__img", anim: "fade-up", dur: 1.2, stagger: 0.12 },
    { selector: ".offers__item", anim: "fade-up", dur: 1.0, stagger: 0.35 },
    {
      selector: ".service, .services-item, .services-types-section",
      anim: "fade-up",
      dur: 0.9,
      stagger: 0.18,
    },
    {
      selector: ".about__content, .posts-main, .insta-main",
      anim: "fade-right",
      dur: 1.0,
      stagger: 0.18,
    },
  ];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  groups.forEach((group) => {
    const nodes = document.querySelectorAll(group.selector);
    nodes.forEach((el, i) => {
      el.classList.add("js-animate", group.anim);
      el.style.setProperty("--delay", `${i * group.stagger}s`);
      el.style.setProperty("--dur", `${group.dur}s`);
      observer.observe(el);
    });
  });
});
