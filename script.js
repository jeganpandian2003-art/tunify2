const audio = document.getElementById("audio-player");
const trackInfo = document.getElementById("track-info");
const masterPlay = document.getElementById("masterPlay");
const playlistContainer = document.getElementById("playlist-container");
const playlistTitle = document.getElementById("playlist-title");

let currentPlaying = null;
let currentPlaylistName = "";

// Playlists
const playlists = {
  tamil: [
    { title: "Munbe vaa", src: "songs/Munbe Vaa.mp3" },
    { title: "Pachai nirame", src: "songs/Pachchai-Nirame.mp3" }
  ],
  telugu: [
    { title: "Hridayam Lopala", src: "songs/Hridayam Lopala.mp3" }
  ],
  hindi: [
    { title: "pardesiya", src: "songs/pardesiya.mp3" }
  ]
};

// Load Playlist
function loadPlaylist(name) {
  currentPlaylistName = name;
  const songs = playlists[name];
  playlistTitle.textContent = name.charAt(0).toUpperCase() + name.slice(1) + " Playlist";
  playlistContainer.innerHTML = '';

  songs.forEach(song => {
    const songDiv = document.createElement('div');
    songDiv.classList.add('song');
    songDiv.setAttribute('data-src', song.src);
    songDiv.innerHTML = `
      <p>${song.title}</p>
      <button class="play-btn">▶️</button>
    `;
    playlistContainer.appendChild(songDiv);
  });

  attachPlayEvents();
}

// Attach Play Events
function attachPlayEvents() {
  const playButtons = document.querySelectorAll(".play-btn");
  playButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const songElement = btn.parentElement;
      const src = songElement.getAttribute("data-src");

      if (currentPlaying === songElement) {
        audio.pause();
        btn.textContent = "▶️";
        trackInfo.textContent = "Paused";
        currentPlaying = null;
        return;
      }

      if (currentPlaying) {
        currentPlaying.querySelector(".play-btn").textContent = "▶️";
      }

      audio.src = src;
      audio.play();
      trackInfo.textContent = "Playing: " + songElement.querySelector("p").textContent;
      btn.textContent = "⏸️";
      currentPlaying = songElement;
    });
  });
}

// Master Play/Pause
masterPlay.addEventListener("click", () => {
  if (!audio.src) return;

  if (audio.paused) {
    audio.play();
    masterPlay.textContent = "⏸️";
    trackInfo.textContent = "Playing...";
  } else {
    audio.pause();
    masterPlay.textContent = "▶️";
    trackInfo.textContent = "Paused";
  }
});

// Add Song Dynamically
function addSong() {
  const title = document.getElementById("song-title").value.trim();
  const src = document.getElementById("song-src").value.trim();

  if (!title || !src || !currentPlaylistName) {
    alert("Please fill in all fields and select a playlist first.");
    return;
  }

  playlists[currentPlaylistName].push({ title, src });
  loadPlaylist(currentPlaylistName);
  document.getElementById("song-title").value = '';
  document.getElementById("song-src").value = '';
}

// Toggle Sliding Window
function toggleSlide() {
  const slideBox = document.getElementById("slide-box");
  slideBox.classList.toggle("open");
}

let currentIndex = 0;

function showSlide(index) {
  const slider = document.getElementById("sliderImages");
  const totalSlides = slider.children.length;

  if (index >= totalSlides) currentIndex = 0;
  else if (index < 0) currentIndex = totalSlides - 1;
  else currentIndex = index;

  slider.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}
