const rupiah = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");
const kurangiGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- sampah di taman ----------
const semuaSampah = document.querySelectorAll(".sampah");
const saldo = document.getElementById("saldo");
const saldoKet = document.getElementById("saldo-ket");
const orang = document.querySelector(".taman .orang");
const ketAwal = saldoKet.textContent;
let jumlahSaldo = 0;
let sisa = semuaSampah.length;

function perbaruiSaldo(ket) {
  saldo.textContent = rupiah(jumlahSaldo);
  saldoKet.textContent = ket;
  saldo.classList.remove("naik");
  void saldo.offsetWidth;
  saldo.classList.add("naik");
}

semuaSampah.forEach((s) => {
  s.addEventListener("click", async () => {
    s.disabled = true;
    const a = s.getBoundingClientRect();
    const o = orang.getBoundingClientRect();
    // mulut tong ada di kira-kira tengah gambar orang
    const x = o.left + o.width * 0.5 - (a.left + a.width / 2);
    const y = o.top + o.height * 0.49 - (a.top + a.height / 2);
    await s.animate(
      [
        { transform: "none" },
        { transform: `translate(${x * 0.55}px, ${y - 130}px) rotate(200deg)`, easing: "ease-in" },
        { transform: `translate(${x}px, ${y}px) rotate(380deg) scale(0.25)` },
      ],
      { duration: kurangiGerak ? 1 : 750, easing: "ease-out" }
    ).finished;
    s.style.visibility = "hidden";
    jumlahSaldo += +s.dataset.harga;
    sisa--;
    if (sisa) {
      perbaruiSaldo(`1 kg ${s.dataset.nama} = ${rupiah(s.dataset.harga)}. Masih ada ${sisa} lagi.`);
    } else {
      perbaruiSaldo("Tamannya bersih! ");
      const ulang = document.createElement("button");
      ulang.type = "button";
      ulang.textContent = "Ulangi";
      ulang.onclick = () => {
        semuaSampah.forEach((x) => {
          x.disabled = false;
          x.style.visibility = "";
        });
        jumlahSaldo = 0;
        sisa = semuaSampah.length;
        perbaruiSaldo(ketAwal);
      };
      saldoKet.append(ulang);
    }
  });
});

// ---------- video pengenalan ----------
const layar = document.getElementById("layar-video");
const video = layar.querySelector("video");
document.getElementById("putar").addEventListener("click", () => {
  layar.showModal();
  video.play().catch(() => {});
});
layar.querySelector("button").addEventListener("click", () => layar.close());
layar.addEventListener("click", (e) => e.target === layar && layar.close());
layar.addEventListener("close", () => video.pause());

// ---------- hitung harga sampah ----------
// kisaran harga per kg
const harga = {
  plastik: [3000, 6000],
  kayu: [3000, 8000],
  logam: [6000, 12000],
  kertas: [2000, 3000],
};
const kurir = [
  { id: "sepeda", sampai: 5, nama: "Dijemput Kurir Sepeda", ket: "Untuk sampah sampai 5 kg, jarak maksimal 5 km." },
  { id: "motor", sampai: 15, nama: "Dijemput Kurir Motor", ket: "Untuk sampah lebih dari 5 kg, jarak maksimal 20 km." },
  { id: "truk", sampai: Infinity, nama: "Dijemput Kurir Truk", ket: "Untuk sampah lebih dari 15 kg, jarak tidak dibatasi." },
];
const tombolBahan = document.querySelectorAll(".bahan button");
const geser = document.getElementById("berat");
let bahan = "plastik";
let kurirAktif = "";

function hitung() {
  const kg = +geser.value;
  const [min, maks] = harga[bahan];
  geser.style.setProperty("--isi", ((kg - geser.min) / (geser.max - geser.min)) * 100 + "%");
  document.getElementById("berat-angka").textContent = kg + " kg";
  document.getElementById("hasil-judul").textContent = `${kg} kg ${bahan} bisa jadi`;
  document.getElementById("hasil-harga").textContent = `${rupiah(min * kg)} – ${rupiah(maks * kg)}`;

  const k = kurir.find((k) => kg <= k.sampai);
  if (k.id === kurirAktif) return;
  document.querySelectorAll(".jalan svg").forEach((s) => {
    const cocok = s.id === "kurir-" + k.id;
    s.toggleAttribute("hidden", !cocok);
    s.classList.toggle("datang", cocok && kurirAktif !== "");
  });
  kurirAktif = k.id;
  document.getElementById("kurir-nama").textContent = k.nama;
  document.getElementById("kurir-ket").textContent = k.ket;
}

tombolBahan.forEach((t) =>
  t.addEventListener("click", () => {
    bahan = t.dataset.bahan;
    tandai(tombolBahan, t);
    hitung();
  })
);
geser.addEventListener("input", hitung);
hitung();

// ---------- cerita pengguna ----------
const cerita = [
  {
    nama: "Firda Rista Satriani",
    dari: "Mahasiswi asal Jakarta",
    teks: "Saya sebagai mahasiswi merasa sangat terbantu, karena uang yang dihasilkan dari pengelolaan botol plastik di aplikasi Rubisold dapat membantu menjalankan program organisasi di kampus saya.",
  },
  {
    nama: "Reyzend Alfachri",
    dari: "Guru asal Yogyakarta",
    bahasa: "jv",
    teks: "Kula minangka guru, kula rumaos bingah menawi saged ngetrapaken aplikasi menika wonten ing sekolahan ingkang kula ndhidhik, amargi saged mbiyantu ndhidhik siswa lan nambahi keuangan sekolah.",
    arti: "Sebagai guru, saya merasa senang kalau bisa menerapkan aplikasi ini di sekolah tempat saya mengajar, karena bisa membantu mendidik siswa dan menambah keuangan sekolah.",
  },
  {
    nama: "Hartati Wijayanti",
    dari: "Ibu rumah tangga asal Sukabumi",
    bahasa: "su",
    teks: "Kuring salaku ibu rumah tangga, manggihan eta pohara mantuan ku aplikasi Rubisold sabab bisa mantuan ekonomi.",
    arti: "Saya sebagai ibu rumah tangga merasa sangat terbantu oleh aplikasi Rubisold karena bisa membantu ekonomi.",
  },
  {
    nama: "Pak Dedi",
    dari: "Penggerak Komunitas Jumat Berkah",
    teks: "Saya selaku Komunitas RW.09 mempunyai program pengelolaan sampah limbah. Dengan aplikasi Rubisold, saya merasa terbantu dalam menjalankan program ini.",
  },
  {
    nama: "Bapak Nana",
    dari: "Pengepul asal Jakarta",
    teks: "Sangat merasa terbantu dengan adanya aplikasi Rubisold ini, karena kita yang mengumpulkan sampah limbah merasa tidak sia-sia dan dapat membantu ekonomi warga.",
  },
];
const wajah = document.querySelectorAll(".wajah button");
const kutipan = document.getElementById("kutipan");
const tombolArti = document.getElementById("arti");
let ceritaAktif = 0;
let lihatArti = false;

function tampilCerita() {
  const c = cerita[ceritaAktif];
  kutipan.textContent = lihatArti ? c.arti : c.teks;
  kutipan.lang = lihatArti ? "id" : c.bahasa || "id";
  document.getElementById("cerita-nama").textContent = c.nama;
  document.getElementById("cerita-dari").textContent = c.dari;
  tombolArti.hidden = !c.arti;
  tombolArti.textContent = lihatArti ? "Lihat bahasa aslinya" : "Terjemahkan";
  tandai(wajah, wajah[ceritaAktif]);
}

wajah.forEach((w, i) =>
  w.addEventListener("click", () => {
    ceritaAktif = i;
    lihatArti = false;
    tampilCerita();
  })
);
tombolArti.addEventListener("click", () => {
  lihatArti = !lihatArti;
  tampilCerita();
});

// ---------- form kontak ----------
const form = document.getElementById("form-kontak");
const siap = document.getElementById("siap");
const isiPesan = document.getElementById("isi-pesan");
const tombolKirim = document.getElementById("salin-buka");
const kolom = form.querySelectorAll("input[required], textarea");
const hitungan = document.getElementById("hitungan");

const pesanSalah = {
  nama: () => "Tulis nama kamu dulu ya.",
  email: (el) => (el.value ? "Format emailnya belum benar, contoh: nama@mail.com" : "Tulis email kamu supaya bisa kami balas."),
  pesan: () => "Pesannya masih kosong.",
};

function periksa(el) {
  el.value.trim() || (el.value = el.value.trim());
  const benar = el.checkValidity();
  el.setAttribute("aria-invalid", !benar);
  document.getElementById("salah-" + el.id).textContent = benar ? "" : pesanSalah[el.id](el);
  return benar;
}

kolom.forEach((el) => {
  el.addEventListener("blur", () => el.value && periksa(el));
  el.addEventListener("input", () => el.getAttribute("aria-invalid") === "true" && periksa(el));
});
form.pesan.addEventListener("input", () => {
  hitungan.textContent = `${form.pesan.value.length}/500`;
});

form.addEventListener("submit", (e) => {
  const salah = [...kolom].filter((el) => !periksa(el));
  if (salah.length) {
    e.preventDefault();
    salah[0].focus();
    return;
  }
  // kalau action sudah diisi alamat penerima form, biarkan terkirim biasa
  if (form.getAttribute("action")) return;
  e.preventDefault();
  isiPesan.textContent = `Halo Rubisold, saya ${form.nama.value} (${form.email.value}).\n${form.topik.value}: ${form.pesan.value}`;
  form.hidden = true;
  siap.hidden = false;
  siap.querySelector("h3").focus();
});

tombolKirim.addEventListener("click", async () => {
  const status = document.getElementById("status-salin");
  try {
    await navigator.clipboard.writeText(isiPesan.textContent);
    status.textContent = "Pesan tersalin. Tempel di kolom chat Instagram.";
  } catch {
    status.textContent = "Salin pesan di atas secara manual, lalu tempel di Instagram.";
  }
});
siap.querySelector(".ubah").addEventListener("click", () => {
  siap.hidden = true;
  form.hidden = false;
  form.pesan.focus();
});
