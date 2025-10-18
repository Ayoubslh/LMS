import { View, Text } from 'react-native';
import { Button } from './Button';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <View className="flex-row justify-between items-center py-3 px-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0b1220]">
      <Text className="text-black dark:text-white text-2xl font-bold">Loney</Text>
      <Button variant="ghost" className="px-2 py-1">
        <ThemeToggle />
      </Button>
    </View>
  )
}