import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="product/[id]"
            options={{
              headerShown: true,
              headerBackTitle: 'Back',
              headerTitle: '',
              headerShadowVisible: false,
              headerStyle: { backgroundColor: 'transparent' },
              headerTransparent: true,
            }}
          />
        </Stack>
        <StatusBar style="dark" />
      </WishlistProvider>
    </CartProvider>
  );
}
