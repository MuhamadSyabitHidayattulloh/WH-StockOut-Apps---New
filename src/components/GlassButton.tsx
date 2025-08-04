import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface GlassButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  size?: 'small' | 'medium' | 'large';
  icon?: string;
  iconSize?: number;
  disabled?: boolean;
  blurType?: 'light' | 'dark' | 'xlight';
}

const GlassButton: React.FC<GlassButtonProps> = ({
  title,
  onPress,
  style,
  textStyle,
  variant = 'primary',
  size = 'medium',
  icon,
  iconSize = 20,
  disabled = false,
  blurType = 'light',
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return {
          backgroundColor: 'rgba(76, 175, 80, 0.3)',
          borderColor: 'rgba(76, 175, 80, 0.5)',
        };
      case 'warning':
        return {
          backgroundColor: 'rgba(255, 152, 0, 0.3)',
          borderColor: 'rgba(255, 152, 0, 0.5)',
        };
      case 'danger':
        return {
          backgroundColor: 'rgba(244, 67, 54, 0.3)',
          borderColor: 'rgba(244, 67, 54, 0.5)',
        };
      case 'secondary':
        return {
          backgroundColor: 'rgba(158, 158, 158, 0.3)',
          borderColor: 'rgba(158, 158, 158, 0.5)',
        };
      default:
        return {
          backgroundColor: 'rgba(33, 150, 243, 0.3)',
          borderColor: 'rgba(33, 150, 243, 0.5)',
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          paddingHorizontal: 16,
          paddingVertical: 8,
          fontSize: 14,
        };
      case 'large':
        return {
          paddingHorizontal: 32,
          paddingVertical: 16,
          fontSize: 18,
        };
      default:
        return {
          paddingHorizontal: 24,
          paddingVertical: 12,
          fontSize: 16,
        };
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <BlurView
        style={[
          styles.blurView,
          {
            paddingHorizontal: sizeStyles.paddingHorizontal,
            paddingVertical: sizeStyles.paddingVertical,
            ...variantStyles,
          },
          disabled && styles.disabled,
        ]}
        blurType={blurType}
        blurAmount={10}
        reducedTransparencyFallbackColor={variantStyles.backgroundColor}
      >
        {icon && (
          <Icon
            name={icon}
            size={iconSize}
            color={disabled ? 'rgba(255, 255, 255, 0.5)' : '#ffffff'}
            style={styles.icon}
          />
        )}
        <Text
          style={[
            styles.text,
            { fontSize: sizeStyles.fontSize },
            textStyle,
            disabled && styles.disabledText,
          ]}
        >
          {title}
        </Text>
      </BlurView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  blurView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  icon: {
    marginRight: 8,
  },
  text: {
    color: '#ffffff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
});

export default GlassButton;

