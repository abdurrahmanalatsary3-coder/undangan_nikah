document.addEventListener("DOMContentLoaded", () => {
  // Mengambil elemen HTML
  const openInvitation = document.getElementById("openInvitation");
  const cover = document.getElementById("cover");
  const website = document.getElementById("website");
  const weddingMusic = document.getElementById("weddingMusic");
  const musicButton = document.getElementById("musicButton");

  // Membuka undangan
  openInvitation.addEventListener("click", () => {
    // Menutup cover
    cover.classList.add("closed");

    // Menampilkan halaman utama
    website.classList.add("active");

    // Menjalankan animasi halaman
    setTimeout(() => {
      website.classList.add("visible");
    }, 50);

    // Memutar musik
    weddingMusic
      .play()
      .then(() => {
        musicButton.style.display = "block";
        musicButton.classList.add("playing");
      })
      .catch((error) => {
        console.log("Musik gagal diputar:", error);
      });
  });

  // Tombol musik
  musicButton.addEventListener("click", () => {
    if (weddingMusic.paused) {
      weddingMusic
        .play()
        .then(() => {
          musicButton.classList.add("playing");
        })
        .catch((error) => {
          console.log("Musik gagal diputar:", error);
        });
    } else {
      weddingMusic.pause();
      musicButton.classList.remove("playing");
    }
  });

  console.log("Wedding Invitation loaded successfully!");
});
