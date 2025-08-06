function searchSongs() {
  const artist = document.getElementById('artistInput').value.trim();
  const songsContainer = document.getElementById('songsContainer');
  songsContainer.innerHTML = '';

  if (!artist) {
    songsContainer.innerHTML = "<p>Please enter an artist name.</p>";
    return;
  }

  // JSONP for Deezer API
  const script = document.createElement('script');
  const callbackName = 'jsonpCallback_' + Math.floor(Math.random() * 10000);

  window[callbackName] = function(data) {
    if (!data.data.length) {
      songsContainer.innerHTML = "<p>No songs found for this artist.</p>";
      return;
    }

    data.data.forEach(song => {
      const songHTML = `
        <div class="song">
          <img src="${song.album.cover_medium}" alt="Album Cover">
          <div class="song-details">
            <h3>${song.title}</h3>
            <p>${song.artist.name}</p>
          </div>
          <button onclick="playPreview('${song.preview}')">▶️ Play</button>
        </div>
      `;
      songsContainer.innerHTML += songHTML;
    });

    delete window[callbackName];
    document.body.removeChild(script);
  };

  script.src = `https://api.deezer.com/search?q=${encodeURIComponent(artist)}&output=jsonp&callback=${callbackName}`;
  document.body.appendChild(script);
}

let currentAudio = null;

function playPreview(url) {
  if (currentAudio) {
    currentAudio.pause();
  }
  currentAudio = new Audio(url);
  currentAudio.play();
}
