const moodGenres = {
  happy: 132,
  relaxed: 122,
  focus: 98,
  energy: 106
};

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