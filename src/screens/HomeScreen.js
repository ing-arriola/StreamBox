import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ThumbCarousel from '../components/carousel/ThumbCarousel';
import PosterCarousel from '../components/carousel/PosterCarousel';
import LazyImage from '../components/common/LazyImage';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import VideoPlayerModal from '../components/video/VideoPlayerModal';
import useCarousels from '../hooks/useCarousels';
import useVideoPlayer from '../hooks/useVideoPlayer';
import { colors, typography, spacing, borderRadius } from '../utils/theme';
import { APP_NAME, CAROUSEL_TYPES } from '../utils/constants';

/**
 * Home screen component
 * Displays carousels and handles video player
 */
export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const {
    carousels,
    thumbCarousels,
    posterCarousels,
    isLoading,
    error,
    refreshCarousels,
    loadCarousels,
  } = useCarousels();

  const {
    isVisible: isPlayerVisible,
    currentVideo,
    openPlayer,
    closePlayer,
  } = useVideoPlayer();

  const handleItemPress = useCallback((item) => {
    openPlayer(item);
  }, [openPlayer]);

  const handleRefresh = useCallback(async () => {
    await refreshCarousels();
  }, [refreshCarousels]);

  // Get featured carousel (first carousel of any type)
  const featuredCarousel = useMemo(() => {
    if (carousels.length === 0) return null;
    return carousels[0];
  }, [carousels]);

  // Get first featured item
  const featuredItem = useMemo(() => {
    if (!featuredCarousel || !featuredCarousel.items || featuredCarousel.items.length === 0) {
      return null;
    }
    return featuredCarousel.items[0];
  }, [featuredCarousel]);

  // Loading state
  if (isLoading && carousels.length === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Header />
        <LoadingSpinner fullScreen message="Loading content..." />
      </View>
    );
  }

  // Error state
  if (error && carousels.length === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Header />
        <ErrorMessage
          fullScreen
          message={error}
          onRetry={loadCarousels}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top, paddingBottom: insets.bottom + spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
      >
        {/* Header */}
        <Header />

        {/* Featured Section */}
        {featuredItem && (
          <TouchableOpacity
            style={styles.featuredContainer}
            onPress={() => handleItemPress(featuredItem)}
            activeOpacity={0.9}
          >
            <LazyImage
              source={featuredItem.imageUrl}
              style={styles.featuredImage}
              borderRadiusSize="lg"
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)']}
              style={styles.featuredGradient}
            >
              <View style={styles.featuredBadge}>
                <Text style={styles.featuredBadgeText}>FEATURED</Text>
              </View>
              <Text style={styles.featuredTitle}>{featuredItem.title}</Text>
              <Text style={styles.featuredDescription} numberOfLines={2}>
                {featuredItem.description}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Thumb Carousels (Trending Now style) */}
        {thumbCarousels.map((carousel, index) => (
          <ThumbCarousel
            key={`thumb-${index}`}
            title={carousel.title || 'Trending Now'}
            items={carousel.items}
            onItemPress={handleItemPress}
            showViewAll={true}
            testID={`thumb-carousel-${index}`}
          />
        ))}

        {/* Poster Carousels (New Releases style) */}
        {posterCarousels.map((carousel, index) => (
          <PosterCarousel
            key={`poster-${index}`}
            title={carousel.title || 'New Releases'}
            items={carousel.items}
            onItemPress={handleItemPress}
            showViewAll={true}
            testID={`poster-carousel-${index}`}
          />
        ))}

        {/* Empty state */}
        {carousels.length === 0 && !isLoading && !error && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No content available</Text>
          </View>
        )}
      </ScrollView>

      {/* Video Player Modal */}
      <VideoPlayerModal
        visible={isPlayerVisible}
        video={currentVideo}
        onClose={closePlayer}
      />
    </View>
  );
}

/**
 * Header component with logo and profile
 */
function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <View style={styles.logoSmall}>
          <LinearGradient
            colors={[colors.primary, colors.primaryDark]}
            style={styles.logoGradient}
          >
            <View style={styles.playIconSmall}>
              <View style={styles.playTriangleSmall} />
            </View>
          </LinearGradient>
        </View>
        <Text style={styles.headerTitle}>{APP_NAME}</Text>
      </View>
      <TouchableOpacity style={styles.profileButton}>
        <View style={styles.profileIcon}>
          <View style={styles.profileHead} />
          <View style={styles.profileBody} />
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundDark,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoSmall: {
    marginRight: spacing.sm,
  },
  logoGradient: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIconSmall: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  playTriangleSmall: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 10,
    borderRightWidth: 0,
    borderTopWidth: 6,
    borderBottomWidth: 6,
    borderLeftColor: colors.textPrimary,
    borderRightColor: 'transparent',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: 2,
  },
  headerTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.backgroundCard,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  profileIcon: {
    alignItems: 'center',
  },
  profileHead: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
    marginBottom: 2,
  },
  profileBody: {
    width: 20,
    height: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    backgroundColor: colors.primary,
  },
  featuredContainer: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    height: 200,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.md,
    paddingTop: spacing.xl,
  },
  featuredBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
    marginBottom: spacing.sm,
  },
  featuredBadgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    letterSpacing: 1,
  },
  featuredTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  featuredDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    lineHeight: typography.fontSize.sm * typography.lineHeight.normal,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.huge,
  },
  emptyText: {
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary,
  },
});
