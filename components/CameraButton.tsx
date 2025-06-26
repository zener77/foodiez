import React from 'react';
import { TouchableOpacity, View, StyleSheet, Platform } from 'react-native';
import { Camera } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { LinearGradient } from 'expo-linear-gradient';

type CameraButtonProps = {
  onPress: () => void;
  size?: number;
};

export default function CameraButton({ onPress, size = 60 }: CameraButtonProps) {
  return (
    <TouchableOpacity 
      style={[
        styles.container, 
        { width: size, height: size, borderRadius: size / 2 }
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={[Colors.primary, Colors.primaryDark]}
        style={[styles.gradient, { borderRadius: size / 2 }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Camera 
          size={size * 0.5} 
          color={Colors.white}
          strokeWidth={2.5}
        />
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  gradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Platform.OS === 'ios' ? 2 : 0,
  },
});