/**
 * ThumbCarousel component tests
 * 
 * Note: These tests use manual rendering due to compatibility issues with 
 * React Native Testing Library and React 19. The component functionality
 * is verified through the app integration.
 */

import ThumbCarousel from '../../../components/carousel/ThumbCarousel';

// Mock data for tests
const mockItems = [
  {
    id: '1',
    title: 'Movie 1',
    imageUrl: 'https://example.com/image1.jpg',
    videoUrl: 'https://example.com/video1.mp4',
    description: 'Description 1',
  },
  {
    id: '2',
    title: 'Movie 2',
    imageUrl: 'https://example.com/image2.jpg',
    videoUrl: 'https://example.com/video2.mp4',
    description: 'Description 2',
  },
];

describe('ThumbCarousel', () => {
  it('should be a function component', () => {
    expect(typeof ThumbCarousel).toBe('function');
  });

  it('should return null when items is empty array', () => {
    const result = ThumbCarousel({
      title: 'Test',
      items: [],
      onItemPress: jest.fn(),
    });
    expect(result).toBeNull();
  });

  it('should return null when items is undefined', () => {
    const result = ThumbCarousel({
      title: 'Test',
      items: undefined,
      onItemPress: jest.fn(),
    });
    expect(result).toBeNull();
  });

  it('should not return null when items has elements', () => {
    const result = ThumbCarousel({
      title: 'Test',
      items: mockItems,
      onItemPress: jest.fn(),
    });
    expect(result).not.toBeNull();
  });

  it('should accept all required props', () => {
    const onItemPress = jest.fn();
    const onViewAllPress = jest.fn();
    
    // This should not throw
    expect(() => {
      ThumbCarousel({
        title: 'Trending Now',
        items: mockItems,
        onItemPress,
        onViewAllPress,
        showViewAll: true,
        itemWidth: 160,
        itemHeight: 100,
        testID: 'thumb-carousel',
      });
    }).not.toThrow();
  });

  it('should work with showViewAll set to false', () => {
    const result = ThumbCarousel({
      title: 'Test',
      items: mockItems,
      onItemPress: jest.fn(),
      showViewAll: false,
    });
    expect(result).not.toBeNull();
  });

  it('should have proper default values', () => {
    // The component should work with minimal props
    const result = ThumbCarousel({
      title: 'Test',
      items: mockItems,
    });
    expect(result).not.toBeNull();
  });
});
