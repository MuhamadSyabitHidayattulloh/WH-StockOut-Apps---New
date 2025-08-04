import { StyleSheet } from 'react-native';

export const GlassmorphismStyles = StyleSheet.create({
  // Base glass effects
  glassLow: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  glassMedium: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  glassHigh: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 12,
  },

  // Dark theme variants
  glassLowDark: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  glassMediumDark: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  glassHighDark: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 12,
  },

  // Border radius variants
  roundedSmall: {
    borderRadius: 8,
  },
  roundedMedium: {
    borderRadius: 12,
  },
  roundedLarge: {
    borderRadius: 16,
  },
  roundedXLarge: {
    borderRadius: 20,
  },
  roundedFull: {
    borderRadius: 9999,
  },

  // Padding variants
  paddingSmall: {
    padding: 12,
  },
  paddingMedium: {
    padding: 16,
  },
  paddingLarge: {
    padding: 20,
  },
  paddingXLarge: {
    padding: 24,
  },

  // Margin variants
  marginSmall: {
    margin: 8,
  },
  marginMedium: {
    margin: 12,
  },
  marginLarge: {
    margin: 16,
  },
  marginXLarge: {
    margin: 20,
  },

  // Text styles for glass components
  glassText: {
    color: '#ffffff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  glassTextSecondary: {
    color: 'rgba(255, 255, 255, 0.8)',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  glassTextMuted: {
    color: 'rgba(255, 255, 255, 0.6)',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },

  // Interactive states
  glassPressed: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    transform: [{ scale: 0.98 }],
  },
  glassHover: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    shadowOpacity: 0.4,
  },
  glassFocused: {
    borderColor: 'rgba(255, 255, 255, 0.4)',
    shadowOpacity: 0.5,
  },

  // Status variants
  glassSuccess: {
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
    borderColor: 'rgba(76, 175, 80, 0.4)',
  },
  glassWarning: {
    backgroundColor: 'rgba(255, 152, 0, 0.2)',
    borderColor: 'rgba(255, 152, 0, 0.4)',
  },
  glassError: {
    backgroundColor: 'rgba(244, 67, 54, 0.2)',
    borderColor: 'rgba(244, 67, 54, 0.4)',
  },
  glassInfo: {
    backgroundColor: 'rgba(33, 150, 243, 0.2)',
    borderColor: 'rgba(33, 150, 243, 0.4)',
  },
});

export const GlassColors = {
  // Primary colors with transparency
  primary: 'rgba(33, 150, 243, 0.8)',
  primaryLight: 'rgba(33, 150, 243, 0.6)',
  primaryDark: 'rgba(33, 150, 243, 1)',

  // Status colors with transparency
  success: 'rgba(76, 175, 80, 0.8)',
  successLight: 'rgba(76, 175, 80, 0.6)',
  successDark: 'rgba(76, 175, 80, 1)',

  warning: 'rgba(255, 152, 0, 0.8)',
  warningLight: 'rgba(255, 152, 0, 0.6)',
  warningDark: 'rgba(255, 152, 0, 1)',

  error: 'rgba(244, 67, 54, 0.8)',
  errorLight: 'rgba(244, 67, 54, 0.6)',
  errorDark: 'rgba(244, 67, 54, 1)',

  info: 'rgba(33, 150, 243, 0.8)',
  infoLight: 'rgba(33, 150, 243, 0.6)',
  infoDark: 'rgba(33, 150, 243, 1)',

  // Text colors
  textPrimary: '#ffffff',
  textSecondary: 'rgba(255, 255, 255, 0.8)',
  textMuted: 'rgba(255, 255, 255, 0.6)',
  textDisabled: 'rgba(255, 255, 255, 0.4)',

  // Background colors
  backgroundLight: 'rgba(255, 255, 255, 0.1)',
  backgroundMedium: 'rgba(255, 255, 255, 0.15)',
  backgroundDark: 'rgba(0, 0, 0, 0.2)',

  // Border colors
  borderLight: 'rgba(255, 255, 255, 0.1)',
  borderMedium: 'rgba(255, 255, 255, 0.2)',
  borderDark: 'rgba(255, 255, 255, 0.3)',
};

export const GlassAnimations = {
  // Transition durations
  fast: 150,
  normal: 250,
  slow: 350,

  // Easing functions (for Animated API)
  easeInOut: 'ease-in-out',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  linear: 'linear',
};

export default {
  GlassmorphismStyles,
  GlassColors,
  GlassAnimations,
};

