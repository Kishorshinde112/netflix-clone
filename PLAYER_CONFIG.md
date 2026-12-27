# Cinematic Player Configuration

This document describes the configuration options and features available in the enhanced cinematic player.

## Player Props

The cinematic player accepts the following props:

- `source` (string, required): The URL of the video stream
- `title` (string, required): The title of the video
- `subtitle` (string, optional): Additional subtitle information
- `onClose` (function, required): Callback when player is closed
- `onProgress` (function, optional): Callback for progress updates
- `resume` (number, optional): Resume position in seconds
- `subtitles` (array, optional): Array of subtitle objects
- `format` (string, optional): Stream format (hls, dash, mp4)
- `onFallback` (function, optional): Callback for fallback handling
- `onNextEpisode` (function, optional): Callback for next episode
- `hasNextEpisode` (boolean, optional): Whether there's a next episode
- `showSettings` (boolean, optional): Whether to show settings panel

## Features

### Streaming Support
- **HLS (.m3u8)**: Adaptive bitrate streaming with quality selection
- **DASH (.mpd)**: Dynamic adaptive streaming with advanced features
- **MP4**: Direct file playback

### Controls
- Play/Pause toggle
- Skip forward/backward (10 seconds)
- Volume control with mute
- Progress scrubber
- Playback speed control (0.5x to 2x)
- Fullscreen toggle
- Subtitle selection
- Audio track selection
- Quality selection

### Advanced Features
- Automatic fallback to alternative sources
- Buffering indicators
- Error handling and reporting
- Double-tap seeking on mobile
- Keyboard shortcuts
- Responsive design for different screen sizes
- Settings panel with multiple tabs

## Usage Example

```jsx
<CinematicPlayer
  source="https://example.com/video.m3u8"
  title="Sample Movie"
  subtitle="Action · 2024 · 120 min"
  onClose={() => console.log('Player closed')}
  onProgress={(position, duration) => console.log(`Progress: ${position}/${duration}`)}
  subtitles={[
    { label: "English", url: "https://example.com/subtitles/en.vtt" },
    { label: "Spanish", url: "https://example.com/subtitles/es.vtt" }
  ]}
  format="hls"
/>
```

## Keyboard Shortcuts

- `Space` or `K`: Play/Pause
- `←` or `J`: Skip backward 10 seconds
- `→` or `L`: Skip forward 10 seconds
- `↑`: Increase volume
- `↓`: Decrease volume
- `M`: Mute/Unmute
- `F`: Toggle fullscreen
- `S`: Toggle settings panel
- `ESC`: Close player or settings panel

## Error Handling

The player includes robust error handling:
- Network errors with fallback options
- Stream resolution failures
- Video decoding errors
- Source unavailability notifications
- Automatic fallback to alternative sources