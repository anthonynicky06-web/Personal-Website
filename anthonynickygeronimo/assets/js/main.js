document.addEventListener("DOMContentLoaded", function() {
  new SweetScroll({});
  particlesJS("particles-js", {
    particles: {
      number: { value: 60, density: { enable: true, value_area: 800 } },
      color: { value: "#00ff41" },
      shape: { type: "circle" },
      opacity: { value: 0.8, random: true },
      size: { value: 2.5, random: true },
      line_linked: {
        enable: true,
        distance: 120,
        color: "#00ff41",
        opacity: 0.5,
        width: 1.2
      },
      move: {
        enable: true,
        speed: 2.5,
        direction: "none",
        random: true,
        straight: false,
        out_mode: "bounce",
        bounce: true,
        attract: { enable: true, rotateX: 600, rotateY: 1200 }
      }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: true, mode: "repulse" },
        onclick: { enable: true, mode: "push" },
        resize: true
      },
      modes: {
        repulse: { distance: 150, duration: 0.4 },
        push: { particles_nb: 4 }
      }
    },
    retina_detect: true
  });
}, false);