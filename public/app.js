const nav = document.querySelector(".nav");
const menu = document.querySelector(".menu");
const scrim = document.querySelector(".scrim");

function setOpen(open) {
  nav.classList.toggle("is-open", open);
  scrim.hidden = !open;
  menu.setAttribute("aria-expanded", open ? "true" : "false");
}

menu.addEventListener("click", () => {
  setOpen(!nav.classList.contains("is-open"));
});

scrim.addEventListener("click", () => setOpen(false));

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setOpen(false);
});
