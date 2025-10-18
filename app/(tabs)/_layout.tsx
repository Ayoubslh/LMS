import React from 'react';
import { Tabs } from 'expo-router';
import { Platform, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { PALETTE } from '@/constants/palette';
import { useTheme } from '@/components/ThemeProvider';

export default function TabLayout() {
  const { theme } = useTheme();
  
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: theme === 'dark' ? '#51D6E0' : '#6EC5E2',
        tabBarInactiveTintColor: theme === 'dark' ? '#666' : '#999',
        tabBarStyle: { 
          height: Platform.OS === 'ios' ? 90 : 64, 
          paddingBottom: 10,
          backgroundColor: theme === 'dark' ? '#0b1220' : '#fff',
          borderTopColor: theme === 'dark' ? '#1f2937' : '#e5e7eb',
          borderTopWidth: 1,
        },
      }}>
      <Tabs.Screen
        name="home"
        options={{
          href: '/home',
          tabBarIcon: ({ color, size }) => <MaterialIcons name="home" size={size ?? 24} color={color} />,
        }}
      />
        <Tabs.Screen
        name="pending"
        options={{
          href: '/pending',
          title: 'Pending',
          tabBarIcon: ({ color, size }) => <MaterialIcons name="hourglass-empty" size={size ?? 24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="request"
        options={{
            href: '/request',
            title: 'Request',
            tabBarIcon: ({ focused }) => (
              <View style={{ 
                marginTop: -20,
                width: 64,
                height: 64,
                borderRadius: 32,
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
              }}>
                <LinearGradient
                  colors={PALETTE}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 32,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <MaterialIcons name="add" size={36} color="#fff" />
                </LinearGradient>
              </View>
            ),
        }}
      />
        <Tabs.Screen
        name="repayment"
        options={{
          href: '/repayment',
          title: 'Repayment',
            tabBarIcon: ({ color, size }) => <MaterialIcons name="payment" size={size ?? 24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="account"
        options={{
          href: '/account',
          title: 'Account',
            tabBarIcon: ({ color, size }) => <MaterialIcons name="account-circle" size={size ?? 24} color={color} />,
        }}
      />


      
    </Tabs>
  );
}
