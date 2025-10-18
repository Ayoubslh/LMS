import '../global.css';

import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider } from '@/components/ThemeProvider';

export default function Layout() {
  return (
    <SafeAreaView className="flex-1 bg-white" edges={['bottom','top']}>
     
    <ThemeProvider>
     
      <Stack screenOptions={{ headerShown: false }}>
        {/* Welcome Screen */}
        <Stack.Screen
          name="welcome"
          options={{
            headerShown: false,
          }}
        />

        {/* Authentication Screens */}
        <Stack.Screen
          name="login"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="register"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="onboarding"
          options={{
            headerShown: false,
          }}
        />

        {/* Main App Tabs */}
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />

        {/* Detail Screens */}
        <Stack.Screen
          name="loan-detail"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="pending-detail"
          options={{
            headerShown: false,
          }}
        />

        {/* Settings Screens */}
        <Stack.Screen
          name="settings/personal-details"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
      
    </ThemeProvider>
   </SafeAreaView>   
  );
}
