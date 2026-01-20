import React, { memo } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import LazyImage from '../common/LazyImage';
import { colors, typography, spacing, borderRadius } from '../../utils/theme';

function CarouselItem({
  item,
  onPress,
  width,
  height,
  style,
  imageStyle,
  showTitle = true,
  type = 'thumb', // 'thumb' or 'poster'
}) {
  const handlePress = () => {
    onPress?.(item);
  };

  // Default dimensions based on type
  const defaultWidth = type === 'poster' ? 140 : 160;
  const defaultHeight = type === 'poster' ? 200 : 100;
  
  const itemWidth = width || defaultWidth;
  const itemHeight = height || defaultHeight;

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      style={[styles.container, { width: itemWidth }, style]}
    >
      <LazyImage
        source={item.imageUrl}
        style={[
          styles.image,
          { width: itemWidth, height: itemHeight },
          imageStyle,
        ]}
        borderRadiusSize="lg"
        contentFit="cover"
      />
      
      {showTitle && item.title && (
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: spacing.md,
  },
  image: {
    backgroundColor: colors.backgroundCard,
  },
  title: {
    marginTop: spacing.sm,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.textPrimary,
  },
});

export default memo(CarouselItem);
