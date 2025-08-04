import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  style?: ViewStyle;
  size?: 'small' | 'medium' | 'large';
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ style, size = 'medium' }) => {
  const { theme, toggleTheme } = useTheme();

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          width: 36,
          height: 36,
          iconSize: 18,
        };
      case 'large':
        return {
          width: 52,
          height: 52,
          iconSize: 26,
        };
      default:
        return {
          width: 44,
          height: 44,
          iconSize: 22,
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          width: sizeStyles.width,
          height: sizeStyles.height,
        },
        style,
      ]}
      onPress={toggleTheme}
      activeOpacity={0.8}
    >
      <BlurView
        style={[
          styles.blurView,
          {
            width: sizeStyles.width,
            height: sizeStyles.height,
            backgroundColor: theme.colors.glassBackground,
            borderColor: theme.colors.glassBorder,
          },
        ]}
        blurType={theme.isDark ? 'dark' : 'light'}
        blurAmount={10}
        reducedTransparencyFallbackColor={theme.colors.glassBackground}
      >
        <Icon
          name={theme.isDark ? 'light-mode' : 'dark-mode'}
          size={sizeStyles.iconSize}
          color={theme.colors.text}
        />
      </BlurView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 22,
    overflow: 'hidden',
  },
  blurView: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 22,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default ThemeToggle;

