import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import CinematicPlayer from './CinematicPlayer.jsx';

// Mock hls.js and dashjs
jest.mock('hls.js', () => ({
  default: jest.fn().mockImplementation(() => ({
    loadSource: jest.fn(),
    attachMedia: jest.fn(),
    on: jest.fn(),
    destroy: jest.fn()
  }))
}));

jest.mock('dashjs', () => ({
  default: {
    MediaPlayer: {
      create: jest.fn().mockReturnValue({
        initialize: jest.fn(),
        on: jest.fn(),
        getTracksFor: jest.fn().mockReturnValue([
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
  play: jest.fn().mockResolvedValue(undefined),
  pause: jest.fn(),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  load: jest.fn()
};

Object.defineProperty(global, 'HTMLVideoElement', {
  value: jest.fn().mockImplementation(() => mockVideo),
  writable: true
});

describe('CinematicPlayer', () => {
  const mockOnClose = jest.fn();
  const mockOnProgress = jest.fn();
  const mockOnFallback = jest.fn();
  const mockOnNextEpisode = jest.fn();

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
    format: 'hls'
  };

  beforeEach(() => {
    jest.clearAllMocks();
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
});