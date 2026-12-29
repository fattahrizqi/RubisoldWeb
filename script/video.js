const pemutar = document.getElementById("pemutar");
const tombolVideo = document.querySelectorAll(".daftar button");

function pilihVideo(tombol, putar) {
  tandai(tombolVideo, tombol);
  pemutar.poster = tombol.querySelector("img").src;
  pemutar.src = tombol.dataset.video;
  document.getElementById("judul-video").textContent = tombol.textContent.trim();
  if (!putar) return;
  pemutar.play().catch(() => {});
  if (pemutar.getBoundingClientRect().top < 0) pemutar.scrollIntoView({ block: "center" });
}

tombolVideo.forEach((t) => t.addEventListener("click", () => pilihVideo(t, true)));

// gallery.html?v=3 langsung membuka video ketiga
const awal = tombolVideo[new URLSearchParams(location.search).get("v") - 1];
if (awal) pilihVideo(awal, false);
