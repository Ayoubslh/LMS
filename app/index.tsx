import { useEffect, useState } from 'react'
import { Redirect } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Index() {
  const [isLoading, setIsLoading] = useState(true)
  const [hasSeenWelcome, setHasSeenWelcome] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false) // TODO: Replace with actual auth check

  useEffect(() => {
    checkWelcomeStatus()
  }, [])

  const checkWelcomeStatus = async () => {
    try {
      const welcomeSeen = await AsyncStorage.getItem('@welcome_seen')
      setHasSeenWelcome(welcomeSeen === 'true')
    } catch (error) {
      console.log('Error checking welcome status:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Show nothing while loading
  if (isLoading) {
    return null
  }

  // First time user - show welcome
  if (!hasSeenWelcome) {
    return <Redirect href="/welcome" />
  }

  // Returning user - check auth
  if (isAuthenticated) {
    return <Redirect href="/(tabs)/home" />
  }

  return <Redirect href="/login" />
}
