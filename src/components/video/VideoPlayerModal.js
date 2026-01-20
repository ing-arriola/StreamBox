import React, { useRef, useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  useWindowDimensions,
  StatusBar,
  ActivityIndicator,
  BackHandler,
  Pressable,
} from 'react-native';
import { VideoView, useVideoPlayer as useExpoVideoPlayer } from 'expo-video';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ScreenOrientation from 'expo-screen-orientation';
import { colors, typography, spacing, borderRadius } from '../../utils/theme';

// Dimensions are derived from useWindowDimensions inside the component

/**
 * Full-screen video player modal component
 * Matches the design with controls and info overlay
 */
export default function VideoPlayerModal({
  visible,
  video,
  onClose,
  initialTime = 0,
}) {
  const videoRef = useRef(null);
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const player = useExpoVideoPlayer(video?.videoUrl || '', (playerInstance) => {
    playerInstance.loop = false;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(initialTime);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [error, setError] = useState(null);
  const isLandscape = windowWidth > windowHeight;

  const hasValidUrl = video?.videoUrl ? true : false;

  // Ensure player has the latest source when video changes
  useEffect(() => {
    if (!player || !hasValidUrl) return;
    try {
      player.replaceAsync(video.videoUrl);
    } catch (err) {
      setError('Failed to load video');
    }
  }, [player, video?.videoUrl, hasValidUrl]);

  // Reset state when modal opens
  useEffect(() => {
    if (visible) {
      setIsPlaying(false);
      setCurrentTime(initialTime);
      setIsLoading(true);
      setError(null);
      setShowControls(true);
    }
  }, [visible, initialTime]);

  // Handle Android back gesture/button when modal is visible
  useEffect(() => {
    if (!visible) return;
    const onBackPress = () => {
      onClose?.();
      return true;
    };
    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, [visible, onClose]);

  // Lock orientation to landscape while the player is visible
  useEffect(() => {
    let isMounted = true;
    const applyOrientation = async () => {
      if (!isMounted) return;
      if (visible) {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
      } else {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
      }
    };
    applyOrientation();
    return () => {
      isMounted = false;
    };
  }, [visible]);

  // Pause when modal closes
  useEffect(() => {
    if (!player) return;
    if (!visible) {
      try {
        player.pause();
      } catch {
        // ignore pause errors on close
      }
    }
  }, [player, visible]);

  // Auto-play when modal opens
  useEffect(() => {
    if (!player || !visible || !hasValidUrl) return;
    try {
      player.play();
      setIsPlaying(true);
    } catch (err) {
      setError('Failed to start playback');
    }
  }, [player, visible, hasValidUrl]);

  // Mark loading complete once player is available
  useEffect(() => {
    if (!visible || !hasValidUrl) return;
    if (!player) return;
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [player, visible, hasValidUrl]);

  // Poll player time/duration when playing (expo-video API is minimal)
  useEffect(() => {
    if (!player || !visible) return;
    let intervalId;
    if (isPlaying) {
      intervalId = setInterval(() => {
        if (typeof player.currentTime === 'number') {
          setCurrentTime(player.currentTime);
        }
        if (typeof player.duration === 'number') {
          setDuration(player.duration);
        }
      }, 500);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [player, isPlaying, visible]);

  // Re-render on orientation change via useWindowDimensions

  // Keep controls visible until user toggles them

  const togglePlayPause = useCallback(async () => {
    if (!player) return;
    try {
      if (isPlaying) {
        player.pause();
      } else {
        player.play();
      }
      setIsPlaying(!isPlaying);
    } catch (err) {
      setError('Failed to control playback');
    }
  }, [isPlaying]);

  const handleSkipBackward = useCallback(async () => {
    if (!player) return;
    const newTime = Math.max(0, currentTime - 10);
    try {
      player.currentTime = newTime;
      setCurrentTime(newTime);
    } catch (err) {
      setError('Failed to seek');
    }
  }, [currentTime]);

  const handleSkipForward = useCallback(async () => {
    if (!player) return;
    const newTime = Math.min(duration, currentTime + 10);
    try {
      player.currentTime = newTime;
      setCurrentTime(newTime);
    } catch (err) {
      setError('Failed to seek');
    }
  }, [currentTime, duration]);

  const handleSeek = useCallback(async (progress) => {
    if (!player || duration === 0) return;
    const newTime = progress * duration;
    try {
      player.currentTime = newTime;
      setCurrentTime(newTime);
    } catch (err) {
      setError('Failed to seek');
    }
  }, [duration]);

  const toggleOrientation = useCallback(async () => {
    try {
      if (isLandscape) {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
      } else {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
      }
    } catch (err) {
      setError('Failed to change orientation');
    }
  }, [isLandscape]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? currentTime / duration : 0;

  const toggleControls = () => {
    setShowControls((prev) => !prev);
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      statusBarTranslucent
      supportedOrientations={['portrait', 'landscape']}
      onRequestClose={onClose}
    >
      <StatusBar hidden />
      <View style={styles.container}>
        {/* Video or Error Display */}
        {hasValidUrl ? (
          <View style={styles.videoContainer}>
            <VideoView
              ref={videoRef}
              player={player}
              style={[
                styles.video,
                {
                  width: isLandscape ? windowHeight : windowWidth,
                  height: isLandscape ? windowWidth : windowHeight,
                },
              ]}
              nativeControls={false}
              allowsFullscreen={false}
            />
          </View>
        ) : (
          <View style={styles.noVideoContainer}>
            <Text style={styles.noVideoText}>Video no disponible</Text>
          </View>
        )}

        {/* Loading Indicator */}
        {isLoading && hasValidUrl && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        )}

        {/* Tap layer to toggle controls */}
        {hasValidUrl && (
          <Pressable style={styles.tapLayer} onPress={toggleControls} />
        )}

        {/* Close Button (top right) */}
        <TouchableOpacity
          onPress={onClose}
          style={[styles.closeButtonFixed, { top: insets.top + spacing.md }]}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>

        {/* Minimal Controls Overlay */}
        {showControls && hasValidUrl && !isLoading && (
          <View style={[styles.minimalControls, { paddingBottom: insets.bottom + spacing.lg }]} pointerEvents="box-none">
            <View style={styles.controlRow}>
              <TouchableOpacity onPress={handleSkipBackward} style={styles.controlButton}>
                <Text style={styles.controlIcon}>⏪ 10s</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={togglePlayPause} style={styles.playPauseButton}>
                <Text style={styles.playPauseIcon}>{isPlaying ? '❚❚' : '▶'}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSkipForward} style={styles.controlButton}>
                <Text style={styles.controlIcon}>10s ⏩</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                <View style={[styles.progressDot, { left: `${progress * 100}%` }]} />
              </View>
              <View style={styles.timeContainer}>
                <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
                <Text style={styles.timeText}>{formatTime(duration)}</Text>
              </View>
            </View>

            <View style={styles.orientationRow}>
              <TouchableOpacity onPress={toggleOrientation} style={styles.orientationButton}>
                <Text style={styles.orientationText}>
                  {isLandscape ? 'Portrait' : 'Landscape'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundDark,
  },
  videoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tapLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 5,
  },
  video: {
    // width/height set dynamically
  },
  noVideoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noVideoText: {
    fontSize: typography.fontSize.xl,
    color: colors.textSecondary,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonFixed: {
    position: 'absolute',
    right: spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 15,
  },
  closeIcon: {
    fontSize: 28,
    color: colors.textPrimary,
    marginTop: -4,
  },
  moreButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreIcon: {
    fontSize: 16,
    color: colors.textPrimary,
    letterSpacing: 2,
  },
  centerControls: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ translateY: -30 }],
  },
  skipButton: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.xl,
  },
  skipIcon: {
    fontSize: 28,
    color: colors.textPrimary,
  },
  playPauseButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playPauseIcon: {
    fontSize: 32,
    color: colors.textPrimary,
  },
  minimalControls: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    backgroundColor: 'rgba(0,0,0,0.4)',
    zIndex: 10,
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  controlButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  controlIcon: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.medium,
  },
  orientationRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  orientationButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: borderRadius.md,
  },
  orientationText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.textPrimary,
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.huge,
  },
  videoInfo: {
    marginBottom: spacing.lg,
  },
  videoTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  videoEpisode: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  progressContainer: {
    marginBottom: spacing.lg,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    position: 'relative',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  progressDot: {
    position: 'absolute',
    top: -4,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
    marginLeft: -6,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  timeText: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  bottomActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    alignItems: 'center',
    marginRight: spacing.xl,
  },
  actionIcon: {
    fontSize: 20,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  actionText: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
  },
  spacer: {
    flex: 1,
  },
  nextEpButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  nextEpText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.textPrimary,
  },
});
