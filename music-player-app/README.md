# Music Player App

A modern, feature-rich web-based music player built with vanilla HTML, CSS, and JavaScript. This project demonstrates a fully functional audio player with an elegant user interface and comprehensive playback controls.

## Features

### Core Functionality
- **Play/Pause Controls** - Start and stop audio playback
- **Track Navigation** - Skip to next or previous tracks
- **Progress Bar** - Visual representation of playback progress with seek functionality
- **Volume Control** - Adjustable volume with mute/unmute toggle
- **Playlist Display** - Interactive list of all available tracks

### Advanced Features
- **Shuffle Mode** - Randomize playback order
- **Repeat Modes** - Three states (no repeat, repeat all, repeat one)
- **Keyboard Shortcuts** - Control playback without clicking
- **Auto-play** - Automatically play next track when current ends
- **Visual Feedback** - Animated vinyl record that rotates during playback

### User Interface
- **Modern Design** - Beautiful gradient theme with glass-morphism effects
- **Responsive Layout** - Works on desktop, tablet, and mobile devices
- **Smooth Animations** - Polished transitions and hover effects
- **Custom Controls** - Styled range sliders and SVG icons

## Technology Stack

- **HTML5** - Semantic markup and Audio API
- **CSS3** - Modern styling with gradients, animations, and flexbox
- **JavaScript (Vanilla)** - No frameworks or libraries required
- **SVG** - Scalable vector icons for all controls

## File Structure

```
music-player-app/
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # Player functionality and logic
├── notes.md        # Development notes and process
└── README.md       # This file
```

## How to Use

### Getting Started
1. Open `index.html` in a modern web browser
2. The player will load with a demo playlist (5 sample tracks)
3. Click the play button to start playback

### Controls

#### Mouse/Touch Controls
- **Play Button** - Toggle play/pause
- **Previous/Next Buttons** - Navigate between tracks
- **Shuffle Button** - Toggle random playback order
- **Repeat Button** - Cycle through repeat modes (click to toggle)
- **Progress Bar** - Click anywhere to seek to that position
- **Volume Slider** - Drag to adjust volume
- **Volume Button** - Click to mute/unmute
- **Playlist Items** - Click any track to play it

#### Keyboard Shortcuts
- **Spacebar** - Play/Pause
- **Left Arrow** - Previous track
- **Right Arrow** - Next track
- **Up Arrow** - Increase volume by 10%
- **Down Arrow** - Decrease volume by 10%

### Adding Your Own Music

To use your own audio files, edit the `playlist` array in `script.js`:

```javascript
const playlist = [
    {
        title: "Your Song Title",
        artist: "Artist Name",
        duration: "3:45",
        src: "path/to/your/audio.mp3"  // Local path or URL
    },
    // Add more tracks...
];
```

Supported audio formats: MP3, WAV, OGG (depends on browser support)

## Key Implementation Details

### HTML5 Audio API
The player uses the native HTML5 `<audio>` element for audio playback, providing:
- Wide browser compatibility
- Hardware-accelerated playback
- Native support for common audio formats
- Built-in buffering and streaming capabilities

### State Management
The application manages several states:
- Current track index
- Playing/paused state
- Shuffle enabled/disabled
- Repeat mode (none/all/one)
- Volume level

### Animations
CSS animations provide visual feedback:
- Rotating vinyl record during playback
- Smooth progress bar updates
- Hover effects on buttons
- Transition effects for state changes

### Responsive Design
The player adapts to different screen sizes:
- Desktop: Full-featured layout (450px max width)
- Mobile: Optimized controls and spacing
- Touch-friendly button sizes

## Browser Compatibility

The music player works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

**Note:** Internet Explorer is not supported due to modern CSS features.

## Performance Considerations

- Lightweight vanilla JavaScript (no framework overhead)
- Efficient DOM manipulation
- CSS transforms for smooth animations
- Minimal memory footprint
- Audio files loaded on demand

## Future Enhancements

Potential features for future versions:
- File upload functionality for local audio files
- Equalizer with audio visualization
- Multiple playlist management
- Lyrics display synchronized with playback
- Audio spectrum analyzer
- Search and filter capabilities
- LocalStorage for persistent settings
- Theme customization options
- Social sharing features
- Download playlist functionality

## Demo Audio

The application uses demo audio tracks from SoundHelix.com for testing purposes. These are royalty-free computer-generated music tracks suitable for demonstration.

To use your own audio:
1. Place audio files in a local directory
2. Update the `src` property in the playlist array
3. Ensure the paths are correct (relative or absolute)

## Development Notes

For detailed development notes and implementation decisions, see `notes.md`.

## License

This project is open source and available for educational and personal use.

## Credits

- SVG Icons: Custom inline SVG designs
- Demo Audio: SoundHelix (https://www.soundhelix.com)
- Design Inspiration: Modern music streaming services

---

**Enjoy your music!** 🎵
