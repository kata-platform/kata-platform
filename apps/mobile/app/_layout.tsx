import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { mobileEnv } from '@kata/env/mobile';
import TrpcProvider from '@kata/trpc/TrpcProvider';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <TrpcProvider url={mobileEnv.EXPO_PUBLIC_TRPC_URL}>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
        </Stack>
        <StatusBar style="auto" />
      </TrpcProvider>
    </SafeAreaProvider>
  );
}
