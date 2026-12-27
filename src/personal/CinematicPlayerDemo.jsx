import { useState, useEffect } from 'react';
import CinematicPlayer from './CinematicPlayer.jsx';
import { Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, Settings, Maximize, Minimize, SkipForward, X } from 'lucide-react';

// Demo component showing various cinematic player scenarios
export default function CinematicPlayerDemo() {
  const [showPlayer, setShowPlayer] = useState(false);
  const [playerState, setPlayerState] = useState(null);
  const [demoType, setDemoType] = useState('hls');

  // Simulated player data
  const demoData = {
    hls: {
      title: "Sample Movie",
      subtitle: "Action · 2024 · 120 min",
      source: "https://example.com/sample.m3u8",
      format: "hls",
      subtitles: [
        { label: "English", url: "https://example.com/subtitles/en.vtt" },
        { label: "Spanish", url: "https://example.com/subtitles/es.vtt" }
      ]
    },
    dash: {
      title: "Sample Series",
      subtitle: "Drama · 2023 · 45 min",
      source: "https://example.com/sample.mpd",
      format: "dash",
      subtitles: [
        { label: "English", url: "https://example.com/subtitles/en.vtt" },
        { label: "French", url: "https://example.com/subtitles/fr.vtt" }
      ]
    },
    mp4: {
      title: "Sample Documentary",
      subtitle: "Documentary · 2022 · 90 min",
      source: "https://example.com/sample.mp4",
      format: "mp4",
      subtitles: [
        { label: "English", url: "https://example.com/subtitles/en.vtt" }
      ]
    }
  };

  const handlePlay = (type) => {
    setDemoType(type);
    setShowPlayer(true);
    setPlayerState(demoData[type]);
  };

  const handleClose = () => {
    setShowPlayer(false);
    setPlayerState(null);
  };

  const handleProgress = (position, duration) => {
    console.log(`Progress: ${position}/${duration}`);
  };

  const handleFallback = async (currentTime) => {
    console.log('Fallback triggered at:', currentTime);
    // Simulate fallback logic
    return true;
  };

  const handleNextEpisode = () => {
    console.log('Playing next episode');
  };

  if (showPlayer && playerState) {
    return (
      <div style={{ position: 'relative', height: '100vh' }}>
        <CinematicPlayer
          source={playerState.source}
          title={playerState.title}
          subtitle={playerState.subtitle}
          onClose={handleClose}
          onProgress={handleProgress}
          onFallback={handleFallback}
          onNextEpisode={handleNextEpisode}
          hasNextEpisode={true}
          subtitles={playerState.subtitles}
          format={playerState.format}
          showSettings={true}
        />
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Cinematic Player Demo</h1>
      <p>This demo shows different usage patterns of the enhanced cinematic player with various streaming formats.</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div
          style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '20px',
            cursor: 'pointer',
            backgroundColor: '#f8f8f8',
            transition: 'all 0.2s'
          }}
          onClick={() => handlePlay('hls')}
        >
          <h3>HLS Stream</h3>
          <p>Play an HLS manifest (.m3u8) stream with adaptive quality switching</p>
          <div style={{
            height: '100px',
            backgroundColor: '#000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px',
            marginTop: '10px'
          }}>
            <Play size={32} color="#fff" />
          </div>
        </div>

        <div
          style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '20px',
            cursor: 'pointer',
            backgroundColor: '#f8f8f8',
            transition: 'all 0.2s'
          }}
          onClick={() => handlePlay('dash')}
        >
          <h3>DASH Stream</h3>
          <p>Play a DASH manifest (.mpd) stream with advanced features</p>
          <div style={{
            height: '100px',
            backgroundColor: '#000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px',
            marginTop: '10px'
          }}>
            <Play size={32} color="#fff" />
          </div>
        </div>

        <div
          style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '20px',
            cursor: 'pointer',
            backgroundColor: '#f8f8f8',
            transition: 'all 0.2s'
          }}
          onClick={() => handlePlay('mp4')}
        >
          <h3>MP4 File</h3>
          <p>Play a direct MP4 file with standard controls</p>
          <div style={{
            height: '100px',
            backgroundColor: '#000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px',
            marginTop: '10px'
          }}>
            <Play size={32} color="#fff" />
          </div>
        </div>
      </div>

      <div style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '20px',
        backgroundColor: '#f0f8ff'
      }}>
        <h2>Player Features</h2>
        <ul>
          <li><strong>Multiple Formats:</strong> HLS, DASH, and MP4 streaming</li>
          <li><strong>Enhanced Controls:</strong> Full player controls with settings panel</li>
          <li><strong>Quality Selection:</strong> Auto-quality and manual quality selection</li>
          <li><strong>Audio Tracks:</strong> Multiple language audio options</li>
          <li><strong>Subtitles:</strong> Multiple subtitle language support</li>
          <li><strong>Playback Speed:</strong> Adjustable playback rates</li>
          <li><strong>Fullscreen:</strong> Fullscreen mode support</li>
          <li><strong>Fallback:</strong> Automatic fallback to alternative sources</li>
          <li><strong>Keyboard Shortcuts:</strong> Play/pause, skip, volume controls</li>
        </ul>
      </div>
    </div>
  );
}