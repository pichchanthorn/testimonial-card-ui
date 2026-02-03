const langBtn = document.getElementById("langBtn");
const themeBtn = document.getElementById("themeBtn");
const quotes = document.querySelectorAll(".quote");

let currentLang = "en";

langBtn.addEventListener("click", () => {
  quotes.forEach(q => q.classList.toggle("hidden"));

  currentLang = currentLang === "en" ? "km" : "en";
  langBtn.textContent =
    currentLang === "en" ? "Switch Language" : "ប្តូរភាសា";
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

/* Keyboard shortcuts (Dev touch)
   L = Language, T = Theme */
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "l") langBtn.click();
  if (e.key.toLowerCase() === "t") themeBtn.click();
});
