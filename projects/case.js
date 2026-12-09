/* Case-study pages: theme toggle, mobile menu, accordions, entrance animation, smart "Back to projects". */
(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>';
  const isDark = () => (root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
  const paint = () => { if (!themeBtn) return; const d = isDark(); themeBtn.innerHTML = d ? MOON : SUN; themeBtn.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode"); };
  if (themeBtn) themeBtn.addEventListener("click", () => { root.dataset.theme = isDark() ? "light" : "dark"; try { sessionStorage.setItem("kd-theme", root.dataset.theme); } catch (e) {} paint(); });
  paint();

  const menuBtn = document.getElementById("menuBtn"), navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => { const s = navLinks.classList.toggle("show"); menuBtn.setAttribute("aria-expanded", s); });
    navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { navLinks.classList.remove("show"); menuBtn.setAttribute("aria-expanded", false); }));
  }

  document.querySelectorAll(".acc-h").forEach(b => b.addEventListener("click", () => {
    const li = b.closest(".acc"); const o = li.classList.toggle("open"); b.setAttribute("aria-expanded", o);
  }));

  // "Back to projects": if the visitor came from the home page, step back in history so they land
  // exactly where they were in the Work section; otherwise the link simply opens /#work.
  document.querySelectorAll("[data-back]").forEach(a => a.addEventListener("click", e => {
    try {
      const r = new URL(document.referrer);
      if (r.origin === location.origin && (r.pathname === "/" || r.pathname === "/index.html") && history.length > 1) { e.preventDefault(); history.back(); }
    } catch (_) {}
  }));

  const intro = () => {
    if (!window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(".case-hero > *, .case-page .case-shot, .case-page .cs-cover", { y: 40, opacity: 0, duration: 1, stagger: .08, ease: "expo.out", delay: .1, clearProps: "transform,opacity" });
  };
  if (window.gsap) intro(); else addEventListener("load", intro, { once: true });
})();
