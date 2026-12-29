// kalau link tokonya sudah ada, isi di sini
const toko = { play: "", apple: "" };

document.querySelectorAll(".toko button").forEach((t) =>
  t.addEventListener("click", () => {
    const link = toko[t.dataset.toko];
    if (link) return open(link, "_blank", "noopener");
    document.getElementById("kabar").innerHTML =
      `Link ${t.querySelector("b").textContent} belum dipasang di sini. Tanya kami di <a href="https://www.instagram.com/rubisold_/" target="_blank" rel="noopener">Instagram @rubisold_</a>.`;
  })
);
