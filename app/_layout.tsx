import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../constants/theme';

export { ErrorBoundary } from 'expo-router';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.bg },
          animation: 'slide_from_right',
          animationDuration: 250,
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding/orcid" />
        <Stack.Screen name="onboarding/profile" />
        <Stack.Screen name="reviewer/dashboard" options={{ animation: 'fade' }} />
        <Stack.Screen name="reviewer/paper/[id]" />
        <Stack.Screen name="reviewer/confirm" options={{ animation: 'fade' }} />
        <Stack.Screen name="reviewer/review" />
        <Stack.Screen name="reviewer/payment" options={{ animation: 'fade' }} />
        <Stack.Screen name="editor/dashboard" options={{ animation: 'fade' }} />
      </Stack>
    </>
  );
}
