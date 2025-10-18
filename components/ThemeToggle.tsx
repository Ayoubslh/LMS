import React from 'react';
import { TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from './ThemeProvider';

export default function ThemeToggle({ size = 24 }: { size?: number }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <TouchableOpacity onPress={toggleTheme} accessibilityLabel="Toggle theme">
      <MaterialIcons 
        name={theme === 'dark' ? 'light-mode' : 'dark-mode'} 
        size={size} 
        color={theme === 'dark' ? '#F9F871' : '#333'} 
      />
    </TouchableOpacity>
  );
}
