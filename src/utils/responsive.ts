import { Dimensions, Platform, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions (iPhone 11 Pro)
const baseWidth = 375;
const baseHeight = 812;

// Responsive width
export const wp = (percentage: number): number => {
  const value = (percentage * SCREEN_WIDTH) / 100;
  return Math.round(value);
};

// Responsive height
export const hp = (percentage: number): number => {
  const value = (percentage * SCREEN_HEIGHT) / 100;
  return Math.round(value);
};

// Responsive font size
export const rf = (size: number): number => {
  const scale = SCREEN_WIDTH / baseWidth;
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Check if device is small (width < 360)
export const isSmallDevice = SCREEN_WIDTH < 360;

// Check if device is tablet
export const isTablet = SCREEN_WIDTH >= 768;

// Safe area padding
export const safeAreaTop = Platform.OS === 'ios' ? hp(5) : hp(2);
export const safeAreaBottom = Platform.OS === 'ios' ? hp(3) : hp(2);

// Common spacing
export const spacing = {
  xs: wp(1),
  sm: wp(2),
  md: wp(4),
  lg: wp(6),
  xl: wp(8),
  xxl: wp(10),
};

// Common sizes
export const sizes = {
  buttonHeight: hp(6.5),
  inputHeight: hp(6.5),
  iconSmall: wp(5),
  iconMedium: wp(8),
  iconLarge: wp(12),
  logoSmall: wp(15),
  logoMedium: wp(20),
  logoLarge: wp(25),
};

export const dimensions = {
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,
};
