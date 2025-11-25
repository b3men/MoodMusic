import { getMusicByMood, renderMusicList } from "./music.js";
import { getImages, renderImages } from "./image.js";
import { saveLastMood, getLastMood } from "./storage.js";

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("music-modal");
    const modalCover = document.getElementById("modal-cover");
    const modalTitle = document.getElementById("modal-title");
    const modalArtist = document.getElementById("modal-artist");
    const modalAudio = document.getElementById("modal-audio");
    const closeModal = document.getElementById("close-modal");
    const imgModal = document.getElementById("img-modal");
    const modalImg = document.getElementById("modal-img");
    const closeImgModal = document.getElementById("close-img-modal");

    document.addEventListener("click", (e) => {
        if (e.target.classList.contains("play-btn")) {
            const card = e.target.parentElement;
            modalCover.src = card.dataset.cover;
            modalTitle.textContent = card.dataset.title;
            modalArtist.textContent = card.dataset.artist;
            modalAudio.src = card.dataset.preview;
            modal.classList.remove("hidden");
            modalAudio.play().catch(() => { });
        }
    });

    closeModal.addEventListener("click", () => {
        modalAudio.pause();
        modal.classList.add("hidden");
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modalAudio.pause();
            modal.classList.add("hidden");
        }
    });

    async function searchMusic(query) {
        const proxy = "https://corsproxy.io/?";
        const url = `https://api.deezer.com/search?q=${encodeURIComponent(query)}`;
        const response = await fetch(proxy + encodeURIComponent(url));
        const text = await response.text();

        try {
            return JSON.parse(text).data || [];
        } catch (e) {
            console.error("Erro ao interpretar JSON da busca:", text);
            return [];
        }
    }

    async function loadContent(mood) {
        saveLastMood(mood);
        const music = await getMusicByMood(mood);
        renderMusicList(music);
        const images = await getImages(mood);
        renderImages(images);
        animateCards();
    }

    function animateCards() {
        anime({
            targets: ".card",
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 800,
            delay: anime.stagger(100)
        });
    }

    document.addEventListener("click", (e) => {
        if (e.target.closest("#img-container .card img")) {
            modalImg.src = e.target.src;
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

    document.querySelectorAll("button[data-mood]").forEach(btn => {
        btn.addEventListener("click", () => {
            const mood = btn.dataset.mood;
            loadContent(mood);
        });
    });

    const searchBtn = document.getElementById("search-btn");
    const searchInput = document.getElementById("search-input");
    async function processSearch() {
        const text = searchInput.value.trim();
        if (!text) return;
        const results = await searchMusic(text);
        renderMusicList(results);
        animateCards();
    }
    searchBtn.addEventListener("click", processSearch);
    searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") processSearch();
    });
    const lastMood = getLastMood();
    if (lastMood) loadContent(lastMood);
})    