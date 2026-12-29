const idArtikel = new URLSearchParams(location.search).get("id");
const artikel = daftarArtikel.find((a) => a.id === idArtikel) || daftarArtikel[0];

if (artikel !== daftarArtikel[0]) {
  document.title = artikel.judul + " | Rubisold";
  document.getElementById("judul").textContent = artikel.judul;
  document.getElementById("tanggal").hidden = true;
  const gambar = document.getElementById("gambar");
  gambar.src = "../img/" + artikel.gambar;
  gambar.classList.add("kecil");
  document.getElementById("tulisan").innerHTML =
    artikel.isi ||
    `<p>${artikel.ringkasan}</p>
     <p class="belum">Isi lengkap artikel ini belum tersedia. Sambil menunggu, baca artikel lain di bawah.</p>`;
}

// sebelum dan sesudah, hanya artikel yang isinya lengkap
const lengkap = daftarArtikel.filter((a) => a.isi);
const posisi = lengkap.indexOf(artikel);
const arah = document.getElementById("arah");
const tautan = (a, teks) => (a ? `<a href="artikel.html?id=${a.id}"><span>${teks}</span>${a.judul}</a>` : "<i></i>");
if (posisi >= 0) {
  arah.innerHTML = tautan(lengkap[posisi - 1], "Sebelumnya") + tautan(lengkap[posisi + 1], "Berikutnya");
} else {
  arah.hidden = true;
}

// artikel terkait: topik yang sama dulu, sisanya diisi topik lain
const lain = daftarArtikel.filter((a) => a !== artikel);
document.getElementById("terkait").innerHTML = [
  ...lain.filter((a) => a.topik === artikel.topik),
  ...lain.filter((a) => a.topik !== artikel.topik),
]
  .slice(0, 4)
  .map(kartuArtikel)
  .join("");

// garis kemajuan baca
const garis = document.getElementById("baca");
const tulisan = document.getElementById("tulisan");
addEventListener("scroll", () => {
  const r = tulisan.getBoundingClientRect();
  const sudah = (innerHeight * 0.7 - r.top) / r.height;
  garis.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY ? sudah : 0))})`;
}, { passive: true });
