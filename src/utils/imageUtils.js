import { CAROUSEL_TYPES } from './constants';

/**
 * Gradient color palettes matching app theme
 * Each array contains [startColor, endColor] in hex format (without #)
 */
const GRADIENT_PALETTES = [
  ['7B5AF5', '4A90D9'], // Primary purple to blue
  ['9B7AFE', '5B3AD5'], // Light purple to dark purple
  ['7B5AF5', '9B7AFE'], // Purple to light purple
  ['4A90D9', '7B5AF5'], // Blue to purple
  ['5B3AD5', '4A90D9'], // Dark purple to blue
  ['9B7AFE', '4A90D9'], // Light purple to blue
];

/**
 * Generate a simple hash from a string
 * Used to consistently select gradient for same title
 */
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

/**
 * Check if URL is a placeholder URL that needs replacement
 */
export function isPlaceholderUrl(url) {
  if (!url || typeof url !== 'string') return false;
  return url.includes('placeimg.com') || url.includes('placeholder');
}

/**
 * Generate a beautiful placeholder image URL using placeimg.dev
 * @param {string} title - Movie/item title for text and gradient selection
 * @param {string} carouselType - 'thumb' or 'poster'
 * @param {number} index - Optional index for variety
 * @returns {string} placeimg.dev URL with gradient
 */
export function generatePlaceholderUrl(title, carouselType, index = 0) {
  // Determine dimensions based on carousel type
  const dimensions = carouselType === CAROUSEL_TYPES.POSTER 
    ? '320x480'  // Portrait for posters
    : '640x480'; // Landscape for thumbs

  // Select gradient based on title hash for consistency
  const titleHash = hashString(title || 'default');
  const gradientIndex = (titleHash + index) % GRADIENT_PALETTES.length;
  const [startColor, endColor] = GRADIENT_PALETTES[gradientIndex];

  // Clean title for URL (remove special chars, limit length)
  const cleanTitle = (title || 'Movie')
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .substring(0, 20)
    .trim()
    .replace(/\s+/g, '+');

  // Build placeimg.dev URL with gradient and text
  // Format: /widthxheight?gradient=color1,color2&text=Title&textColor=fff
  const baseUrl = 'https://placeimg.dev';
  const gradientParam = `gradient=${startColor},${endColor}`;
  const textParam = `text=${cleanTitle}`;
  const textColorParam = 'textColor=fff'; // White text for visibility
  
  return `${baseUrl}/${dimensions}?${gradientParam}&${textParam}&${textColorParam}`;
}

/**
 * Transform placeholder URLs in carousel data to beautiful placeimg.dev URLs
 * @param {Array} carousels - Array of carousel objects from API
 * @returns {Array} Transformed carousels with updated imageUrl
 */
export function transformPlaceholderUrls(carousels) {
  if (!Array.isArray(carousels)) return carousels;

  return carousels.map((carousel, carouselIndex) => {
    if (!carousel.items || !Array.isArray(carousel.items)) {
      return carousel;
    }

    const transformedItems = carousel.items.map((item, itemIndex) => {
      // Only transform if it's a placeholder URL
      if (isPlaceholderUrl(item.imageUrl)) {
        return {
          ...item,
          imageUrl: generatePlaceholderUrl(
            item.title,
            carousel.type,
            carouselIndex + itemIndex
          ),
        };
      }
      return item;
    });

    return {
      ...carousel,
      items: transformedItems,
    };
  });
}
