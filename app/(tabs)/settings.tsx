import React, { useState } from 'react';
import { 
  View, 
  StyleSheet, 
  Text, 
  Switch, 
  ScrollView, 
  TouchableOpacity, 
  Alert,
  Animated,
  Platform,
} from 'react-native';
import { ChevronRight, Bell, LogOut, Clock } from 'lucide-react-native';
import { useAuthStore } from '@/store/authStore';
import { useSettingsStore } from '@/store/settingsStore';
import Colors from '@/constants/colors';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

export default function SettingsScreen() {
  const { logout } = useAuthStore();
  const { 
    notifications, 
    updateNotificationSettings, 
  } = useSettingsStore();
  
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  
  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          onPress: () => {
            logout();
            router.replace('/');
          },
          style: 'destructive',
        },
      ]
    );
  };
  
  const handleToggleNotification = (type: 'breakfast' | 'lunch' | 'dinner') => {
    updateNotificationSettings({
      [type]: !notifications[type],
    });
  };
  
  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;
    return `${formattedHours}:${minutes.toString().padStart(2, '0')} ${period}`;
  };
  
  const handleTimeChange = (type: 'breakfast' | 'lunch' | 'dinner') => {
    // In a real app, this would open a time picker
    Alert.alert(
      `Set ${type} time`,
      `Current time: ${formatTime(notifications[`${type}Time`])}`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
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
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.section, renderSettingItem(0)]}>
          <Text style={styles.sectionTitle}>Account</Text>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => router.push('/edit-profile')}
          >
            <Text style={styles.settingLabel}>Edit Profile</Text>
            <ChevronRight size={20} color={Colors.textLight} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => router.push('/change-password')}
          >
            <Text style={styles.settingLabel}>Change Password</Text>
            <ChevronRight size={20} color={Colors.textLight} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => router.push('/privacy-settings')}
          >
            <Text style={styles.settingLabel}>Privacy Settings</Text>
            <ChevronRight size={20} color={Colors.textLight} />
          </TouchableOpacity>
        </Animated.View>
        
        <Animated.View style={[styles.section, renderSettingItem(1)]}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.settingItem}>
            <View style={styles.settingWithIcon}>
              <Bell size={20} color={Colors.primary} style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Breakfast Reminder</Text>
            </View>
            <Switch
              value={notifications.breakfast}
              onValueChange={() => handleToggleNotification('breakfast')}
              trackColor={{ false: 'rgba(255, 255, 255, 0.1)', true: Colors.primary }}
              thumbColor={Colors.white}
              ios_backgroundColor="rgba(255, 255, 255, 0.1)"
            />
          </View>
          
          {notifications.breakfast && (
            <TouchableOpacity 
              style={styles.timeSettingItem}
              onPress={() => handleTimeChange('breakfast')}
            >
              <View style={styles.settingWithIcon}>
                <Clock size={20} color={Colors.textLight} style={styles.settingIcon} />
                <Text style={styles.timeLabel}>Time: {formatTime(notifications.breakfastTime)}</Text>
              </View>
              <ChevronRight size={20} color={Colors.textLight} />
            </TouchableOpacity>
          )}
          
          <View style={styles.settingItem}>
            <View style={styles.settingWithIcon}>
              <Bell size={20} color={Colors.primary} style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Lunch Reminder</Text>
            </View>
            <Switch
              value={notifications.lunch}
              onValueChange={() => handleToggleNotification('lunch')}
              trackColor={{ false: 'rgba(255, 255, 255, 0.1)', true: Colors.primary }}
              thumbColor={Colors.white}
              ios_backgroundColor="rgba(255, 255, 255, 0.1)"
            />
          </View>
          
          {notifications.lunch && (
            <TouchableOpacity 
              style={styles.timeSettingItem}
              onPress={() => handleTimeChange('lunch')}
            >
              <View style={styles.settingWithIcon}>
                <Clock size={20} color={Colors.textLight} style={styles.settingIcon} />
                <Text style={styles.timeLabel}>Time: {formatTime(notifications.lunchTime)}</Text>
              </View>
              <ChevronRight size={20} color={Colors.textLight} />
            </TouchableOpacity>
          )}
          
          <View style={styles.settingItem}>
            <View style={styles.settingWithIcon}>
              <Bell size={20} color={Colors.primary} style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Dinner Reminder</Text>
            </View>
            <Switch
              value={notifications.dinner}
              onValueChange={() => handleToggleNotification('dinner')}
              trackColor={{ false: 'rgba(255, 255, 255, 0.1)', true: Colors.primary }}
              thumbColor={Colors.white}
              ios_backgroundColor="rgba(255, 255, 255, 0.1)"
            />
          </View>
          
          {notifications.dinner && (
            <TouchableOpacity 
              style={styles.timeSettingItem}
              onPress={() => handleTimeChange('dinner')}
            >
              <View style={styles.settingWithIcon}>
                <Clock size={20} color={Colors.textLight} style={styles.settingIcon} />
                <Text style={styles.timeLabel}>Time: {formatTime(notifications.dinnerTime)}</Text>
              </View>
              <ChevronRight size={20} color={Colors.textLight} />
            </TouchableOpacity>
          )}
        </Animated.View>
        
        <Animated.View style={[styles.section, renderSettingItem(3)]}>
          <Text style={styles.sectionTitle}>About</Text>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => Alert.alert("Help & Support", "Contact us at support@foodiez.com")}
          >
            <Text style={styles.settingLabel}>Help & Support</Text>
            <ChevronRight size={20} color={Colors.textLight} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => Alert.alert("Terms of Service", "By using Foodiez, you agree to our terms of service.")}
          >
            <Text style={styles.settingLabel}>Terms of Service</Text>
            <ChevronRight size={20} color={Colors.textLight} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => Alert.alert("Privacy Policy", "We value your privacy. Your data is secure with us.")}
          >
            <Text style={styles.settingLabel}>Privacy Policy</Text>
            <ChevronRight size={20} color={Colors.textLight} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingLabel}>App Version</Text>
            <Text style={styles.versionText}>1.0.0</Text>
          </TouchableOpacity>
        </Animated.View>
        
        <Animated.View style={renderSettingItem(4)}>
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <LogOut size={20} color={Colors.error} style={styles.logoutIcon} />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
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
    paddingTop: 20,
    paddingBottom: 150, // Extra padding to prevent tab bar overlap
  },
  section: {
    backgroundColor: 'rgba(26, 26, 26, 0.8)',
    borderRadius: 24,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: Colors.white,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  timeSettingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingLeft: 40,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: Colors.white,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  timeLabel: {
    fontSize: 14,
    color: Colors.textLight,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  versionText: {
    fontSize: 14,
    color: Colors.textLight,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(26, 26, 26, 0.8)',
    borderRadius: 24,
    marginHorizontal: 16,
    marginVertical: 24,
    padding: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  logoutIcon: {
    marginRight: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.error,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
});