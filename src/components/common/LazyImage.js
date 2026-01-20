import React, { memo, useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { colors, borderRadius } from '../../utils/theme';

function LazyImage({
  source,
  style,
  contentFit = 'cover',
  placeholder,
  transition = 300,
  onLoad,
  onError,
  showLoadingIndicator = true,
  borderRadiusSize = 'md',
  ...props
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = (event) => {
    setIsLoading(false);
    onLoad?.(event);
  };

  const handleError = (event) => {
    setIsLoading(false);
    setHasError(true);
    onError?.(event);
  };

  // Build the source object
  const imageSource = typeof source === 'string' ? { uri: source } : source;
  const hasSource = Boolean(imageSource);

  // Get border radius
  const radius = borderRadius[borderRadiusSize] || borderRadius.md;

  return (
    <View style={[styles.container, { borderRadius: radius }, style]}>
      {hasSource ? (
        <Image
          source={imageSource}
          style={[styles.image, { borderRadius: radius }]}
          contentFit={contentFit}
          placeholder={placeholder}
          transition={transition}
          onLoad={handleLoad}
          onError={handleError}
          cachePolicy="memory-disk"
          {...props}
        />
      ) : null}
      
      {hasSource && isLoading && showLoadingIndicator && (
        <View style={[styles.loadingOverlay, { borderRadius: radius }]}>
          <ActivityIndicator size="small" color={colors.primary} />
        </View>
      )}
      
      {(!hasSource || hasError) && (
        <View style={[styles.errorOverlay, { borderRadius: radius }]}>
          <View style={styles.errorIcon}>
            <View style={styles.errorIconLine} />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: colors.backgroundCard,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.backgroundCard,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.backgroundCard,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorIconLine: {
    width: 20,
    height: 2,
    backgroundColor: colors.textMuted,
    transform: [{ rotate: '45deg' }],
  },
});

export default memo(LazyImage);
