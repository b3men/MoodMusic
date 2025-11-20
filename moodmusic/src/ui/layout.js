// ui/layout.js

export function createLayout() {
    const app = document.body;

    // 🔶 Header
    const header = document.createElement("header");
    header.classList.add("header");
    header.innerHTML = `
        <h1>MoodMusic 🎧</h1>
        <p>Escolha sua vibe e descubra músicas e imagens do seu mood!</p>
    `;

    // 🔵 Seção de botões
    const vibesSection = document.createElement("section");
    vibesSection.classList.add("vibes-container");
    vibesSection.innerHTML = `
        <h2>Como está seu humor hoje?</h2>
        <div class="vibes-buttons" id="vibesButtons"></div>
    `;

    // 🎵 Seção de músicas
    const musicSection = document.createElement("section");
    musicSection.classList.add("music-section");
    musicSection.innerHTML = `
        <h2>🎵 Playlist do Mood</h2>
        <div id="music-cards" class="cards-grid"></div>
    `;

    // 🖼️ Seção de imagens
    const imageSection = document.createElement("section");
    imageSection.classList.add("image-section");
    imageSection.innerHTML = `
        <h2>🖼️ Artes e Imagens</h2>
        <div id="gallery" class="gallery-grid"></div>
    `;

    // ⚫ Footer
    const footer = document.createElement("footer");
    footer.classList.add("footer");
    footer.innerHTML = `<p>💜 Desenvolvido pelo grupo MoodMusic</p>`;

    // Adicionando tudo ao body
    app.append(header, vibesSection, musicSection, imageSection, footer);
}