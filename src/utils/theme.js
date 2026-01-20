// Color Palette - Dark Theme with Purple Accents
export const colors = {
  // Background colors
  background: '#0A0A0A',
  backgroundDark: '#000000',
  backgroundCard: 'rgba(30, 30, 30, 0.8)',
  backgroundInput: '#1E1E1E',
  
  // Primary colors
  primary: '#7B5AF5',
  primaryLight: '#9B7AFE',
  primaryDark: '#5B3AD5',
  
  // Gradient colors
  gradientStart: '#7B5AF5',
  gradientEnd: '#4A90D9',
  
  // Text colors
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0A0',
  textMuted: '#6B6B6B',
  
  // Status colors
  success: '#4CAF50',
  error: '#FF5252',
  warning: '#FFC107',
  
  // Border colors
  border: '#2A2A2A',
  borderLight: '#3A3A3A',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.7)',
};

// Typography
export const typography = {
  // Font families (using system fonts)
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  
  // Font sizes
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 24,
    xxxl: 32,
    hero: 40,
  },
  
  // Font weights
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  
  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8,
  },
};

// Spacing scale
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
};

// Border radius
export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  round: 100,
};

// Shadows
export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 8,
  },
};

// Gradient definitions
export const gradients = {
  primary: [colors.gradientStart, colors.gradientEnd],
  background: ['transparent', 'rgba(123, 90, 245, 0.3)'],
  card: ['rgba(30, 30, 30, 0.9)', 'rgba(30, 30, 30, 0.6)'],
};

// Component specific styles
export const components = {
  button: {
    height: 56,
    paddingHorizontal: spacing.xl,
  },
  input: {
    height: 56,
    paddingHorizontal: spacing.lg,
  },
  card: {
    borderRadius: borderRadius.lg,
  },
  icon: {
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48,
  },
};

// Animation durations
export const animation = {
  fast: 150,
  normal: 300,
  slow: 500,
};

// Export all as default theme object
const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  gradients,
  components,
  animation,
};

export default theme;
