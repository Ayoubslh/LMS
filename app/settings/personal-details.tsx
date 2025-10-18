import React, { useState } from 'react'
import { View, Text, ScrollView, TextInput, Pressable } from 'react-native'
import { Container } from '@/components/Container'
import { Button } from '@/components/Button'
import { MaterialIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'

export default function PersonalDetails() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    fullName: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1990-01-15',
    address: '123 Main St, New York, NY 10001',
  })

  const handleSave = () => {
    // TODO: Save to API
    console.log('Saving personal details:', formData)
    router.back()
  }

  return (
    <Container className="flex-1 bg-white dark:bg-[#071018]">
      {/* Header */}
      <View className="flex-row items-center py-4 px-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0b1220]">
        <Pressable onPress={() => router.back()} className="mr-3">
          <MaterialIcons name="arrow-back" size={24} color="#51D6E0" />
        </Pressable>
        <Text className="text-black dark:text-white text-xl font-bold">Personal Details</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Full Name */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Full Name
          </Text>
          <TextInput
            value={formData.fullName}
            onChangeText={(text) => setFormData({ ...formData, fullName: text })}
            className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
          />
        </View>

        {/* Email */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Email Address
          </Text>
          <TextInput
            value={formData.email}
            onChangeText={(text) => setFormData({ ...formData, email: text })}
            keyboardType="email-address"
            autoCapitalize="none"
            className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
          />
        </View>

        {/* Phone */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Phone Number
          </Text>
          <TextInput
            value={formData.phone}
            onChangeText={(text) => setFormData({ ...formData, phone: text })}
            keyboardType="phone-pad"
            className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
          />
        </View>

        {/* Date of Birth */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Date of Birth
          </Text>
          <TextInput
            value={formData.dateOfBirth}
            onChangeText={(text) => setFormData({ ...formData, dateOfBirth: text })}
            placeholder="YYYY-MM-DD"
            className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
          />
        </View>

        {/* Address */}
        <View className="mb-6">
          <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Address
          </Text>
          <TextInput
            value={formData.address}
            onChangeText={(text) => setFormData({ ...formData, address: text })}
            multiline
            numberOfLines={3}
            className="bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-4 text-gray-900 dark:text-white"
          />
        </View>

        {/* Save Button */}
        <Button variant="primary" onPress={handleSave} className="w-full py-4">
          <Text className="text-white text-base font-semibold text-center">Save Changes</Text>
        </Button>
      </ScrollView>
    </Container>
  )
}
