import React from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { Container } from '@/components/Container'
import Header from '@/components/Header'
import { Button } from '@/components/Button'
import { LinearGradient } from 'expo-linear-gradient'
import { PALETTE } from '@/constants/palette'
import { MaterialIcons } from '@expo/vector-icons'
import { Link, useRouter } from 'expo-router'

const Account = () => {
  const router = useRouter()
  const user = {
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    balance: 8420.5,
    memberSince: 'March 2024',
  }

  const stats = [
    { id: 's1', title: 'Available Balance', value: '$4,200.00', icon: 'account-balance-wallet' },
    { id: 's2', title: 'Active Loans', value: '3', icon: 'receipt-long' },
    { id: 's3', title: 'Credit Score', value: '780', icon: 'trending-up' },
  ]

  const quickActions = [
    { id: 'a1', label: 'Send Money', icon: 'send' },
    { id: 'a2', label: 'Request', icon: 'call-received' },
    { id: 'a3', label: 'Statements', icon: 'description' },
  ]

  const settingsItems = [
    { id: 'i1', label: 'Personal Details', icon: 'person' },
    { id: 'i2', label: 'Payment Methods', icon: 'credit-card' },
    { id: 'i3', label: 'Security & Privacy', icon: 'lock' },
    { id: 'i4', label: 'Notifications', icon: 'notifications' },
    { id: 'i5', label: 'Help & Support', icon: 'help-outline' },
  ]

  return (
    <Container className="flex-1 bg-white dark:bg-[#071018]">
      <Header />

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 60 }}>
        {/* Profile Banner */}
        <LinearGradient
          colors={PALETTE}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          className="mt-3 mb-4 overflow-hidden rounded-3xl p-6 shadow-md"
        >
          <View className="flex-row items-center mb-4">
            <View className="w-16 h-16 rounded-full bg-white/30 items-center justify-center mr-4">
              <Text className="text-white text-2xl font-bold">
                {user.name.split(' ').map(n => n[0]).join('')}
              </Text>
            </View>

            <View className="flex-1">
              <Text className="text-white text-2xl font-extrabold">{user.name}</Text>
              <Text className="text-white/90 text-sm mt-1">{user.email}</Text>
              <Text className="text-white/80 text-xs mt-1">Member since {user.memberSince}</Text>
            </View>
          </View>

          <View className="border-t border-white/20 pt-3 mt-2">
            <Text className="text-white/80 text-xs uppercase tracking-wide">Total Balance</Text>
            <Text className="text-white text-3xl font-extrabold mt-1">
              ${user.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </Text>
          </View>
        </LinearGradient>

        {/* Stats Cards */}
        <View className="mb-4">
          {stats.map((stat) => (
            <View
              key={stat.id}
              className="mb-3 p-4 bg-white dark:bg-[#0D1821] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex-row items-center"
            >
              <View className="w-12 h-12 rounded-full bg-palette-2/10 dark:bg-palette-2/20 items-center justify-center mr-4">
                <MaterialIcons name={stat.icon as any} size={24} color="#51D6E0" />
              </View>
              <View className="flex-1">
                <Text className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  {stat.title}
                </Text>
                <Text className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {stat.value}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View className="mb-4">
          <Text className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Quick Actions
          </Text>
          <View className="flex-row justify-between">
            {quickActions.map((action) => (
              <Pressable
                key={action.id}
                className="flex-1 mx-1 p-4 bg-white dark:bg-[#0D1821] rounded-2xl items-center border border-gray-100 dark:border-gray-700"
              >
                <MaterialIcons name={action.icon as any} size={28} color="#51D6E0" />
                <Text className="text-xs text-gray-700 dark:text-gray-300 mt-2 text-center">
                  {action.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Settings Section */}
        <View className="bg-white dark:bg-[#0D1821] rounded-2xl p-4 border border-gray-100 dark:border-gray-700">
          <Text className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Account Settings
          </Text>
          {settingsItems.map((item, index) => (
            <Pressable
              key={item.id}
              onPress={() => {
                if (item.id === 'i1') router.push('/settings/personal-details' as any)
                else console.log(`Navigate to ${item.label}`)
              }}
              className={`flex-row items-center py-4 ${
                index < settingsItems.length - 1 ? 'border-b border-gray-100 dark:border-gray-700' : ''
              }`}
            >
              <View className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 items-center justify-center mr-3">
                <MaterialIcons name={item.icon as any} size={20} color="#666" />
              </View>
              <Text className="flex-1 text-base text-gray-900 dark:text-gray-100">
                {item.label}
              </Text>
              <MaterialIcons name="chevron-right" size={20} color="#999" />
            </Pressable>
          ))}
        </View>

        {/* Logout Button */}
        <View className="mt-6">
          <Button variant="danger" className="w-full py-3" onPress={()=>router.push('/')}>
            <Text className="text-white font-semibold text-center">Log Out</Text>
          </Button>
        </View>
      </ScrollView>
    </Container>
  )
}

export default Account
