// menu
const menu = document.getElementById("wrapper-menu");
const bgMenu = document.querySelector(".wrapper-menu .bg-menu");
// let widthScreen = screen.width;

addEventListener("scroll", function () {
  if (window.innerWidth > 700) {
    bgMenu.style.opacity = "0";
    if (window.scrollY !== 0) {
      // console.log(window.scrollY)
      menu.style.background = "rgba(255, 255, 255)";
      menu.style.boxShadow = "0px 5px 10px rgb(153, 153, 153, .3)";
    } else {
      menu.style.background = "rgba(255, 255, 255, 0)";
      menu.style.boxShadow = "0px 5px 10px rgb(153, 153, 153, .0)";
    }
  } else {
    if (window.scrollY !== 0) {
      bgMenu.style.opacity = "100";
    } else {
      bgMenu.style.opacity = "0";
    }
  }
});

// responsive menu
const listMenu = document.querySelector(".wrapper-menu .menu");
// const logoDesk = document.querySelector(".wrapper-menu .logo .desk")
// const logoMobile = document.querySelector(".wrapper-menu .logo .mobile")
const hamburger = document.querySelector(".toggle-menu .hamburger");
const close = document.querySelector(".toggle-menu .close");

hamburger.addEventListener("click", function () {
  hamburger.classList.toggle("active");
  close.classList.toggle("active");
  listMenu.classList.toggle("active");
  menu.style.background = "rgba(255, 255, 255)";
  menu.style.height = "100vh";
  menu.style.boxShadow = "5px 0px 10px rgba(133, 133, 133, 0.238)";
});

close.addEventListener("click", function () {
  hamburger.classList.toggle("active");
  close.classList.toggle("active");
  listMenu.classList.toggle("active");
  menu.style.background = "rgba(255, 255, 255, 0)";
  menu.style.height = "0vh";
  menu.style.boxShadow = "none";
});

// kalau layar dilebarkan saat menu terbuka, tutup dulu menunya
addEventListener("resize", function () {
  if (window.innerWidth > 700) {
    if (listMenu.classList.contains("active")) close.click();
    menu.style.height = "";
  }
});

//Testimonial Data
const testimonials = [
  {
    kota: "Jakarta",
    button: "#",
    desc: "Pada tahun 2021, volume sampah di Jakarta mencapai 3,08 juta ton dan pada tahun 2022 meningkat sampai 3,11 juta ton. Hal ini dikarenakan rendahnya keseriusan pemerintah maupun masyarakat dalam mengelola sampah ",
  },
  {
    kota: "Jawa Barat",
    button: "#",
    desc: "Pada tahun 2021, volume sampah di Jawa Barat mencapai 1,07 juta ton dan pada tahun 2022 meningkat sampai 1,11 juta ton. Hal ini dikarenakan kurangnya kesadaran masyarakat dalam mengolah sampah",
  },
  {
    kota: "Jawa Tengah",
    button: "#",
    desc: "Pada tahun 2021, volume sampah di Jawa Tengah mencapai 4,89 juta ton dan pada tahun 2022 meningkat sampai 6 juta ton. Hal ini dikarenakan kurangnya kesadaran masyarakat dalam mengolah sampah",
  },
  {
    kota: "Jawa Timur",
    button: "#",
    desc: "Pada tahun 2021, volume sampah di Jawa Timur mencapai 1,28 juta ton dan pada tahun 2022 meningkat sampai 1,48 juta ton. Hal ini dikarenakan kurangnya kesadaran masyarakat dalam mengolah sampah",
  },
  {
    kota: "DI Yogyakarta",
    button: "#",
    desc: "Pada tahun 2021, volume sampah di Yogyakarta mencapai 1 juta ton dan pada tahun 2022 meningkat sampai 1,13 juta ton. Hal ini dikarenakan kurangnya kesadaran masyarakat dalam mengolah sampah"
  },
];

//Current Slide
let i = 0;
//Total Slides
let j = testimonials.length;
//earth deg
let deg = 0;

let testimonialContainer = document.getElementById("testimonial-container");
let nextBtn = document.getElementById("next");
let prevBtn = document.getElementById("prev");
let earth = document.getElementById("earth");

let controlEarth = (e) => {
  if (e == 1) {
    deg += 72;
  } else {
    deg -= 72;
  }
  // console.log(deg)
  earth.style.transform = "rotate(" + -deg + "deg)";
};

let displayTestimonial = () => {
  testimonialContainer.innerHTML = `
    <h1>${testimonials[i].kota}</h1>
    <p>${testimonials[i].desc}</p>
    `;
};
// bumi & data sampah cuma ada di halaman informasi
if (testimonialContainer) {
  nextBtn.addEventListener("click", () => {
    i = (j + i + 1) % j;
    displayTestimonial();
    controlEarth(1);
  });
  prevBtn.addEventListener("click", () => {
    i = (j + i - 1) % j;
    displayTestimonial();
    controlEarth(0);
  });
  displayTestimonial();
}

// chart tahun
const infoTahun = document.querySelectorAll(".wrapper-info2");
const btnTahun = document.querySelectorAll(".wrapper-info2 .chart > .tahun");
const listTahun = document.querySelectorAll(".chart .list-tahun");

const tutupListTahun = () => {
  listTahun.forEach((list) => list.classList.remove("active"));
};

btnTahun.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    btn.nextElementSibling.classList.toggle("active");
  });
});

listTahun.forEach((list) => {
  list.addEventListener("click", function (e) {
    const pilihan = e.target.closest(".tahun");
    if (!pilihan) return;
    // teks tombol "2021" -> panel dengan id "info2-21"
    const id = "info2-" + pilihan.textContent.trim().slice(-2);
    infoTahun.forEach((info) => {
      info.classList.toggle("active", info.id === id);
    });
    tutupListTahun();
  });
});

document.addEventListener("click", tutupListTahun);

// filter card artikel
const filterBtn = document.getElementsByClassName("btn-filter");
if (filterBtn.length) {
  filterCards(filterBtn[0], "daurUlang");
}

// link footer yang butuh perlakuan khusus di halaman informasi
function bukaHash() {
  if (location.hash === "#event" && filterBtn.length) {
    filterCards(filterBtn[1], "event");
    document.getElementById("topik").scrollIntoView();
  } else if (location.hash === "#jenis-sampah") {
    const jenis = document.querySelector(".wrapper-info2.active .jenis-sampah");
    if (jenis) jenis.scrollIntoView();
  }
}
addEventListener("load", bukaHash);
addEventListener("hashchange", bukaHash);

// form kontak
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    // selama action masih kosong, jangan pura-pura terkirim
    if (!contactForm.getAttribute("action")) {
      e.preventDefault();
      document.getElementById("form-info").innerHTML =
        'Maaf, form ini belum aktif. Hubungi kami dulu lewat Instagram <a href="https://www.instagram.com/rubisold_/" target="_blank" rel="noopener">@rubisold_</a> ya.';
    }
  });
}

function filterCards(e, option) {
  let filterBtn = document.getElementsByClassName("btn-filter");
  let cards = document.getElementsByClassName("card-artikel");
  let i;

  // console.log(e)

  for (i = 0; i < cards.length; i++) {
    if (cards[i].classList.contains(option)) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
  for (i = 0; i < filterBtn.length; i++) {
    filterBtn[i].classList.remove("active");
    if (filterBtn[i] == e) {
      filterBtn[i].classList.add("active");
    }
    // e.classList.add("active")
  }
}
