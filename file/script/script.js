// menu, dipakai di semua halaman
const menuAtas = document.querySelector(".menu-atas");
const tombolMenu = document.querySelector(".buka-menu");
const daftarMenu = document.getElementById("menu");

const garisMenu = () => menuAtas.classList.toggle("turun", scrollY > 8);
addEventListener("scroll", garisMenu, { passive: true });
garisMenu();

function aturMenu(buka) {
  tombolMenu.setAttribute("aria-expanded", buka);
  tombolMenu.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");
  daftarMenu.classList.toggle("buka", buka);
  document.body.style.overflow = buka ? "hidden" : "";
}

tombolMenu.addEventListener("click", () =>
  aturMenu(tombolMenu.getAttribute("aria-expanded") !== "true")
);
daftarMenu.addEventListener("click", (e) => e.target.closest("a") && aturMenu(false));
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && daftarMenu.classList.contains("buka")) {
    aturMenu(false);
    tombolMenu.focus();
  }
});
matchMedia("(min-width: 761px)").addEventListener("change", () => aturMenu(false));

// tandai satu tombol dalam kelompok pilihan
function tandai(tombol, aktif) {
  tombol.forEach((t) => t.setAttribute("aria-pressed", t === aktif));
}
