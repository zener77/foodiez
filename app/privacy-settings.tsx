import React, { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  Text, 
  Switch, 
  ScrollView, 
  TouchableOpacity, 
  Alert,
  Animated,
  Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import Colors from '@/constants/colors';
import { Lock, Eye, Users, Bell } from 'lucide-react-native';
import Button from '@/components/Button';
import * as Haptics from 'expo-haptics';

export default function PrivacySettingsScreen() {
  const [isPrivateAccount, setIsPrivateAccount] = useState(true);
  const [showLocation, setShowLocation] = useState(true);
  const [allowFriendRequests, setAllowFriendRequests] = useState(true);
  const [showActivityStatus, setShowActivityStatus] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(50)).current;
  
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      })
    ]).start();
  }, []);
  
  const handleSaveSettings = async () => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      
      // In a real app, we would update the privacy settings on the server
      // For this demo, we'll just show a success message
      
      // Animate out before navigating
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -50,
          duration: 300,
          useNativeDriver: true,
        })
      ]).start(() => {
        Alert.alert(
          "Success",
          "Your privacy settings have been updated.",
          [{ text: "OK", onPress: () => router.back() }]
        );
      });
    } catch (error) {
      setIsLoading(false);
      Alert.alert("Error", "Failed to update privacy settings. Please try again.");
    }
  };
  
  const renderSettingItem = (index: number) => {
    return {
      opacity: fadeAnim,
      transform: [{ 
        translateY: fadeAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [20 * (index + 1), 0]
        })
      }]
    };
  };
  
  return (
    <LinearGradient
      colors={[Colors.gradientStart, Colors.gradientMiddle, Colors.gradientEnd]}
      style={styles.container}
    >
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View 
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Privacy Settings</Text>
            <Text style={styles.subtitle}>
              Control who can see your content and how your information is shared
            </Text>
          </View>
          
          <View style={styles.section}>
            <Animated.View style={[styles.settingItem, renderSettingItem(0)]}>
              <View style={styles.settingWithIcon}>
                <Lock size={20} color={Colors.primary} style={styles.settingIcon} />
                <View>
                  <Text style={styles.settingLabel}>Private Account</Text>
                  <Text style={styles.settingDescription}>
                    Only approved friends can see your posts
                  </Text>
                </View>
              </View>
              <Switch
                value={isPrivateAccount}
                onValueChange={setIsPrivateAccount}
                trackColor={{ false: 'rgba(255, 255, 255, 0.1)', true: Colors.primary }}
                thumbColor={Colors.white}
                ios_backgroundColor="rgba(255, 255, 255, 0.1)"
              />
            </Animated.View>
            
            <Animated.View style={[styles.settingItem, renderSettingItem(1)]}>
              <View style={styles.settingWithIcon}>
                <Eye size={20} color={Colors.primary} style={styles.settingIcon} />
                <View>
                  <Text style={styles.settingLabel}>Show Location</Text>
                  <Text style={styles.settingDescription}>
                    Allow others to see where your meals are from
                  </Text>
                </View>
              </View>
              <Switch
                value={showLocation}
                onValueChange={setShowLocation}
                trackColor={{ false: 'rgba(255, 255, 255, 0.1)', true: Colors.primary }}
                thumbColor={Colors.white}
                ios_backgroundColor="rgba(255, 255, 255, 0.1)"
              />
            </Animated.View>
            
            <Animated.View style={[styles.settingItem, renderSettingItem(2)]}>
              <View style={styles.settingWithIcon}>
                <Users size={20} color={Colors.primary} style={styles.settingIcon} />
                <View>
                  <Text style={styles.settingLabel}>Allow Friend Requests</Text>
                  <Text style={styles.settingDescription}>
                    Let others send you friend requests
                  </Text>
                </View>
              </View>
              <Switch
                value={allowFriendRequests}
                onValueChange={setAllowFriendRequests}
                trackColor={{ false: 'rgba(255, 255, 255, 0.1)', true: Colors.primary }}
                thumbColor={Colors.white}
                ios_backgroundColor="rgba(255, 255, 255, 0.1)"
              />
            </Animated.View>
            
            <Animated.View style={[styles.settingItem, renderSettingItem(3)]}>
              <View style={styles.settingWithIcon}>
                <Bell size={20} color={Colors.primary} style={styles.settingIcon} />
                <View>
                  <Text style={styles.settingLabel}>Activity Status</Text>
                  <Text style={styles.settingDescription}>
                    Show when you were last active
                  </Text>
                </View>
              </View>
              <Switch
                value={showActivityStatus}
                onValueChange={setShowActivityStatus}
                trackColor={{ false: 'rgba(255, 255, 255, 0.1)', true: Colors.primary }}
                thumbColor={Colors.white}
                ios_backgroundColor="rgba(255, 255, 255, 0.1)"
              />
            </Animated.View>
          </View>
          
          <Animated.View style={renderSettingItem(4)}>
            <Button
              title="Save Settings"
              onPress={handleSaveSettings}
              isLoading={isLoading}
              style={styles.saveButton}
            />
            
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => router.back()}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </Animated.View>
          
          <Animated.View style={[styles.privacyNote, renderSettingItem(5)]}>
            <Text style={styles.privacyNoteText}>
              Your privacy is important to us. We never share your data with third parties without your consent.
            </Text>
          </Animated.View>
        </Animated.View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 8,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textLight,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  section: {
    backgroundColor: 'rgba(26, 26, 26, 0.8)',
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 16,
  },
  settingIcon: {
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 4,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  settingDescription: {
    fontSize: 14,
    color: Colors.textLight,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  saveButton: {
    marginBottom: 16,
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  cancelText: {
    color: Colors.textLight,
    fontSize: 16,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  privacyNote: {
    marginTop: 24,
    padding: 16,
    backgroundColor: 'rgba(26, 26, 26, 0.5)',
    borderRadius: 16,
  },
  privacyNoteText: {
    fontSize: 14,
    color: Colors.textLight,
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
});