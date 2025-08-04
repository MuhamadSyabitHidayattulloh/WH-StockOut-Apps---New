import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { BlurView } from '@react-native-community/blur';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  blurType?: 'light' | 'dark' | 'xlight';
  blurAmount?: number;
  intensity?: 'low' | 'medium' | 'high';
  borderRadius?: number;
  padding?: number;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  blurType = 'light',
  blurAmount = 10,
  intensity = 'medium',
  borderRadius = 16,
  padding = 20,
}) => {
  const getIntensityStyles = () => {
    switch (intensity) {
      case 'low':
        return {
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          borderColor: 'rgba(255, 255, 255, 0.1)',
          shadowOpacity: 0.2,
        };
      case 'high':
        return {
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          borderColor: 'rgba(255, 255, 255, 0.3)',
          shadowOpacity: 0.5,
        };
      default:
        return {
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          borderColor: 'rgba(255, 255, 255, 0.2)',
          shadowOpacity: 0.3,
        };
    }
  };

  const intensityStyles = getIntensityStyles();

  return (
    <View style={[styles.container, { borderRadius }, style]}>
      <BlurView
        style={[
          styles.blurView,
          {
            borderRadius,
            padding,
            ...intensityStyles,
          },
        ]}
        blurType={blurType}
        blurAmount={blurAmount}
        reducedTransparencyFallbackColor={intensityStyles.backgroundColor}
      >
        {children}
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  blurView: {
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowRadius: 8,
    elevation: 8,
  },
});

export default GlassCard;

