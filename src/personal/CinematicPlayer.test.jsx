import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import CinematicPlayer from './CinematicPlayer.jsx';

// Mock hls.js and dashjs
vi.mock('hls.js', () => ({
  default: vi.fn().mockImplementation(() => ({
    loadSource: vi.fn(),
    attachMedia: vi.fn(),
    on: vi.fn(),
    destroy: vi.fn(),
    levels: [],
    currentLevel: -1
  }))
}));

vi.mock('dashjs', () => ({
  default: {
    MediaPlayer: {
      create: vi.fn().mockReturnValue({
        initialize: vi.fn(),
        on: vi.fn(),
        getTracksFor: vi.fn().mockReturnValue([
          { lang: 'English', index: 0 },
          { lang: 'Spanish', index: 1 }
        ])
      })
    }
  }
}));

// Mock video element
const mockVideo = {
  playsInline: true,
  crossOrigin: 'use-credentials',
  currentTime: 0,
  duration: 300,
  paused: true,
  volume: 1,
  muted: false,
  play: vi.fn().mockResolvedValue(undefined),
  pause: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  load: vi.fn(),
  buffered: {
    length: 0,
    end: vi.fn().mockReturnValue(0)
  }
};

Object.defineProperty(global, 'HTMLVideoElement', {
  value: vi.fn().mockImplementation(() => mockVideo),
  writable: true
});

// Mock the Lucide React icons
vi.mock('lucide-react', () => ({
  X: vi.fn().mockReturnValue(<div>X Icon</div>),
  Play: vi.fn().mockReturnValue(<div>Play Icon</div>),
  Pause: vi.fn().mockReturnValue(<div>Pause Icon</div>),
  RotateCcw: vi.fn().mockReturnValue(<div>Rewind Icon</div>),
  RotateCw: vi.fn().mockReturnValue(<div>Forward Icon</div>),
  Volume2: vi.fn().mockReturnValue(<div>Volume Icon</div>),
  VolumeX: vi.fn().mockReturnValue(<div>Mute Icon</div>),
  Maximize: vi.fn().mockReturnValue(<div>Maximize Icon</div>),
  Minimize: vi.fn().mockReturnValue(<div>Minimize Icon</div>),
  Settings: vi.fn().mockReturnValue(<div>Settings Icon</div>),
  SkipForward: vi.fn().mockReturnValue(<div>Skip Icon</div>),
  Loader2: vi.fn().mockReturnValue(<div>Loading Icon</div>),
  Check: vi.fn().mockReturnValue(<div>Check Icon</div>),
  Download: vi.fn().mockReturnValue(<div>Download Icon</div>),
  AudioLines: vi.fn().mockReturnValue(<div>Audio Icon</div>),
  Monitor: vi.fn().mockReturnValue(<div>Monitor Icon</div>),
  ChevronDown: vi.fn().mockReturnValue(<div>Chevron Down Icon</div>),
  ChevronUp: vi.fn().mockReturnValue(<div>Chevron Up Icon</div>),
  Star: vi.fn().mockReturnValue(<div>Star Icon</div>),
  Wifi: vi.fn().mockReturnValue(<div>Wifi Icon</div>),
  Zap: vi.fn().mockReturnValue(<div>Zap Icon</div>),
  Clock: vi.fn().mockReturnValue(<div>Clock Icon</div>),
  VolumeIcon: vi.fn().mockReturnValue(<div>Volume Icon</div>)
}));

describe('CinematicPlayer', () => {
  const mockOnClose = vi.fn();
  const mockOnProgress = vi.fn();
  const mockOnFallback = vi.fn();
  const mockOnNextEpisode = vi.fn();

  const defaultProps = {
    source: 'https://example.com/test.m3u8',
    title: 'Test Movie',
    subtitle: 'Action · 2024',
    onClose: mockOnClose,
    onProgress: mockOnProgress,
    onFallback: mockOnFallback,
    onNextEpisode: mockOnNextEpisode,
    hasNextEpisode: true,
    subtitles: [
      { label: 'English', url: 'https://example.com/subs/en.vtt' },
      { label: 'Spanish', url: 'https://example.com/subs/es.vtt' }
    ],
    format: 'hls',
    sources: [
      {
        id: 'source1',
        label: 'Source 1',
        quality: '1080p',
        format: 'mp4',
        codec: 'H.264',
        size: '1000'
      },
      {
        id: 'source2',
        label: 'Source 2',
        quality: '720p',
        format: 'hls',
        codec: 'H.265',
        size: '800'
      }
    ],
    selectedSourceId: 'source1',
    onSourceChange: vi.fn(),
    quality: 'auto',
    onQualityChange: vi.fn(),
    audioTracks: [
      { index: 0, label: 'English' },
      { index: 1, label: 'Spanish' }
    ],
    currentAudioTrack: 0,
    onAudioTrackChange: vi.fn(),
    availableQualities: ['auto', '720p', '1080p', '4K'],
    currentQuality: 'auto'
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders player with basic props', () => {
    render(<CinematicPlayer {...defaultProps} />);

    expect(screen.getByText('Test Movie')).toBeInTheDocument();
    expect(screen.getByText('Action · 2024')).toBeInTheDocument();
  });

  test('handles play/pause functionality', async () => {
    render(<CinematicPlayer {...defaultProps} />);

    const playButton = screen.getByLabelText('Play');
    fireEvent.click(playButton);

    // Should have been called with mock video element
    expect(mockVideo.play).toHaveBeenCalled();
  });

  test('handles volume control', async () => {
    render(<CinematicPlayer {...defaultProps} />);

    const volumeSlider = screen.getByLabelText('Volume slider');
    fireEvent.change(volumeSlider, { target: { value: 0.5 } });

    expect(mockVideo.volume).toBe(0.5);
  });

  test('handles close functionality', async () => {
    render(<CinematicPlayer {...defaultProps} />);

    const closeButton = screen.getByLabelText('Close player');
    fireEvent.click(closeButton);

    expect(mockOnClose).toHaveBeenCalled();
  });

  test('displays subtitles', async () => {
    render(<CinematicPlayer {...defaultProps} />);

    const subtitleButton = screen.getByLabelText('Playback Settings');
    fireEvent.click(subtitleButton);

    const englishSubtitles = screen.getByText('English');
    expect(englishSubtitles).toBeInTheDocument();
  });

  test('handles next episode', async () => {
    render(<CinematicPlayer {...defaultProps} />);

    const nextButton = screen.getByText('Next');
    fireEvent.click(nextButton);

    expect(mockOnNextEpisode).toHaveBeenCalled();
  });

  test('renders source selection UI', () => {
    render(<CinematicPlayer {...defaultProps} />);

    // Check that source information is displayed
    expect(screen.getByText('Source 1')).toBeInTheDocument();
    expect(screen.getByText('Source 2')).toBeInTheDocument();

    // Check source quality indicators
    expect(screen.getByText('1080p')).toBeInTheDocument();
    expect(screen.getByText('720p')).toBeInTheDocument();
  });

  test('handles source change', async () => {
    render(<CinematicPlayer {...defaultProps} />);

    // Click on source 2 to change source
    const source2 = screen.getByText('Source 2');
    fireEvent.click(source2);

    // Should call onSourceChange with the new source ID
    await waitFor(() => {
      expect(defaultProps.onSourceChange).toHaveBeenCalledWith('source2');
    });
  });

  test('handles quality selection', async () => {
    render(<CinematicPlayer {...defaultProps} />);

    // Check that available qualities are displayed
    expect(screen.getByText('auto')).toBeInTheDocument();
    expect(screen.getByText('720p')).toBeInTheDocument();
    expect(screen.getByText('1080p')).toBeInTheDocument();
  });

  test('handles audio track selection', async () => {
    render(<CinematicPlayer {...defaultProps} />);

    // Check that audio tracks are displayed
    expect(screen.getByText('English')).toBeInTheDocument();
    expect(screen.getByText('Spanish')).toBeInTheDocument();
  });

  test('handles error states', async () => {
    render(<CinematicPlayer {...defaultProps} />);

    // Simulate video error
    const video = screen.getByRole('video');
    fireEvent.error(video);

    // Should show error message
    expect(screen.getByText(/Playback failed/)).toBeInTheDocument();
  });

  test('handles fallback mechanism', async () => {
    const fallbackProps = {
      ...defaultProps,
      onFallback: jest.fn().mockResolvedValue(true)
    };

    render(<CinematicPlayer {...fallbackProps} />);

    // Simulate error to trigger fallback
    const video = screen.getByRole('video');
    fireEvent.error(video);

    // Should call fallback handler
    await waitFor(() => {
      expect(fallbackProps.onFallback).toHaveBeenCalled();
    });
  });

  test('handles keyboard shortcuts', async () => {
    render(<CinematicPlayer {...defaultProps} />);

    // Test spacebar (play/pause)
    fireEvent.keyDown(document, { key: ' ' });

    // Should have called play/pause
    expect(mockVideo.play).toHaveBeenCalled();
  });

  test('handles fullscreen functionality', async () => {
    render(<CinematicPlayer {...defaultProps} />);

    // Test fullscreen toggle
    const fullscreenButton = screen.getByLabelText('Toggle Fullscreen');
    fireEvent.click(fullscreenButton);

    // Should have called fullscreen methods
    expect(screen.getByLabelText('Exit Fullscreen')).toBeInTheDocument();
  });
});