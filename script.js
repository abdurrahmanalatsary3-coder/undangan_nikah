// Animasi ketika halaman selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  const invitation = document.querySelector(".invitation");

  invitation.classList.add("loaded");

  console.log("Wedding Invitation loaded successfully!");
});

// Tahun pernikahan
const weddingYear = 2032;

document.querySelector(".year").textContent = weddingYear;
document.querySelector(".footer").textContent =
  `A beautiful beginning · ${weddingYear}`;
