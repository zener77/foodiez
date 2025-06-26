import React from 'react';
import { View, Text, StyleSheet, Animated, Platform } from 'react-native';
import Colors from '@/constants/colors';

type LogoProps = {
  size?: 'small' | 'medium' | 'large';
};

export default function Logo({ size = 'medium' }: LogoProps) {
  const pulseAnim = React.useRef(new Animated.Value(1)).current;
  
  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);
  
  return (
    <Animated.View 
      style={[
        styles.container,
        { transform: [{ scale: pulseAnim }] }
      ]}
    >
      <Text style={[styles.logoText, { fontSize: size === 'small' ? 24 : size === 'medium' ? 32 : 40 }]}>
        Foodiez
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    minHeight: 50,
  },
  logoText: {
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
    fontWeight: 'bold',
    color: Colors.white,
    textShadowColor: Colors.primary,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 10,
  }
});