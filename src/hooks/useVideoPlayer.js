import { useState, useCallback } from 'react';

/**
 * Custom hook for video player state management
 * Uses local state for modal visibility and video info
 */
export function useVideoPlayer() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  /**
   * Open the video player with a specific video item
   * @param {Object} item - Video item with title, videoUrl, description, etc.
   */
  const openPlayer = useCallback((item) => {
    setCurrentVideo(item);
    setIsVisible(true);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  /**
   * Close the video player
   */
  const closePlayer = useCallback(() => {
    setIsVisible(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    // Delay clearing video to allow close animation
    setTimeout(() => {
      setCurrentVideo(null);
    }, 300);
  }, []);

  /**
   * Toggle play/pause state
   */
  const togglePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  /**
   * Play the video
   */
  const play = useCallback(() => {
    setIsPlaying(true);
  }, []);

  /**
   * Pause the video
   */
  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  /**
   * Update current playback time
   * @param {number} time - Current time in seconds
   */
  const updateCurrentTime = useCallback((time) => {
    setCurrentTime(time);
  }, []);

  /**
   * Update video duration
   * @param {number} dur - Duration in seconds
   */
  const updateDuration = useCallback((dur) => {
    setDuration(dur);
  }, []);

  /**
   * Seek to a specific time
   * @param {number} time - Time to seek to in seconds
   */
  const seekTo = useCallback((time) => {
    setCurrentTime(time);
    // The actual seek will be handled by the video component
    return time;
  }, []);

  /**
   * Skip forward by seconds
   * @param {number} seconds - Seconds to skip (default 10)
   */
  const skipForward = useCallback((seconds = 10) => {
    const newTime = Math.min(currentTime + seconds, duration);
    setCurrentTime(newTime);
    return newTime;
  }, [currentTime, duration]);

  /**
   * Skip backward by seconds
   * @param {number} seconds - Seconds to skip back (default 10)
   */
  const skipBackward = useCallback((seconds = 10) => {
    const newTime = Math.max(currentTime - seconds, 0);
    setCurrentTime(newTime);
    return newTime;
  }, [currentTime]);

  /**
   * Check if current video has a valid video URL
   */
  const hasValidVideoUrl = currentVideo?.videoUrl ? true : false;

  return {
    // State
    isVisible,
    currentVideo,
    isPlaying,
    currentTime,
    duration,
    hasValidVideoUrl,

    // Computed
    progress: duration > 0 ? currentTime / duration : 0,
    remainingTime: duration - currentTime,

    // Actions
    openPlayer,
    closePlayer,
    togglePlayPause,
    play,
    pause,
    updateCurrentTime,
    updateDuration,
    seekTo,
    skipForward,
    skipBackward,
  };
}

export default useVideoPlayer;
