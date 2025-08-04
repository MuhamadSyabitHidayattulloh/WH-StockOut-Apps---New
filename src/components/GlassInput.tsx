import React, { useState } from 'react';
import { View, TextInput, StyleSheet, ViewStyle, TextInputProps, TouchableOpacity } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface GlassInputProps extends TextInputProps {
  containerStyle?: ViewStyle;
  leftIcon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  variant?: 'default' | 'search' | 'password';
  blurType?: 'light' | 'dark' | 'xlight';
  intensity?: 'low' | 'medium' | 'high';
}

const GlassInput: React.FC<GlassInputProps> = ({
  containerStyle,
  leftIcon,
  rightIcon,
  onRightIconPress,
  variant = 'default',
  blurType = 'light',
  intensity = 'medium',
  secureTextEntry,
  ...textInputProps
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const getIntensityStyles = () => {
    switch (intensity) {
      case 'low':
        return {
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          borderColor: isFocused ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)',
        };
      case 'high':
        return {
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          borderColor: isFocused ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.3)',
        };
      default:
        return {
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          borderColor: isFocused ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.2)',
        };
    }
  };

  const intensityStyles = getIntensityStyles();

  const handlePasswordToggle = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const getRightIcon = () => {
    if (variant === 'password') {
      return isPasswordVisible ? 'visibility' : 'visibility-off';
    }
    if (variant === 'search') {
      return 'search';
    }
    return rightIcon;
  };

  const handleRightIconPress = () => {
    if (variant === 'password') {
      handlePasswordToggle();
    } else if (onRightIconPress) {
      onRightIconPress();
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <BlurView
        style={[
          styles.blurView,
          intensityStyles,
          isFocused && styles.focused,
        ]}
        blurType={blurType}
        blurAmount={10}
        reducedTransparencyFallbackColor={intensityStyles.backgroundColor}
      >
        {leftIcon && (
          <Icon
            name={leftIcon}
            size={20}
            color="rgba(255, 255, 255, 0.7)"
            style={styles.leftIcon}
          />
        )}
        
        <TextInput
          {...textInputProps}
          style={[styles.textInput, textInputProps.style]}
          placeholderTextColor="rgba(255, 255, 255, 0.7)"
          secureTextEntry={variant === 'password' ? !isPasswordVisible : secureTextEntry}
          onFocus={(e) => {
            setIsFocused(true);
            textInputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            textInputProps.onBlur?.(e);
          }}
        />
        
        {getRightIcon() && (
          <TouchableOpacity
            style={styles.rightIconContainer}
            onPress={handleRightIconPress}
          >
            <Icon
              name={getRightIcon()!}
              size={20}
              color="rgba(255, 255, 255, 0.7)"
            />
          </TouchableOpacity>
        )}
      </BlurView>
    </View>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  focused: {
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
  },
  leftIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 16,
    minHeight: 24,
  },
  rightIconContainer: {
    marginLeft: 12,
    padding: 4,
  },
});

export default GlassInput;

