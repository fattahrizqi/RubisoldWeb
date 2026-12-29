// Daftar artikel. Artikel yang punya "isi" muncul di nomor halaman,
// yang belum punya "isi" cuma menampilkan ringkasannya.
// Artikel "sampah-jakarta" isinya sudah ada di artikel.html.
// topik: daur, event, lingkungan, dribis, diy
const daftarArtikel = [
  {
    id: "sampah-jakarta",
    topik: "lingkungan",
    judul: "Sampah Jakarta alami kenaikan selama 5 tahun berturut turut.",
    gambar: "artikel.webp",
    ringkasan: "Pada tahun 2019 Jakarta menghasilkan 7.700 ton sampah setiap hari. Jumlah tersebut terus mengalami kenaikan dari tahun ke tahun.",
    isi: true,
  },
  {
    id: "5-kerajinan",
    topik: "daur",
    judul: "5 Kerajinan tangan yang harus kamu coba di rumah !",
    gambar: "img-5kerajinan.webp",
    ringkasan: "Punya barang bekas di rumah? Jangan buru-buru dibuang. Coba 5 kerajinan mudah ini, mulai dari bunga sedotan sampai vas dari bohlam bekas.",
    isi: `
      <p>Barang bekas di rumah masih bisa jadi sesuatu yang berguna. Ini 5 kerajinan yang bahannya gampang dicari dan bisa dikerjakan bareng keluarga.</p>
      <ol>
        <li><a href="artikel.html?id=bunga-sedotan">Bunga dari sedotan</a>, untuk hiasan meja atau rak.</li>
        <li><a href="artikel.html?id=pot-botol">Pot bunga dari botol plastik</a>, bisa juga jadi tempat pensil.</li>
        <li><a href="artikel.html?id=celengan-kardus">Celengan dari kardus</a>, buat ajarkan anak menabung.</li>
        <li><a href="artikel.html?id=rumah-koran">Rumah - rumahan dari koran</a>, cocok untuk tugas sekolah.</li>
        <li>Vas gantung dari bohlam bekas. Untuk yang ini bagian dalam bohlam harus dikosongkan dulu, jadi kerjakan oleh orang dewasa dengan sarung tangan dan kacamata pelindung. Jangan pakai lampu neon atau lampu hemat energi karena mengandung merkuri.</li>
      </ol>`,
  },
  {
    id: "bunga-sedotan",
    topik: "daur",
    judul: "Cara membuat bunga dari sedotan dengan mudah",
    gambar: "img-card-topik1.webp",
    ringkasan: "Punya sedotan bekas di rumah? Jangan dibuang, mending dibuat kerajinan untuk menambah aksesoris rumah.",
    isi: `
      <p>Sedotan bekas yang sudah dicuci dan dikeringkan bisa disulap jadi bunga hias yang tidak pernah layu.</p>
      <p><b>Bahan :</b> sedotan warna untuk kelopak, sedotan hijau untuk tangkai, gunting, dan benang atau lem.</p>
      <ol>
        <li>Potong sedotan warna sepanjang kira - kira 5 cm, siapkan 8 sampai 10 potong.</li>
        <li>Belah tiap potongan memanjang lalu buka sampai melebar, kemudian gunting salah satu ujungnya jadi membulat seperti kelopak.</li>
        <li>Lilitkan kelopak satu per satu di ujung sedotan hijau, ikat dengan benang atau rekatkan dengan lem.</li>
        <li>Susun kelopak berikutnya sedikit berselang supaya bunganya terlihat penuh.</li>
        <li>Lengkungkan kelopak ke arah luar dengan jari, lalu tambahkan potongan sedotan hijau sebagai daun.</li>
      </ol>`,
  },
  {
    id: "pot-botol",
    topik: "daur",
    judul: "Cara membuat pot bunga dari botol plastik dengan mudah",
    gambar: "Rectangle 260.webp",
    ringkasan: "Botol plastik cuma bisa dibuang? Mending dibuat jadi pot bunga atau tempat pensil.",
    isi: `
      <p>Botol plastik bekas cukup kuat untuk dijadikan pot tanaman kecil atau tempat pensil.</p>
      <p><b>Bahan :</b> botol plastik bekas, gunting atau cutter, spidol, cat akrilik, dan paku untuk melubangi.</p>
      <ol>
        <li>Cuci botol, lepas labelnya, lalu keringkan.</li>
        <li>Gambar garis potong di bagian bawah botol. Tambahkan bentuk telinga kalau mau dibuat karakter hewan.</li>
        <li>Potong mengikuti garis, lalu haluskan pinggirannya supaya tidak tajam.</li>
        <li>Cat bagian luar, tunggu kering, baru gambar wajahnya.</li>
        <li>Untuk pot, buat beberapa lubang di dasar supaya air tidak menggenang. Untuk tempat pensil, lewati langkah ini.</li>
      </ol>`,
  },
  {
    id: "celengan-kardus",
    topik: "daur",
    judul: "Cara membuat celengan anak dari kardus dengan mudah",
    gambar: "Rectangle 260 (1).webp",
    ringkasan: "Mau ajarkan anak menabung sejak dini tapi tidak punya celengan? Buat dari kardus.",
    isi: `
      <p>Celengan kardus gampang dibuat dan bisa jadi cara seru untuk mengajak anak menabung.</p>
      <p><b>Bahan :</b> kardus bekas, penggaris, pensil, cutter, lem, dan tali atau benang tebal.</p>
      <ol>
        <li>Potong kardus jadi 6 persegi dengan ukuran sama, misalnya 12 x 12 cm.</li>
        <li>Buat lubang tipis sekitar 4 x 0,5 cm di tengah salah satu persegi untuk memasukkan uang.</li>
        <li>Rekatkan semua sisi jadi kotak, bagian yang berlubang di atas.</li>
        <li>Lubangi pinggirannya lalu jahit dengan tali supaya lebih kuat dan rapi.</li>
        <li>Hias bersama anak, bisa dengan spidol, kertas warna, atau stiker.</li>
      </ol>`,
  },
  {
    id: "rubis-challenge",
    topik: "event",
    judul: "Rubis Challenge",
    gambar: "Frame 163080.webp",
    ringkasan: "Ayo kerjain misi harian dari Rubisold dan dapatkan voucher gopay senilai ratusan ribu rupiah sekarang.",
  },
  {
    id: "ramadhan-give",
    topik: "event",
    judul: "Ramadhan Give",
    gambar: "Frame 163081.webp",
    ringkasan: "Yuk ikut kerja bakti, agar membuat lingkungan tetap bersih di bulan yang suci, lalu dapatkan voucher THR",
  },
  {
    id: "rubis-store",
    topik: "event",
    judul: "Rubis Store",
    gambar: "Frame 163081 (1).webp",
    ringkasan: "Yuk datang dan meriahkan Rubis store, dapatkan karya seni indah sesuai selera mu dengan harga terjangkau",
  },
  {
    id: "tps-3r",
    topik: "lingkungan",
    judul: "Warga Banjar tolak pembangunan TPS 3R",
    gambar: "Lngkn (1).webp",
    ringkasan: "Perbekel Sembung mengakui warga Banjar Tegal menyatakan menolak pembangunan TPS 3R sejak dua bulan lalu.",
  },
  {
    id: "tpst-badung",
    topik: "lingkungan",
    judul: "Badung akui tangani sampah di TPST belum optimal",
    gambar: "Lngkn (2).webp",
    ringkasan: "Badung mengakui penanganan sampah belum optimal di TPST menjelang TPA Suwung akan ditutup pada Maret 2023.",
  },
  {
    id: "bakar-sampah",
    topik: "lingkungan",
    judul: "Dampak bakar sampah di jabodetabek setara dengan",
    gambar: "Lngkn (3).webp",
    ringkasan: "Dampak bakar sampah di ruang terbuka di Jabodetabek ternyata nyaris setara dengan kebakaran hutan di Kalimantan pada 2021.",
  },
  {
    id: "denda-nyampah",
    topik: "lingkungan",
    judul: "Ngeyel! bisa denda Rp 500 Ribu, tetap ada yang nyampah.",
    gambar: "Lngkn (4).webp",
    ringkasan: "Pembuang sampah di jembatan Besole ruas jalan Jogja-Solo, Ceper, Klaten, masih nekat. Meski sudah ada spanduk ancaman denda.",
  },
  {
    id: "kurir-sma",
    topik: "dribis",
    judul: "Kini anak SMA bisa daftar jadi kurir Dribis loh",
    gambar: "drbs (3).webp",
    ringkasan: "Pada tanggal 3 Januari Nasywa Zahra selaku CEO Rubisold mengatakan bahwa lowongan pekerjaan Dribis tidak memerlukan batas 17...",
  },
  {
    id: "kurir-truk",
    topik: "dribis",
    judul: "Info loker untuk para kurir truk nih. Dribis buka lowongan untuk..",
    gambar: "drbs (1).webp",
    ringkasan: "Tak hanya motor dan sepeda kini Dribis buka lowongan untuk para kurir truk. Catat syarat pendaftarannya dan tanggal tutup sekarang.",
  },
  {
    id: "kurir-sampah",
    topik: "dribis",
    judul: "Rubisold buka lowongan kurir sampah ini syaratnya !",
    gambar: "drbs (2).webp",
    ringkasan: "Mulai dari bulan januari 2023 hingga akhir juli 2023 Rubisold kini buka peluang pekerjaan untuk para undergraduate !. Cek syaratnya",
  },
  {
    id: "rumah-koran",
    topik: "daur",
    judul: "Cara membuat rumah - rumahan dari koran dengan mudah",
    gambar: "Rectangle 260 (2).webp",
    ringkasan: "Si kecil dapat tugas membuat kerajinan? Dibuat jadi rumah-rumahan aja.",
    isi: `
      <p>Koran yang digulung rapat ternyata cukup kaku untuk disusun jadi rumah - rumahan.</p>
      <p><b>Bahan :</b> koran bekas, lem putih, gunting, kardus untuk alas, dan cat kalau mau diwarnai.</p>
      <ol>
        <li>Gulung lembaran koran kecil - kecil dan rapat, lalu rekatkan ujungnya. Buat sekitar 40 gulungan.</li>
        <li>Potong gulungan sesuai ukuran dinding yang kamu mau.</li>
        <li>Susun dan tempel gulungan berjajar untuk membuat 4 sisi dinding. Sisakan ruang untuk pintu dan jendela.</li>
        <li>Rekatkan keempat dinding di atas alas kardus, tunggu sampai kering.</li>
        <li>Buat dua bidang atap dengan cara yang sama lalu pasang miring di atas dinding.</li>
      </ol>`,
  },
  {
    id: "voucher-33",
    topik: "event",
    judul: "Voucher 3.3",
    gambar: "Frame 163080 (1).webp",
    ringkasan: "Ikuti Event ini dan dapatkan voucher keberuntungan mu secara gratis untuk gandakan koin dari hasil penjualan mu",
  },
  {
    id: "kurir-sepeda",
    topik: "dribis",
    judul: "Dribis buka lowongan untuk para kurir sepeda.",
    gambar: "Rectangle 260 (3).webp",
    ringkasan: "Gak perlu motor !!. Kamu hanya perlu siapkan sepeda untuk mendaftar menjadi kurir Dribis. Nikmati penghasilan tambahan tanpa..",
  },
  {
    id: "diy-botol",
    topik: "diy",
    judul: "Top 20 DIY Botol Plastik termudah untuk dibuat di rumah",
    gambar: "Rectangle 260 (4).webp",
    ringkasan: "Daripada dibuang, kamu bisa mengolah botol plastik menjadi barang yang bakal berguna. Bahkan, untuk membuat DIY ini hanya perlu ...",
  },
  {
    id: "kain-perca",
    topik: "diy",
    judul: "Punya kain bekas ? Jangan dibuang ternyata bisa bernilai lo",
    gambar: "Rectangle 260 (5).webp",
    ringkasan: "Kain perca adalah salah satu bahan kerajinan tangan yang paling mudah didapat. Banyak sekali contoh benda yang bisa dibuat dari . . .",
  },
  {
    id: "craft-koran",
    topik: "diy",
    judul: "15 Craft Cantik & Berguna yang Cuma Berbahan Kertas Koran!",
    gambar: "Rectangle 260 (6).webp",
    ringkasan: "Hampir bisa dipastikan kita pasti punya koran, tabloid, atau majalah bekas di dalam rumah. Sayangnya setelah selesai dibaca . . .",
  },
  {
    id: "kaleng-susu",
    topik: "diy",
    judul: "17 Cara kreatif memanfaatkan kaleng susu bekas untuk hiasan.",
    gambar: "Rectangle 260 (7).webp",
    ringkasan: "Untuk mendapatkan hiasan rumah cantik tidak selalu butuh modal besar. Tapi sebagai gantinya, kamu bisa menggunakan kaleng . . .",
  },
  {
    id: "prediksi-sampah",
    topik: "lingkungan",
    judul: "Prediksi jumlah volume sampah Jakarta pada tahun 2023 - 2024",
    gambar: "konten1 (2).webp",
    ringkasan: "Menurut data Kementerian Lingkungan Hidup & Kehutanan . . .",
  },
  {
    id: "penanggulangan-sampah",
    topik: "lingkungan",
    judul: "Penanggulangan sampah yang dianjurkan oleh Pemerintah",
    gambar: "konten2.webp",
    ringkasan: "Pemerintah menghimbau kepada masyarakat bahwasanya...",
  },
  {
    id: "denda-20-juta",
    topik: "lingkungan",
    judul: "Buang Sampah Sembarangan, Warga Bisa Didenda hingga Rp 20 Juta",
    gambar: "konten3.webp",
    ringkasan: "Warga yang terbukti membuang sampah sembarangan di Jakarta...",
  },
  {
    id: "yogyakarta-darurat",
    topik: "lingkungan",
    judul: "Daerah Istimewa Yogyakarta dikabarkan darurat sampah",
    gambar: "konten4.webp",
    ringkasan: "Daerah Istimewa Yogyakarta menempati peringkat ke-2 sebagai penyumbang...",
  },
  {
    id: "sampah-gresik",
    topik: "lingkungan",
    judul: "Ada 200 Ton Sampah di Gresik Tiap Harinya",
    gambar: "konten5.webp",
    ringkasan: "Sedangkan Tempat penampungan sementara (TPS) maupun ...",
  },
  {
    id: "hpsn-2023",
    topik: "lingkungan",
    judul: "Peringatan Hari Peduli Sampah Nasional 2023",
    gambar: "konten6.webp",
    ringkasan: "Peringatan Hari Peduli Sampah Nasional (HPSN) dirasa masih...",
  },
  {
    id: "sampah-bandung-barat",
    topik: "lingkungan",
    judul: "Sampah di Bandung Barat Tak Terangkut Setiap Hari",
    gambar: "konten7.webp",
    ringkasan: "Sebanyak 26 ton sampah menumpuk di permukiman warga setiap ...",
  },
  {
    id: "peringkat-dua",
    topik: "lingkungan",
    judul: "Indonesia menduduki peringkat dua dunia sebagai penyumbang sampah . . .",
    gambar: "konten8.webp",
    ringkasan: "Saat ini Indonesia menduduki peringkat dua dunia sebagai penyumbang . . .",
  },
];

const kartuArtikel = (a) => `
  <li><a href="artikel.html?id=${a.id}">
    <img src="../img/${a.gambar}" alt="" loading="lazy" width="250" height="150" />
    <h3>${a.judul}</h3>
    <p>${a.ringkasan}</p>
  </a></li>`;
