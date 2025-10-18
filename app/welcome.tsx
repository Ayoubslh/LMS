import React, { useState } from 'react'
import { View, Text, Pressable, Dimensions, ScrollView } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { PALETTE } from '@/constants/palette'
import { Button } from '@/components/Button'
import { MaterialIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'

const { width } = Dimensions.get('window')

const slides = [
  {
    id: 1,
    title: 'Smart Loans',
    description: 'Get instant loan approvals with competitive interest rates tailored to your needs',
    icon: 'account-balance',
  },
  {
    id: 2,
    title: 'Easy Repayments',
    description: 'Flexible repayment schedules that fit your budget. Track and manage all payments in one place',
    icon: 'payment',
  },
  {
    id: 3,
    title: 'Secure & Fast',
    description: 'Bank-level security with instant transfers. Your financial data is protected with encryption',
    icon: 'verified-user',
  },
]

export default function Welcome() {
  const router = useRouter()
  const [currentSlide, setCurrentSlide] = useState(0)

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const handleGetStarted = async () => {
    try {
      // Mark welcome as seen
      await AsyncStorage.setItem('@welcome_seen', 'true')
      router.replace('/login' as any)
    } catch (error) {
      console.error('Error saving welcome state:', error)
      router.replace('/login' as any)
    }
  }

  const handleSkip = async () => {
    await AsyncStorage.setItem('@welcome_seen', 'true')
    router.replace('/login' as any)
  }

  const slide = slides[currentSlide]

  return (
    <View className="flex-1 bg-white dark:bg-[#071018]">
      {/* Skip Button */}
      {currentSlide < slides.length - 1 && (
        <View className="absolute top-12 right-6 z-10">
          <Pressable onPress={handleSkip}>
            <Text className="text-gray-600 dark:text-gray-400 font-semibold">Skip</Text>
          </Pressable>
        </View>
      )}

      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Hero Section with Gradient */}
        <LinearGradient
          colors={PALETTE}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1, paddingTop: 80, paddingHorizontal: 24, alignItems: 'center', justifyContent: 'center' }}
        >
          <View className="items-center mb-8">
            <View className="w-32 h-32 rounded-full bg-white/30 items-center justify-center mb-6">
              <MaterialIcons name={slide.icon as any} size={80} color="#fff" />
            </View>
            
            <Text className="text-white text-4xl font-extrabold text-center mb-4">
              {slide.title}
            </Text>
            
            <Text className="text-white/90 text-lg text-center leading-relaxed px-4">
              {slide.description}
            </Text>
          </View>
        </LinearGradient>

        {/* Bottom Section */}
        <View className="px-6 py-8 bg-white dark:bg-[#071018]">
          {/* Pagination Dots */}
          <View className="flex-row justify-center mb-8">
            {slides.map((_, index) => (
              <View
                key={index}
                className={`h-2 rounded-full mx-1 ${
                  index === currentSlide 
                    ? 'w-8 bg-palette-2' 
                    : 'w-2 bg-gray-300 dark:bg-gray-700'
                }`}
              />
            ))}
          </View>

          {/* Navigation Buttons */}
          <View className="flex-row justify-between items-center">
            {/* Previous Button */}
            {currentSlide > 0 ? (
              <Pressable 
                onPress={handlePrevious}
                className="flex-row items-center"
              >
                <MaterialIcons name="arrow-back" size={24} color="#51D6E0" />
                <Text className="text-palette-2 ml-2 font-semibold">Previous</Text>
              </Pressable>
            ) : (
              <View style={{ width: 100 }} />
            )}

            {/* Next / Get Started Button */}
            {currentSlide < slides.length - 1 ? (
              <Pressable 
                onPress={handleNext}
                className="flex-row items-center"
              >
                <Text className="text-palette-2 mr-2 font-semibold">Next</Text>
                <MaterialIcons name="arrow-forward" size={24} color="#51D6E0" />
              </Pressable>
            ) : (
              <Button variant="primary" onPress={handleGetStarted} className="px-8 py-3">
                <Text className="text-white font-semibold text-base">Get Started</Text>
              </Button>
            )}
          </View>

          {/* App Name at Bottom */}
          <View className="items-center mt-8">
            <Text className="text-gray-400 dark:text-gray-600 text-sm">Welcome to</Text>
            <Text className="text-gray-900 dark:text-white text-2xl font-bold mt-1">Loney</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}
