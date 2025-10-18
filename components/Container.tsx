
import React from 'react'
import { SafeAreaView, View, Platform } from 'react-native'

export const Container = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => {
  // Use a plain View on web for predictable full-bleed styling, SafeAreaView on native
  if (Platform.OS === 'web') {
    return <View className={className}>{children}</View>
  }

  return <SafeAreaView className={className}>{children}</SafeAreaView>
}

