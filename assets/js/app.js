/* Theme-aware Particles.js Configuration for Digital Astitva */
window.initAstitvaParticles = function (theme) {
  if (typeof particlesJS !== "function") return;
  const container = document.getElementById("particles-js");
  if (!container) return;

  // Clean up any existing particle instance when switching themes
  if (window.pJSDom && window.pJSDom.length > 0) {
    try {
      window.pJSDom[0].pJS.fn.vendors.destroypJS();
    } catch (_) {}
    window.pJSDom = [];
  }

  const isDark = theme === "dark";
  const dotColor = isDark ? "#e5b24d" : "#1b2845";
  const lineColor = isDark ? "#c99c45" : "#2a3b66";

  particlesJS("particles-js", {
    particles: {
      number: {
        value: 72,
        density: {
          enable: true,
          value_area: 840,
        },
      },
      color: {
        value: dotColor,
      },
      shape: {
        type: "circle",
        stroke: {
          width: 0,
          color: dotColor,
        },
      },
      opacity: {
        value: isDark ? 0.45 : 0.4,
        random: false,
      },
      size: {
        value: 3.6,
        random: true,
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: lineColor,
        opacity: isDark ? 0.28 : 0.34,
        width: 1,
      },
      move: {
        enable: true,
        speed: 3.8,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out",
      },
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: {
          enable: true,
          mode: "repulse",
        },
        onclick: {
          enable: true,
          mode: "push",
        },
        resize: true,
      },
      modes: {
        repulse: {
          distance: 150,
        },
        push: {
          particles_nb: 3,
        },
      },
    },
    retina_detect: true,
  });
};

// Initialize on load matching the active theme
(function () {
  const initialTheme = document.documentElement.getAttribute("data-theme") || "light";
  window.initAstitvaParticles(initialTheme);
})();
