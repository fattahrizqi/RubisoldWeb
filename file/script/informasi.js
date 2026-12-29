// ---------- pantau sampah ----------
// Timbulan sampah dalam juta ton per tahun, urut 2018 sampai 2022.
// 2021 dan 2022 memakai angka dari teks tiap provinsi,
// 2018 sampai 2020 dibaca dari grafik lama jadi nilainya kira-kira.
const tahunData = [2018, 2019, 2020, 2021, 2022];
const provinsi = {
  jk: { nama: "Jakarta", data: [2.1, 2.2, 3.1, 3.08, 3.11], pin: [201, 237], ket: "Volume sampah naik dari 3,08 juta ton (2021) menjadi 3,11 juta ton (2022). Hal ini dikarenakan rendahnya keseriusan pemerintah maupun masyarakat dalam mengelola sampah." },
  jb: { nama: "Jawa Barat", data: [3.1, 3.5, 3.5, 1.07, 1.11], pin: [214, 243], ket: "Volume sampah naik dari 1,07 juta ton (2021) menjadi 1,11 juta ton (2022). Hal ini dikarenakan kurangnya kesadaran masyarakat dalam mengolah sampah." },
  jt: { nama: "Jawa Tengah", data: [4.3, 3.1, 4.5, 4.89, 6], pin: [257, 248], ket: "Volume sampah naik dari 4,89 juta ton (2021) menjadi 6 juta ton (2022). Hal ini dikarenakan kurangnya kesadaran masyarakat dalam mengolah sampah." },
  ji: { nama: "Jawa Timur", data: [4.3, 4.6, 1.5, 1.28, 1.48], pin: [303, 254], ket: "Volume sampah naik dari 1,28 juta ton (2021) menjadi 1,48 juta ton (2022). Hal ini dikarenakan kurangnya kesadaran masyarakat dalam mengolah sampah." },
  yo: { nama: "Yogyakarta", data: [0.5, 0.7, 0.7, 1, 1.13], pin: [263.5, 262], ket: "Volume sampah naik dari 1 juta ton (2021) menjadi 1,13 juta ton (2022). Hal ini dikarenakan kurangnya kesadaran masyarakat dalam mengolah sampah." },
};
const maks = 6;
const angka = (n) => n.toLocaleString("id-ID", { maximumFractionDigits: 2 });
const nilai = (id, t) => (t < 2021 ? "±" : "") + angka(provinsi[id].data[tahunData.indexOf(t)]);

const peta = document.getElementById("peta");
const kotak = peta.querySelector("svg").viewBox.baseVal;
const label = peta.querySelector(".label-peta");
const baris = document.getElementById("baris");
const kolom = document.getElementById("kolom");
const tombolTahun = document.querySelectorAll("#tahun button");
let tahunPilih = 2022;
let provPilih = "jk";

// satu warna, makin tua makin banyak
function warna(n) {
  const a = [205, 238, 206];
  const b = [18, 80, 31];
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * (n / maks)))})`;
}

baris.innerHTML = Object.entries(provinsi)
  .map(([id, p]) => `<button type="button" data-id="${id}"><span>${p.nama}</span><i class="batang"></i><b></b></button>`)
  .join("");
kolom.innerHTML = tahunData.map((t) => `<div data-tahun="${t}"><b></b><i></i><span>${t}</span></div>`).join("");
const tombolProv = baris.querySelectorAll("button");

function gambarPantau() {
  const i = tahunData.indexOf(tahunPilih);
  tandai(tombolTahun, [...tombolTahun].find((t) => +t.dataset.tahun === tahunPilih));
  document.getElementById("judul-baris").textContent = `Timbulan sampah ${tahunPilih}, juta ton`;

  tombolProv.forEach((b) => {
    const n = provinsi[b.dataset.id].data[i];
    b.querySelector("i").style.width = (n / maks) * 100 + "%";
    b.querySelector("b").textContent = nilai(b.dataset.id, tahunPilih);
    b.setAttribute("aria-pressed", b.dataset.id === provPilih);
  });
  peta.querySelectorAll(".prov").forEach((g) => {
    g.querySelector(".atas").style.fill = warna(provinsi[g.dataset.id].data[i]);
    g.classList.toggle("aktif", g.dataset.id === provPilih);
  });

  const p = provinsi[provPilih];
  label.style.left = ((p.pin[0] - kotak.x) / kotak.width) * 100 + "%";
  label.style.top = ((p.pin[1] - kotak.y) / kotak.height) * 100 + "%";
  label.innerHTML = `${p.nama}<small>${nilai(provPilih, tahunPilih)} juta ton</small>`;

  document.getElementById("prov-nama").textContent = `${p.nama}, 2018 sampai 2022`;
  document.getElementById("prov-ket").textContent = p.ket;
  kolom.querySelectorAll("div").forEach((d, k) => {
    d.classList.toggle("kini", k === i);
    d.querySelector("b").textContent = nilai(provPilih, tahunData[k]);
    d.querySelector("i").style.height = (p.data[k] / maks) * 72 + "%";
  });
}

tombolTahun.forEach((t) => t.addEventListener("click", () => {
  tahunPilih = +t.dataset.tahun;
  gambarPantau();
}));
tombolProv.forEach((b) => b.addEventListener("click", () => {
  provPilih = b.dataset.id;
  gambarPantau();
}));
peta.querySelectorAll(".prov").forEach((g) => g.addEventListener("click", () => {
  provPilih = g.dataset.id;
  // provinsi terpilih digambar paling atas supaya garis tepinya utuh
  g.parentNode.append(g);
  gambarPantau();
}));
gambarPantau();

// ---------- jenis sampah ----------
// persen per tahun. Data 2022 belum ada, jadi belum ditampilkan.
const jenis = ["Kayu", "Logam", "Plastik", "Kertas", "Sisa Makan", "Kaca", "Kain"];
const persenJenis = {
  2021: [60, 1.38, 30, 40, 70.02, 0.01, 2.77],
  2020: [5.7, 1.49, 2.97, 3.08, 69.77, 0.01, 2.99],
  2019: [2.97, 0.08, 0.9, 0.18, 23.02, 0.65, 1.27],
  2018: [2.7, 0.1, 1, 0.1, 22.48, 0.7, 1.3],
};
const daftarJenis = document.getElementById("daftar-jenis");
daftarJenis.innerHTML = jenis
  .map((j, i) => `<li><img src="../img/icon-${i}.png" alt="" loading="lazy" width="61" height="61" /><h3>${j}</h3><div class="jalur"><i class="batang"></i></div><b></b></li>`)
  .join("");
const tombolJenis = document.querySelectorAll("#tahun-jenis button");

function gambarJenis(tombol) {
  tandai(tombolJenis, tombol);
  const data = persenJenis[tombol.dataset.tahun];
  daftarJenis.querySelectorAll("li").forEach((li, i) => {
    li.querySelector("i").style.width = data[i] + "%";
    li.querySelector("b").textContent = angka(data[i]) + "%";
  });
}
tombolJenis.forEach((t) => t.addEventListener("click", () => gambarJenis(t)));
gambarJenis(document.querySelector("#tahun-jenis [aria-pressed='true']"));

// ---------- topik ----------
const kartu = document.getElementById("kartu");
const cari = document.getElementById("cari");
const tombolTopik = document.querySelectorAll("#saring-topik button");
const tombolLagi = document.getElementById("lagi");
const kosong = document.getElementById("kosong");
let topik = "semua";
let batas = 8;

function gambarTopik() {
  const kata = cari.value.trim().toLowerCase();
  const cocok = daftarArtikel.filter(
    (a) => (topik === "semua" || a.topik === topik) && (a.judul + " " + a.ringkasan).toLowerCase().includes(kata)
  );
  kartu.innerHTML = cocok.slice(0, batas).map(kartuArtikel).join("");
  tombolLagi.hidden = cocok.length <= batas;
  kosong.hidden = cocok.length > 0;
}

function pilihTopik(nama) {
  topik = nama;
  batas = 8;
  tandai(tombolTopik, [...tombolTopik].find((t) => t.dataset.topik === nama));
  gambarTopik();
}

tombolTopik.forEach((t) => t.addEventListener("click", () => pilihTopik(t.dataset.topik)));
cari.addEventListener("input", () => {
  batas = 8;
  gambarTopik();
});
tombolLagi.addEventListener("click", () => {
  const awal = batas;
  batas += 8;
  gambarTopik();
  kartu.children[awal]?.querySelector("a").focus({ preventScroll: true });
});
gambarTopik();

// #event membuka topik Event
function bukaEvent() {
  if (location.hash !== "#event") return;
  pilihTopik("event");
  document.getElementById("topik").scrollIntoView();
}
addEventListener("hashchange", bukaEvent);
document.querySelectorAll('a[href$="#event"]').forEach((a) => a.addEventListener("click", () => setTimeout(bukaEvent)));
addEventListener("load", bukaEvent);
