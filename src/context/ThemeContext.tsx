import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';

export type ThemeMode = 'light' | 'dark' | 'auto';

export interface Theme {
  mode: ThemeMode;
  isDark: boolean;
  colors: {
    // Background colors
    background: string;
    backgroundSecondary: string;
    backgroundTertiary: string;
    
    // Glass colors
    glassBackground: string;
    glassBorder: string;
    glassBackgroundSecondary: string;
    glassBorderSecondary: string;
    
    // Text colors
    text: string;
    textSecondary: string;
    textMuted: string;
    textDisabled: string;
    
    // Status colors
    primary: string;
    success: string;
    warning: string;
    error: string;
    info: string;
    
    // Interactive colors
    buttonBackground: string;
    buttonBorder: string;
    inputBackground: string;
    inputBorder: string;
    
    // Shadow colors
    shadow: string;
  };
  gradients: {
    primary: string[];
    secondary: string[];
    dark: string[];
    light: string[];
  };
}

const lightTheme: Theme = {
  mode: 'light',
  isDark: false,
  colors: {
    background: '#f8f9fa',
    backgroundSecondary: '#ffffff',
    backgroundTertiary: '#e9ecef',
    
    glassBackground: 'rgba(255, 255, 255, 0.1)',
    glassBorder: 'rgba(255, 255, 255, 0.2)',
    glassBackgroundSecondary: 'rgba(255, 255, 255, 0.15)',
    glassBorderSecondary: 'rgba(255, 255, 255, 0.3)',
    
    text: '#212529',
    textSecondary: '#6c757d',
    textMuted: '#adb5bd',
    textDisabled: '#dee2e6',
    
    primary: '#007bff',
    success: '#28a745',
    warning: '#ffc107',
    error: '#dc3545',
    info: '#17a2b8',
    
    buttonBackground: 'rgba(0, 123, 255, 0.1)',
    buttonBorder: 'rgba(0, 123, 255, 0.3)',
    inputBackground: 'rgba(255, 255, 255, 0.8)',
    inputBorder: 'rgba(0, 0, 0, 0.1)',
    
    shadow: 'rgba(0, 0, 0, 0.1)',
  },
  gradients: {
    primary: ['#667eea', '#764ba2'],
    secondary: ['#f093fb', '#f5576c'],
    dark: ['#2c3e50', '#3498db'],
    light: ['#f8f9fa', '#e9ecef'],
  },
};

const darkTheme: Theme = {
  mode: 'dark',
  isDark: true,
  colors: {
    background: '#1a1a2e',
    backgroundSecondary: '#16213e',
    backgroundTertiary: '#0f3460',
    
    glassBackground: 'rgba(255, 255, 255, 0.1)',
    glassBorder: 'rgba(255, 255, 255, 0.2)',
    glassBackgroundSecondary: 'rgba(255, 255, 255, 0.15)',
    glassBorderSecondary: 'rgba(255, 255, 255, 0.3)',
    
    text: '#ffffff',
    textSecondary: 'rgba(255, 255, 255, 0.8)',
    textMuted: 'rgba(255, 255, 255, 0.6)',
    textDisabled: 'rgba(255, 255, 255, 0.4)',
    
    primary: '#3366ff',
    success: '#00e096',
    warning: '#ffc900',
    error: '#ff3d71',
    info: '#0095ff',
    
    buttonBackground: 'rgba(255, 255, 255, 0.1)',
    buttonBorder: 'rgba(255, 255, 255, 0.3)',
    inputBackground: 'rgba(255, 255, 255, 0.1)',
    inputBorder: 'rgba(255, 255, 255, 0.2)',
    
    shadow: 'rgba(0, 0, 0, 0.3)',
  },
  gradients: {
    primary: ['#667eea', '#764ba2'],
    secondary: ['#f093fb', '#f5576c'],
    dark: ['#1a1a2e', '#16213e'],
    light: ['#f8f9fa', '#e9ecef'],
  },
};

interface ThemeContextType {
  theme: Theme;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>('auto');
  const [theme, setTheme] = useState<Theme>(darkTheme);

  useEffect(() => {
    loadThemeFromStorage();
  }, []);

  useEffect(() => {
    updateTheme();
  }, [themeMode, systemColorScheme]);

  const loadThemeFromStorage = async () => {
    try {
      const savedThemeMode = await AsyncStorage.getItem('themeMode');
      if (savedThemeMode && ['light', 'dark', 'auto'].includes(savedThemeMode)) {
        setThemeModeState(savedThemeMode as ThemeMode);
      }
    } catch (error) {
      console.log('Error loading theme from storage:', error);
    }
  };

  const saveThemeToStorage = async (mode: ThemeMode) => {
    try {
      await AsyncStorage.setItem('themeMode', mode);
    } catch (error) {
      console.log('Error saving theme to storage:', error);
    }
  };

  const updateTheme = () => {
    let isDark = false;
    
    if (themeMode === 'auto') {
      isDark = systemColorScheme === 'dark';
    } else {
      isDark = themeMode === 'dark';
    }

    setTheme(isDark ? darkTheme : lightTheme);
  };

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
    saveThemeToStorage(mode);
  };

  const toggleTheme = () => {
    const newMode = theme.isDark ? 'light' : 'dark';
    setThemeMode(newMode);
  };

  const contextValue: ThemeContextType = {
    theme,
    themeMode,
    setThemeMode,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;

