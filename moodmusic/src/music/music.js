const moodGenres = {
  happy: 132,
  relaxed: 122,
  focus: 98,
  energy: 106
};
export async function getMusicByMood(mood) {
  const genreId = moodGenres[mood] || 132;
  const url = `https://api.deezer.com/genre/${genreId}/artists`;
  const proxy = "https://corsproxy.io/?";
  const response = await fetch(proxy + encodeURIComponent(url));
  const text = await response.text();
  let artists;
  try {
    artists = JSON.parse(text).data;
  } catch {
    return [];
  }
  if (!artists || artists.length === 0) return [];
  const artistId = artists[0].id;
  return await getTopTracksByArtist(artistId);
}

export async function searchMusicOrArtist(query) {
  const proxy = "https://corsproxy.io/?";
  const musicUrl = `https://api.deezer.com/search?q=track:"${query}"`;
  let response = await fetch(proxy + encodeURIComponent(musicUrl));
  let text = await response.text();

  try {
    const result = JSON.parse(text).data;
    if (result.length > 0) return result;
  } catch { }

  const artistUrl = `https://api.deezer.com/search/artist?q=${query}`;
  response = await fetch(proxy + encodeURIComponent(artistUrl));
  text = await response.text();
  let artists;
  try {
    artists = JSON.parse(text).data;
  } catch {
    return [];
  }
  if (!artists || artists.length === 0) return [];
  return await getTopTracksByArtist(artists[0].id);
}
async function getTopTracksByArtist(artistId) {
  const proxy = "https://corsproxy.io/?";
  const url = `https://api.deezer.com/artist/${artistId}/top?limit=10`;
  const response = await fetch(proxy + encodeURIComponent(url));
  const text = await response.text();

  try {
    const musicData = JSON.parse(text);
    return musicData.data || [];
  } catch {
    return [];
  }
}

export function renderMusicList(list) {
  const container = document.querySelector("#music-container");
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