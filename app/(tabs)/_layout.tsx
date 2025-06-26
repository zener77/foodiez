import React from 'react';
import { View, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { Tabs } from 'expo-router';
import { Home, Users, User, Settings, Camera } from 'lucide-react-native';
import Colors from '@/constants/colors';
import Logo from '@/components/Logo';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

export default function TabLayout() {
  const handleCameraPress = () => {
    router.push('/camera');
  };

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: Colors.textLight,
          tabBarStyle: styles.tabBar,
          tabBarShowLabel: false,
          tabBarItemStyle: styles.tabBarItem,
          headerStyle: {
            backgroundColor: 'transparent',
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 0,
            height: Platform.OS === 'ios' ? 120 : 100,
          },
          headerTintColor: Colors.white,
          headerTitleStyle: {
            fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
            fontWeight: 'bold',
            fontSize: 22,
          },
          tabBarBackground: () => (
            <LinearGradient
              colors={[Colors.gradientStart, Colors.gradientMiddle]}
              style={StyleSheet.absoluteFill}
            />
          ),
          headerBackground: () => (
            <LinearGradient
              colors={[Colors.gradientStart, Colors.gradientMiddle]}
              style={StyleSheet.absoluteFill}
            />
          ),
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Feed',
            headerTitle: () => (
              <View style={styles.logoContainer}>
                <Logo size="medium" />
              </View>
            ),
            tabBarIcon: ({ color, size }) => (
              <Home size={28} color={color} />
            ),
          }}
        />
        
        <Tabs.Screen
          name="friends"
          options={{
            title: 'Friends',
            headerTitle: 'Friends',
            tabBarIcon: ({ color, size }) => (
              <Users size={28} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            headerTitle: 'Profile',
            tabBarIcon: ({ color, size }) => (
              <User size={28} color={color} />
            ),
          }}
        />
        
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            headerTitle: 'Settings',
            tabBarIcon: ({ color, size }) => (
              <Settings size={28} color={color} />
            ),
          }}
        />
      </Tabs>
      
      {/* Floating Camera Button - appears on all tabs */}
      <TouchableOpacity 
        style={styles.floatingButton}
        onPress={handleCameraPress}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[Colors.primary, Colors.primaryDark]}
          style={styles.gradientButton}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Camera size={24} color={Colors.white} />
        </LinearGradient>
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    paddingTop: Platform.OS === 'ios' ? 5 : 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBar: {
    height: 85,
    backgroundColor: Colors.background,
    borderTopWidth: 0,
    elevation: 0,
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    paddingTop: 20,
    paddingBottom: 15,
  },
  tabBarItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 120,
    right: 20,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
    borderRadius: 30,
    zIndex: 1000,
  },
  gradientButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});