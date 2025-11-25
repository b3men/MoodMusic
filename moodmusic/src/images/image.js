// 🔹 PEGAR IMAGENS POR HUMOR
export async function getImages(mood) {
  const keywords = {
    happy: "nature",
    relaxed: "water",
    focus: "city",
    energy: "sports"
  };

  const tag = keywords[mood] || "random";
  let images = [];

  for (let i = 0; i < 8; i++) {
    images.push({ url: `https://picsum.photos/seed/${tag}${i}/400/300` });
  }

  return images;
}

// 🔹 RENDER IMAGENS
export function renderImages(list) {
  const container = document.querySelector("#img-container");
  container.innerHTML = list.map(img => `
    <div class="card">
        <img src="${img.url}" alt="">
    </div>
  `).join("");
}

// 🔹 MODAL DE IMAGENS
const imgModal = document.getElementById("img-modal");
const modalImg = document.getElementById("modal-img");
const closeImgModal = document.getElementById("close-img-modal");

document.addEventListener("click", (e) => {
  if (e.target.closest("#img-container .card img")) {
    const imgSrc = e.target.src;
    modalImg.src = imgSrc;
    imgModal.classList.remove("hidden");
  }
});

closeImgModal.addEventListener("click", () => {
  imgModal.classList.add("hidden");
  modalImg.src = "";
});

imgModal.addEventListener("click", (e) => {
  if (e.target === imgModal) {
    imgModal.classList.add("hidden");
    modalImg.src = "";
  }
});