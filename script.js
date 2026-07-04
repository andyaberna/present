const body = document.body;
const openSidebar = document.querySelector("[data-open-sidebar]");
const closeSidebarControls = document.querySelectorAll("[data-close-sidebar]");
const navLinks = [...document.querySelectorAll(".nav-menu a")];
const sections = [...document.querySelectorAll("[data-section]")];
const switchButton = document.querySelector("[data-switch]");

function closeSidebar() {
  body.classList.remove("sidebar-open");
}

openSidebar?.addEventListener("click", () => {
  body.classList.add("sidebar-open");
});

closeSidebarControls.forEach((control) => {
  control.addEventListener("click", closeSidebar);
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeSidebar);
});

switchButton?.addEventListener("click", () => {
  const isOn = switchButton.classList.toggle("is-on");
  const label = isOn ? "Matikan automasi AI" : "Aktifkan automasi AI";
  const labelText = switchButton.querySelector("[data-switch-label]");
  switchButton.setAttribute("aria-pressed", String(isOn));
  switchButton.setAttribute("aria-label", label);
  switchButton.setAttribute("title", label);
  if (labelText) {
    labelText.textContent = label;
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  {
    root: null,
    threshold: [0.25, 0.5, 0.75],
  }
);

sections.forEach((section) => observer.observe(section));
