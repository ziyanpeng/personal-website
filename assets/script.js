// 主题切换
const toggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  toggle.textContent = theme === "light" ? "☀️" : "🌙";
}

// 记住用户的选择
const saved = localStorage.getItem("theme");
applyTheme(saved || "dark");

toggle.addEventListener("click", () => {
  const next = document.body.classList.contains("light") ? "dark" : "light";
  localStorage.setItem("theme", next);
  applyTheme(next);
});

// 卡片滚动入场动画
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".card").forEach((card) => {
  card.classList.add("reveal");
  observer.observe(card);
});
