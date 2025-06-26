import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Platform } from 'react-native';
import { Image } from 'expo-image';
import { UserPlus, Check, X } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { User, FriendRequest } from '@/types';

type UserCardProps = {
  user: User;
  isFriend?: boolean;
  pendingRequest?: FriendRequest;
  onAddFriend?: () => void;
  onAcceptRequest?: () => void;
  onRejectRequest?: () => void;
  onPress?: () => void;
};

export default function UserCard({
  user,
  isFriend = false,
  pendingRequest,
  onAddFriend,
  onAcceptRequest,
  onRejectRequest,
  onPress,
}: UserCardProps) {
  const isPendingSent = pendingRequest?.senderId !== user.id && pendingRequest?.status === 'pending';
  const isPendingReceived = pendingRequest?.senderId === user.id && pendingRequest?.status === 'pending';
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  
  const handlePressIn = () => {
    Animated.timing(scaleAnim, {
      toValue: 0.98,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };
  
  const handlePressOut = () => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };
  
  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ scale: scaleAnim }]
        }
      ]}
    >
      <TouchableOpacity 
        style={styles.content}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={!onPress}
        activeOpacity={0.9}
      >
        <Image
          source={user.profileImage || "https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=100&auto=format&fit=crop"}
          style={styles.avatar}
          contentFit="cover"
          transition={300}
        />
        
        <View style={styles.info}>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>
        
        <View style={styles.actions}>
          {isFriend ? (
            <View style={[styles.badge, styles.friendBadge]}>
              <Text style={styles.badgeText}>Friend</Text>
            </View>
          ) : isPendingSent ? (
            <View style={[styles.badge, styles.pendingBadge]}>
              <Text style={styles.badgeText}>Pending</Text>
            </View>
          ) : isPendingReceived ? (
            <View style={styles.requestActions}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.acceptButton]}
                onPress={onAcceptRequest}
              >
                <Check size={16} color={Colors.white} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.rejectButton]}
                onPress={onRejectRequest}
              >
                <X size={16} color={Colors.white} />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity 
              style={styles.addButton}
              onPress={onAddFriend}
            >
              <UserPlus size={20} color={Colors.white} />
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(26, 26, 26, 0.8)',
    borderRadius: 20,
    marginBottom: 12,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  info: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  email: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 2,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  actions: {
    marginLeft: 8,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  friendBadge: {
    backgroundColor: Colors.success,
  },
  pendingBadge: {
    backgroundColor: Colors.textLight,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '500',
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  requestActions: {
    flexDirection: 'row',
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  acceptButton: {
    backgroundColor: Colors.success,
  },
  rejectButton: {
    backgroundColor: Colors.error,
  },
});