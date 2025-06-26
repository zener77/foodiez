import React from 'react';
import { View, StyleSheet, FlatList, Text, Animated, Platform } from 'react-native';
import { useFriendsStore } from '@/store/friendsStore';
import Colors from '@/constants/colors';
import UserCard from '@/components/UserCard';
import EmptyState from '@/components/EmptyState';
import { mockUsers } from '@/mocks/users';
import { FriendRequest } from '@/types';
import { LinearGradient } from 'expo-linear-gradient';

export default function FriendRequestsScreen() {
  const { 
    getPendingRequests, 
    acceptFriendRequest, 
    rejectFriendRequest,
    isLoading 
  } = useFriendsStore();
  
  const pendingRequests = getPendingRequests();
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  
  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const handleAcceptRequest = (requestId: string) => {
    acceptFriendRequest(requestId);
  };
  
  const handleRejectRequest = (requestId: string) => {
    rejectFriendRequest(requestId);
  };
  
  const renderRequestItem = ({ item, index }: { item: FriendRequest, index: number }) => {
    const sender = mockUsers.find(user => user.id === item.senderId);
    
    if (!sender) return null;
    
    return (
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ 
            translateY: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [50 * (index + 1), 0]
            })
          }]
        }}
      >
        <UserCard
          user={sender}
          pendingRequest={item}
          onAcceptRequest={() => handleAcceptRequest(item.id)}
          onRejectRequest={() => handleRejectRequest(item.id)}
        />
      </Animated.View>
    );
  };
  
  return (
    <LinearGradient
      colors={[Colors.gradientStart, Colors.gradientMiddle, Colors.gradientEnd]}
      style={styles.container}
    >
      {pendingRequests.length === 0 ? (
        <EmptyState
          title="No Pending Requests"
          message="You don't have any friend requests at the moment."
        />
      ) : (
        <>
          <Text style={styles.title}>
            Pending Requests ({pendingRequests.length})
          </Text>
          <FlatList
            data={pendingRequests}
            renderItem={renderRequestItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
          />
        </>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 16,
    color: Colors.white,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  listContent: {
    paddingBottom: 20,
  },
});