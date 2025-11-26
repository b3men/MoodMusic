import { getMusicByMood, renderMusicList, searchMusicOrArtist } from "./music.js";
import { getImages, renderImages } from "../images/image.js";
import { saveLastMood, getLastMood } from "../images/storage.js";

document.addEventListener("DOMContentLoaded", async () => {
    const lastMood = getLastMood();
    if (lastMood) {
        await updateMoodContent(lastMood);
    }
});

async function updateMoodContent(mood) {
    saveLastMood(mood);

    const musicList = await getMusicByMood(mood);
    renderMusicList(musicList);

    const imgList = await getImages(mood);
    renderImages(imgList);
}

document.querySelectorAll("#moods button").forEach(btn => {
    btn.addEventListener("click", async () => {
        const mood = btn.dataset.mood;
        if (!mood) return;

        await updateMoodContent(mood);
    });
});

const searchInput = document.querySelector("#search-input");
const searchBtn = document.querySelector("#search-btn");

async function handleSearch() {
    const query = searchInput.value.trim();
    if (!query) return;

    const list = await searchMusicOrArtist(query);
    renderMusicList(list);
}

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keypress", (ev) => {
    if (ev.key === "Enter") handleSearch();
});

document.querySelector("#close-modal").addEventListener("click", () => {
    const musicModal = document.querySelector("#music-modal");
    musicModal.classList.add("hidden");
    document.querySelector("#modal-audio").pause();
});

const imgModal = document.getElementById("img-modal");
const modalImg = document.getElementById("modal-img");
const closeImgModal = document.getElementById("close-img-modal");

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