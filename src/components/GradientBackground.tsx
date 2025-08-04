import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface GradientBackgroundProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  colors?: string[];
  locations?: number[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  variant?: 'primary' | 'secondary' | 'dark' | 'light' | 'custom';
}

const GradientBackground: React.FC<GradientBackgroundProps> = ({
  children,
  style,
  colors,
  locations,
  start = { x: 0, y: 0 },
  end = { x: 1, y: 1 },
  variant = 'primary',
}) => {
  const getVariantColors = () => {
    switch (variant) {
      case 'secondary':
        return ['#667eea', '#764ba2'];
      case 'dark':
        return ['#1a1a2e', '#16213e'];
      case 'light':
        return ['#f8f9fa', '#e9ecef'];
      case 'custom':
        return colors || ['#667eea', '#764ba2'];
      default:
        return ['#667eea', '#764ba2'];
    }
  };

  const gradientColors = colors || getVariantColors();

  // Fallback for platforms that don't support LinearGradient
  if (!LinearGradient) {
    return (
      <View
        style={[
          styles.fallbackContainer,
          { backgroundColor: gradientColors[0] },
          style,
        ]}
      >
        {children}
      </View>
    );
  }

  return (
    <LinearGradient
      colors={gradientColors}
      locations={locations}
      start={start}
      end={end}
      style={[styles.container, style]}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fallbackContainer: {
    flex: 1,
  },
});

export default GradientBackground;

