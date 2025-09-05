// Dark Mode Toggle

const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {

    toggleBtn.textContent = "☀️ Light Mode";

  } else {

    toggleBtn.textContent = "🌙 Dark Mode";

  }

});

// Animate Skill Bars on Page Load

window.addEventListener("load", () => {

  const fills = document.querySelectorAll(".fill");

  fills.forEach(fill => {

    const width = fill.getAttribute("data-width");

    fill.style.width = width;

  });

});