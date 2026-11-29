// ============ 主题切换 ============
const toggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  toggle.textContent = theme === "light" ? "☀️" : "🌙";
}

applyTheme(localStorage.getItem("theme") || "dark");

toggle.addEventListener("click", () => {
  const next = document.body.classList.contains("light") ? "dark" : "light";
  localStorage.setItem("theme", next);
  applyTheme(next);
});

// ============ 滚动入场动画 ============
const revealEls = document.querySelectorAll(".card, .hero-badge, .timeline-item");
revealEls.forEach((el) => el.classList.add("reveal"));

// 浏览器不支持 IntersectionObserver 时直接全部显示（兜底）
if (!("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("visible"));
} else {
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

  revealEls.forEach((el) => observer.observe(el));

  // 兜底：3.5 秒后仍未显示的元素强制显示（防止个别环境渲染帧被暂停）
  setTimeout(() => {
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add("visible");
      }
    });
  }, 3500);
}
