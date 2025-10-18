import { Redirect } from 'expo-router'

export default function Index() {
  // Check if user is authenticated (replace with your auth logic)
  const isAuthenticated = false // TODO: Replace with actual auth check

  if (isAuthenticated) {
    return <Redirect href="/(tabs)/home" />
  }

  return <Redirect href="/login" />
}
