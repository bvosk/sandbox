// Music Player App
// This is a demo music player that simulates playback without actual audio files

class MusicPlayer {
    constructor() {
        this.tracks = [
            {
                title: "Summer Vibes",
                artist: "Demo Artist",
                duration: 225 // 3:45 in seconds
            },
            {
                title: "Night Dreams",
                artist: "Demo Artist",
                duration: 252 // 4:12 in seconds
            },
            {
                title: "Morning Coffee",
                artist: "Demo Artist",
                duration: 178 // 2:58 in seconds
            }
        ];

        this.currentTrackIndex = 0;
        this.isPlaying = false;
        this.currentTime = 0;
        this.volume = 0.7;
        this.playbackInterval = null;

        this.initializeElements();
        this.attachEventListeners();
        this.loadTrack(0);
    }

    initializeElements() {
        // Player elements
        this.player = document.querySelector('.music-player');
        this.playBtn = document.getElementById('playBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');

        // Track info elements
        this.trackTitle = document.querySelector('.track-title');
        this.trackArtist = document.querySelector('.track-artist');

        // Progress elements
        this.progressBar = document.querySelector('.progress');
        this.progressSlider = document.querySelector('.progress-slider');
        this.currentTimeEl = document.querySelector('.current-time');
        this.durationTimeEl = document.querySelector('.duration-time');

        // Volume elements
        this.volumeSlider = document.querySelector('.volume-slider');

        // Playlist elements
        this.playlistItems = document.querySelectorAll('.playlist-item');
    }

    attachEventListeners() {
        // Playback controls
        this.playBtn.addEventListener('click', () => this.togglePlay());
        this.prevBtn.addEventListener('click', () => this.previousTrack());
        this.nextBtn.addEventListener('click', () => this.nextTrack());

        // Progress control
        this.progressSlider.addEventListener('input', (e) => this.seek(e));

        // Volume control
        this.volumeSlider.addEventListener('input', (e) => this.changeVolume(e));

        // Playlist items
        this.playlistItems.forEach((item, index) => {
            item.addEventListener('click', () => this.selectTrack(index));
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }

    loadTrack(index) {
        if (index < 0 || index >= this.tracks.length) return;

        this.currentTrackIndex = index;
        const track = this.tracks[index];

        // Update track info
        this.trackTitle.textContent = track.title;
        this.trackArtist.textContent = track.artist;

        // Reset progress
        this.currentTime = 0;
        this.updateProgress();
        this.durationTimeEl.textContent = this.formatTime(track.duration);

        // Update playlist UI
        this.updatePlaylistUI();
    }

    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        this.isPlaying = true;
        this.player.classList.add('playing');
        this.updatePlayButton();

        // Simulate playback by incrementing currentTime
        this.playbackInterval = setInterval(() => {
            const track = this.tracks[this.currentTrackIndex];
            this.currentTime += 0.1;

            if (this.currentTime >= track.duration) {
                this.nextTrack();
            } else {
                this.updateProgress();
            }
        }, 100);
    }

    pause() {
        this.isPlaying = false;
        this.player.classList.remove('playing');
        this.updatePlayButton();

        if (this.playbackInterval) {
            clearInterval(this.playbackInterval);
            this.playbackInterval = null;
        }
    }

    previousTrack() {
        let newIndex = this.currentTrackIndex - 1;
        if (newIndex < 0) {
            newIndex = this.tracks.length - 1;
        }

        const wasPlaying = this.isPlaying;
        this.pause();
        this.loadTrack(newIndex);

        if (wasPlaying) {
            this.play();
        }
    }

    nextTrack() {
        let newIndex = this.currentTrackIndex + 1;
        if (newIndex >= this.tracks.length) {
            newIndex = 0;
        }

        const wasPlaying = this.isPlaying;
        this.pause();
        this.loadTrack(newIndex);

        if (wasPlaying) {
            this.play();
        }
    }

    selectTrack(index) {
        if (index === this.currentTrackIndex && this.isPlaying) {
            this.pause();
        } else {
            const wasPlaying = this.isPlaying;
            this.pause();
            this.loadTrack(index);
            this.play();
        }
    }

    seek(event) {
        const track = this.tracks[this.currentTrackIndex];
        const seekTime = (event.target.value / 100) * track.duration;
        this.currentTime = seekTime;
        this.updateProgress();
    }

    changeVolume(event) {
        this.volume = event.target.value / 100;
        // In a real implementation, this would change the audio volume
    }

    updateProgress() {
        const track = this.tracks[this.currentTrackIndex];
        const percentage = (this.currentTime / track.duration) * 100;

        this.progressBar.style.width = `${percentage}%`;
        this.progressSlider.value = percentage;
        this.currentTimeEl.textContent = this.formatTime(this.currentTime);
    }

    updatePlayButton() {
        if (this.isPlaying) {
            this.playBtn.innerHTML = `
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                </svg>
            `;
        } else {
            this.playBtn.innerHTML = `
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            `;
        }
    }

    updatePlaylistUI() {
        this.playlistItems.forEach((item, index) => {
            if (index === this.currentTrackIndex) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    handleKeyPress(event) {
        switch(event.code) {
            case 'Space':
                event.preventDefault();
                this.togglePlay();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                this.previousTrack();
                break;
            case 'ArrowRight':
                event.preventDefault();
                this.nextTrack();
                break;
            case 'ArrowUp':
                event.preventDefault();
                this.volumeSlider.value = Math.min(100, parseInt(this.volumeSlider.value) + 10);
                this.changeVolume({ target: this.volumeSlider });
                break;
            case 'ArrowDown':
                event.preventDefault();
                this.volumeSlider.value = Math.max(0, parseInt(this.volumeSlider.value) - 10);
                this.changeVolume({ target: this.volumeSlider });
                break;
        }
    }
}

// Initialize the music player when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new MusicPlayer();
});
