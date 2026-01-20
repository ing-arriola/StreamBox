import React, { memo, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import CarouselItem from './CarouselItem';
import { colors, typography, spacing } from '../../utils/theme';

function PosterCarousel({
  title,
  items = [],
  onItemPress,
  onViewAllPress,
  showViewAll = true,
  itemWidth = 140,
  itemHeight = 200,
  style,
  testID,
}) {
  const renderItem = useCallback(
    ({ item, index }) => (
      <CarouselItem
        item={item}
        onPress={onItemPress}
        width={itemWidth}
        height={itemHeight}
        type="poster"
        testID={`poster-item-${index}`}
      />
    ),
    [onItemPress, itemWidth, itemHeight]
  );

  const keyExtractor = useCallback(
    (item, index) => item.id || `poster-${index}`,
    []
  );

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <View style={[styles.container, style]} testID={testID}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {showViewAll && onViewAllPress && (
          <TouchableOpacity onPress={onViewAllPress} activeOpacity={0.7}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        )}
      </View>
      
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        testID={`${testID}-list`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  viewAll: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
  },
});

export default memo(PosterCarousel);
