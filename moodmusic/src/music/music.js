const moodKeywords = {
  happy: "happy music",
  relaxed: "chill music",
  focus: "study music",
  energy: "rock music"
};

export async function getMusicByMood(mood) {
  const term = moodKeywords[mood] || "music";
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=12`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.results || data.results.length === 0) return [];

  const filtered = data.results.filter(item => item.previewUrl);
  return convertItunesToMusicList(filtered);
}

export async function searchMusicOrArtist(query) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=12`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.results || data.results.length === 0) return [];

  const filtered = data.results.filter(item => item.previewUrl);
  return convertItunesToMusicList(filtered);
}

function convertItunesToMusicList(results) {
  return results.map(item => ({
    title: item.trackName,
    artist: {
      name: item.artistName
    },
    album: {
      cover_medium: item.artworkUrl100.replace("100x100", "300x300"),
      cover_big: item.artworkUrl100.replace("100x100", "600x600")
    },
    preview: item.previewUrl
  }));
}

export function renderMusicList(list) {
  const container = document.querySelector("#music-container");
  container.innerHTML = "";

  if (!list || list.length === 0) {
    container.innerHTML = `<p style="opacity:0.7">Nenhuma música encontrada.</p>`;
    return;
  }

  container.innerHTML = list.map(music => `
    <div class="card music-card"
         data-title="${music.title}"
         data-artist="${music.artist.name}"
         data-cover="${music.album.cover_big}"
         data-preview="${music.preview}">
      <img src="${music.album.cover_medium}" alt="">
      <h3>${music.title}</h3>
      <p>${music.artist.name}</p>
      <button class="play-btn">Ouvir Prévia ▶️</button>
    </div>
  `).join("");

  document.querySelectorAll(".play-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.parentElement;

      document.querySelector("#modal-cover").src = card.dataset.cover;
      document.querySelector("#modal-title").textContent = card.dataset.title;
      document.querySelector("#modal-artist").textContent = card.dataset.artist;

      const audio = document.querySelector("#modal-audio");
      audio.src = card.dataset.preview;

      document.querySelector("#music-modal").classList.remove("hidden");
      audio.play().catch(() => { });
    });
  });
}