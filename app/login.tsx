import React, { useState } from 'react'
import { View, Text, ScrollView, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { PALETTE } from '@/constants/palette'
import { Button } from '@/components/Button'
import { MaterialIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Container } from '@/components/Container'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Invalid email format'
    }
    
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLogin = () => {
    if (validateForm()) {
      // TODO: Integrate with authentication API
      console.log('Login:', { email, password })
      router.replace('/(tabs)/home')
    }
  }

  return (
    <Container className="flex-1 bg-white dark:bg-[#071018]">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {/* Hero Section with Gradient */}
          <LinearGradient
            colors={PALETTE}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ paddingVertical: 60, paddingHorizontal: 24, alignItems: 'center' }}
          >
            <MaterialIcons name="account-balance" size={64} color="#fff" />
            <Text className="text-white text-4xl font-extrabold mt-4">Loney</Text>
            <Text className="text-white/90 text-base mt-2 text-center">
              Smart loans, simple repayments
            </Text>
          </LinearGradient>

          {/* Form Section */}
          <View className="flex-1 px-6 py-8">
            <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome back
            </Text>
            <Text className="text-gray-600 dark:text-gray-400 mb-8">
              Sign in to continue to your account
            </Text>

            {/* Email Input */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </Text>
              <View className="flex-row items-center bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4">
                <MaterialIcons name="email" size={20} color="#999" />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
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

            {/* Password Input */}
            <View className="mb-6">
              <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </Text>
              <View className="flex-row items-center bg-gray-50 dark:bg-[#0D1821] rounded-xl border border-gray-200 dark:border-gray-700 px-4">
                <MaterialIcons name="lock" size={20} color="#999" />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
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

            {/* Forgot Password */}
            <Pressable onPress={() => console.log('Forgot password')} className="mb-6">
              <Text className="text-palette-2 text-sm text-right">Forgot password?</Text>
            </Pressable>

            {/* Login Button */}
            <Button variant="primary" onPress={handleLogin} className="w-full py-4 mb-4">
              <Text className="text-white text-base font-semibold text-center">Sign In</Text>
            </Button>

            {/* Register Link */}
            <View className="flex-row justify-center items-center mt-4">
              <Text className="text-gray-600 dark:text-gray-400">
                Don't have an account?{' '}
              </Text>
              <Pressable onPress={() => router.push('/register' as any)}>
                <Text className="text-palette-2 font-semibold">Sign Up</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Container>
  )
}
