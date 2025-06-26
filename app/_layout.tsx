import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { StatusBar } from "expo-status-bar";

export const unstable_settings = {
  initialRouteName: "index",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) {
      console.error(error);
      throw error;
    }
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen 
              name="camera" 
              options={{ 
                presentation: 'fullScreenModal',
                animation: 'fade',
              }} 
            />
            <Stack.Screen 
              name="create-post" 
              options={{ 
                presentation: 'modal',
                headerShown: true,
                headerTitle: 'New Post',
                headerTintColor: '#FFFFFF',
                headerStyle: { backgroundColor: '#8A56FF' },
              }} 
            />
            <Stack.Screen 
              name="edit-post" 
              options={{ 
                presentation: 'modal',
                headerShown: true,
                headerTitle: 'Edit Post',
                headerTintColor: '#FFFFFF',
                headerStyle: { backgroundColor: '#8A56FF' },
              }} 
            />
            <Stack.Screen 
              name="friend-requests" 
              options={{ 
                presentation: 'card',
                headerShown: true,
                headerTitle: 'Friend Requests',
                headerTintColor: '#FFFFFF',
                headerStyle: { backgroundColor: '#8A56FF' },
              }} 
            />
            <Stack.Screen 
              name="edit-profile" 
              options={{ 
                presentation: 'card',
                headerShown: true,
                headerTitle: 'Edit Profile',
                headerTintColor: '#FFFFFF',
                headerStyle: { backgroundColor: '#8A56FF' },
              }} 
            />
            <Stack.Screen 
              name="change-password" 
              options={{ 
                presentation: 'card',
                headerShown: true,
                headerTitle: 'Change Password',
                headerTintColor: '#FFFFFF',
                headerStyle: { backgroundColor: '#8A56FF' },
              }} 
            />
            <Stack.Screen 
              name="privacy-settings" 
              options={{ 
                presentation: 'card',
                headerShown: true,
                headerTitle: 'Privacy Settings',
                headerTintColor: '#FFFFFF',
                headerStyle: { backgroundColor: '#8A56FF' },
              }} 
            />
          </>
        ) : (
          <>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="login" options={{ headerShown: false }} />
            <Stack.Screen name="signup" options={{ headerShown: false }} />
          </>
        )}
      </Stack>
    </>
  );
}