// Music Player Application

// Sample playlist data (users can add their own audio files)
const playlist = [
    {
        title: "Summer Vibes",
        artist: "Demo Artist 1",
        duration: "3:24",
        // Use a demo audio URL or local file
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Midnight Dreams",
        artist: "Demo Artist 2",
        duration: "4:12",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Ocean Waves",
        artist: "Demo Artist 3",
        duration: "3:45",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        title: "City Lights",
        artist: "Demo Artist 4",
        duration: "4:01",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        title: "Morning Coffee",
        artist: "Demo Artist 5",
        duration: "3:33",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    }
];

// DOM Elements
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const progressBar = document.getElementById('progressBar');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');
const playIcon = document.querySelector('.play-icon');
const pauseIcon = document.querySelector('.pause-icon');
const playlistContainer = document.getElementById('playlist');
const volumeSlider = document.getElementById('volumeSlider');
const volumeBtn = document.getElementById('volumeBtn');
const volumeIcon = document.querySelector('.volume-icon');
const muteIcon = document.querySelector('.mute-icon');
const albumImage = document.getElementById('albumImage');

// Player State
let currentTrackIndex = 0;
let isPlaying = false;
let isShuffle = false;
let repeatMode = 0; // 0: no repeat, 1: repeat all, 2: repeat one

// Initialize Player
function init() {
    loadTrack(currentTrackIndex);
    renderPlaylist();
    setupEventListeners();
    setVolume(70);
}

// Load Track
function loadTrack(index) {
    const track = playlist[index];
    audioPlayer.src = track.src;
    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;
    updateActivePlaylistItem();
}

// Render Playlist
function renderPlaylist() {
    playlistContainer.innerHTML = '';
    playlist.forEach((track, index) => {
        const item = document.createElement('div');
        item.className = 'playlist-item';
        if (index === currentTrackIndex) {
            item.classList.add('active');
        }
        item.innerHTML = `
            <div class="playlist-item-number">${index + 1}</div>
            <div class="playlist-item-info">
                <div class="playlist-item-title">${track.title}</div>
                <div class="playlist-item-artist">${track.artist}</div>
            </div>
            <div class="playlist-item-duration">${track.duration}</div>
        `;
        item.addEventListener('click', () => {
            currentTrackIndex = index;
            loadTrack(currentTrackIndex);
            play();
        });
        playlistContainer.appendChild(item);
    });
}

// Update Active Playlist Item
function updateActivePlaylistItem() {
    const items = document.querySelectorAll('.playlist-item');
    items.forEach((item, index) => {
        if (index === currentTrackIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Play
function play() {
    audioPlayer.play();
    isPlaying = true;
    playIcon.classList.add('hidden');
    pauseIcon.classList.remove('hidden');
    albumImage.classList.add('playing');
}

// Pause
function pause() {
    audioPlayer.pause();
    isPlaying = false;
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    albumImage.classList.remove('playing');
}

// Toggle Play/Pause
function togglePlay() {
    if (isPlaying) {
        pause();
    } else {
        play();
    }
}

// Previous Track
function previousTrack() {
    if (currentTrackIndex > 0) {
        currentTrackIndex--;
    } else {
        currentTrackIndex = playlist.length - 1;
    }
    loadTrack(currentTrackIndex);
    if (isPlaying) {
        play();
    }
}

// Next Track
function nextTrack() {
    if (isShuffle) {
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * playlist.length);
        } while (randomIndex === currentTrackIndex && playlist.length > 1);
        currentTrackIndex = randomIndex;
    } else {
        if (currentTrackIndex < playlist.length - 1) {
            currentTrackIndex++;
        } else {
            currentTrackIndex = 0;
        }
    }
    loadTrack(currentTrackIndex);
    if (isPlaying) {
        play();
    }
}

// Toggle Shuffle
function toggleShuffle() {
    isShuffle = !isShuffle;
    if (isShuffle) {
        shuffleBtn.classList.add('active');
    } else {
        shuffleBtn.classList.remove('active');
    }
}

// Toggle Repeat
function toggleRepeat() {
    repeatMode = (repeatMode + 1) % 3;
    if (repeatMode === 0) {
        repeatBtn.classList.remove('active');
        audioPlayer.loop = false;
    } else if (repeatMode === 1) {
        repeatBtn.classList.add('active');
        audioPlayer.loop = false;
    } else {
        repeatBtn.classList.add('active');
        audioPlayer.loop = true;
    }
}

// Update Progress Bar
function updateProgress() {
    const { currentTime, duration } = audioPlayer;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    currentTimeEl.textContent = formatTime(currentTime);
    if (duration) {
        totalTimeEl.textContent = formatTime(duration);
    }
}

// Format Time
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Seek
function seek(e) {
    const width = progressBar.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    audioPlayer.currentTime = (clickX / width) * duration;
}

// Set Volume
function setVolume(value) {
    audioPlayer.volume = value / 100;
    volumeSlider.value = value;

    if (value === 0) {
        volumeIcon.classList.add('hidden');
        muteIcon.classList.remove('hidden');
    } else {
        volumeIcon.classList.remove('hidden');
        muteIcon.classList.add('hidden');
    }
}

// Toggle Mute
function toggleMute() {
    if (audioPlayer.volume > 0) {
        audioPlayer.dataset.previousVolume = audioPlayer.volume;
        setVolume(0);
    } else {
        const previousVolume = audioPlayer.dataset.previousVolume || 0.7;
        setVolume(previousVolume * 100);
    }
}

// Event Listeners
function setupEventListeners() {
    // Play/Pause
    playBtn.addEventListener('click', togglePlay);

    // Previous/Next
    prevBtn.addEventListener('click', previousTrack);
    nextBtn.addEventListener('click', nextTrack);

    // Shuffle/Repeat
    shuffleBtn.addEventListener('click', toggleShuffle);
    repeatBtn.addEventListener('click', toggleRepeat);

    // Progress Bar
    audioPlayer.addEventListener('timeupdate', updateProgress);
    progressBar.addEventListener('click', seek);

    // Track Ended
    audioPlayer.addEventListener('ended', () => {
        if (repeatMode === 2) {
            play();
        } else if (repeatMode === 1) {
            nextTrack();
        } else {
            if (currentTrackIndex < playlist.length - 1) {
                nextTrack();
            } else {
                pause();
                audioPlayer.currentTime = 0;
            }
        }
    });

    // Volume
    volumeSlider.addEventListener('input', (e) => {
        setVolume(e.target.value);
    });

    volumeBtn.addEventListener('click', toggleMute);

    // Metadata Loaded
    audioPlayer.addEventListener('loadedmetadata', () => {
        totalTimeEl.textContent = formatTime(audioPlayer.duration);
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                togglePlay();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                previousTrack();
                break;
            case 'ArrowRight':
                e.preventDefault();
                nextTrack();
                break;
            case 'ArrowUp':
                e.preventDefault();
                const newVolumeUp = Math.min(100, parseInt(volumeSlider.value) + 10);
                setVolume(newVolumeUp);
                break;
            case 'ArrowDown':
                e.preventDefault();
                const newVolumeDown = Math.max(0, parseInt(volumeSlider.value) - 10);
                setVolume(newVolumeDown);
                break;
        }
    });
}

// Initialize on Load
init();
