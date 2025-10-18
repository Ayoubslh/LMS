import React, { useState } from 'react'
import { View, Text, ScrollView, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { PALETTE } from '@/constants/palette'
import { Button } from '@/components/Button'
import { MaterialIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Container } from '@/components/Container'

export default function Register() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleRegister = () => {
    if (validateForm()) {
      // TODO: Integrate with registration API
      console.log('Register:', formData)
      router.push('/onboarding' as any)
    }
  }

  return (
    <Container className="flex-1 bg-white dark:bg-[#071018]">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {/* Hero Section */}
          <LinearGradient
            colors={PALETTE}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ paddingVertical: 40, paddingHorizontal: 24, alignItems: 'center' }}
          >
            <MaterialIcons name="account-circle" size={56} color="#fff" />
            <Text className="text-white text-3xl font-extrabold mt-3">Create Account</Text>
            <Text className="text-white/90 text-sm mt-1 text-center">
              Join Loney and get started with smart loans
            </Text>
          </LinearGradient>

          {/* Form Section */}
          <View className="px-6 py-6">
            {/* Full Name */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Full Name
              </Text>
              <View className="flex-row items-center bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4">
                <MaterialIcons name="person" size={20} color="#999" />
                <TextInput
                  value={formData.fullName}
                  onChangeText={(text) => setFormData({ ...formData, fullName: text })}
                  placeholder="John Doe"
                  placeholderTextColor="#999"
                  autoCapitalize="words"
                  className="flex-1 py-4 px-3 text-gray-900 dark:text-white"
                />
              </View>
              {errors.fullName && (
                <Text className="text-red-500 text-xs mt-1">{errors.fullName}</Text>
              )}
            </View>

            {/* Email */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </Text>
              <View className="flex-row items-center bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4">
                <MaterialIcons name="email" size={20} color="#999" />
                <TextInput
                  value={formData.email}
                  onChangeText={(text) => setFormData({ ...formData, email: text })}
                  placeholder="you@example.com"
                  placeholderTextColor="#999"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  className="flex-1 py-4 px-3 text-gray-900 dark:text-white"
                />
              </View>
              {errors.email && (
                <Text className="text-red-500 text-xs mt-1">{errors.email}</Text>
              )}
            </View>

            {/* Phone */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Phone Number
              </Text>
              <View className="flex-row items-center bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4">
                <MaterialIcons name="phone" size={20} color="#999" />
                <TextInput
                  value={formData.phone}
                  onChangeText={(text) => setFormData({ ...formData, phone: text })}
                  placeholder="+1 (555) 000-0000"
                  placeholderTextColor="#999"
                  keyboardType="phone-pad"
                  className="flex-1 py-4 px-3 text-gray-900 dark:text-white"
                />
              </View>
              {errors.phone && (
                <Text className="text-red-500 text-xs mt-1">{errors.phone}</Text>
              )}
            </View>

            {/* Password */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </Text>
              <View className="flex-row items-center bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4">
                <MaterialIcons name="lock" size={20} color="#999" />
                <TextInput
                  value={formData.password}
                  onChangeText={(text) => setFormData({ ...formData, password: text })}
                  placeholder="Minimum 8 characters"
                  placeholderTextColor="#999"
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  className="flex-1 py-4 px-3 text-gray-900 dark:text-white"
                />
                <Pressable onPress={() => setShowPassword(!showPassword)}>
                  <MaterialIcons 
                    name={showPassword ? 'visibility' : 'visibility-off'} 
                    size={20} 
                    color="#999" 
                  />
                </Pressable>
              </View>
              {errors.password && (
                <Text className="text-red-500 text-xs mt-1">{errors.password}</Text>
              )}
            </View>

            {/* Confirm Password */}
            <View className="mb-6">
              <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Confirm Password
              </Text>
              <View className="flex-row items-center bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4">
                <MaterialIcons name="lock-outline" size={20} color="#999" />
                <TextInput
                  value={formData.confirmPassword}
                  onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
                  placeholder="Re-enter password"
                  placeholderTextColor="#999"
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                  className="flex-1 py-4 px-3 text-gray-900 dark:text-white"
                />
                <Pressable onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <MaterialIcons 
                    name={showConfirmPassword ? 'visibility' : 'visibility-off'} 
                    size={20} 
                    color="#999" 
                  />
                </Pressable>
              </View>
              {errors.confirmPassword && (
                <Text className="text-red-500 text-xs mt-1">{errors.confirmPassword}</Text>
              )}
            </View>

            {/* Register Button */}
            <Button variant="primary" onPress={handleRegister} className="w-full py-4 mb-4">
              <Text className="text-white text-base font-semibold text-center">Create Account</Text>
            </Button>

            {/* Login Link */}
            <View className="flex-row justify-center items-center mt-2 mb-6">
              <Text className="text-gray-600 dark:text-gray-400">
                Already have an account?{' '}
              </Text>
              <Pressable onPress={() => router.back()}>
                <Text className="text-palette-2 font-semibold">Sign In</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Container>
  )
}
