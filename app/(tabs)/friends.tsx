import React, { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Platform,
  Animated,
} from 'react-native';
import { Search } from 'lucide-react-native';
import { useAuthStore } from '@/store/authStore';
import { useFriendsStore } from '@/store/friendsStore';
import Colors from '@/constants/colors';
import UserCard from '@/components/UserCard';
import EmptyState from '@/components/EmptyState';
import { LinearGradient } from 'expo-linear-gradient';

export default function FriendsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  
  const user = useAuthStore((state) => state.user);
  const { 
    searchUsers, 
    getFriends, 
    getPendingRequests,
    sendFriendRequest,
    acceptFriendRequest,
    rejectFriendRequest,
    removeFriend,
  } = useFriendsStore();
  
  const friends = getFriends();
  const pendingRequests = getPendingRequests();
  const searchResults = searchQuery ? searchUsers(searchQuery) : [];
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const handleSearch = (text: string) => {
    setSearchQuery(text);
    setIsSearching(!!text);
  };
  
  const handleAddFriend = (friendId: string) => {
    sendFriendRequest(friendId);
  };
  
  const handleAcceptRequest = (requestId: string) => {
    acceptFriendRequest(requestId);
  };
  
  const handleRejectRequest = (requestId: string) => {
    rejectFriendRequest(requestId);
  };
  
  const handleRemoveFriend = (friendId: string) => {
    removeFriend(friendId);
  };
  
  return (
    <LinearGradient
      colors={[Colors.gradientStart, Colors.gradientMiddle, Colors.gradientEnd]}
      style={styles.container}
    >
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={Colors.textLight} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search users..."
            placeholderTextColor={Colors.textLight}
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
      </View>
      
      <View style={styles.content}>
        {isSearching ? (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Search Results</Text>
            {searchResults.length > 0 ? (
              <View style={styles.listContent}>
                {searchResults.map((item, index) => (
                  <Animated.View
                    key={item.id}
                    style={{
                      opacity: fadeAnim,
                      transform: [{ 
                        translateY: fadeAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [30 * (index + 1), 0]
                        })
                      }]
                    }}
                  >
                    <UserCard
                      user={item}
                      isFriend={user?.friendIds.includes(item.id)}
                      pendingRequest={pendingRequests.find(
                        req => (req.senderId === user?.id && req.receiverId === item.id) ||
                              (req.senderId === item.id && req.receiverId === user?.id)
                      )}
                      onAddFriend={() => handleAddFriend(item.id)}
                      onAcceptRequest={() => {
                        const request = pendingRequests.find(
                          req => req.senderId === item.id && req.receiverId === user?.id
                        );
                        if (request) handleAcceptRequest(request.id);
                      }}
                      onRejectRequest={() => {
                        const request = pendingRequests.find(
                          req => req.senderId === item.id && req.receiverId === user?.id
                        );
                        if (request) handleRejectRequest(request.id);
                      }}
                    />
                  </Animated.View>
                ))}
              </View>
            ) : (
              <Text style={styles.noResults}>No users found</Text>
            )}
          </View>
        ) : (
          <>
            <Text style={styles.sectionTitle}>My Friends</Text>
            {friends.length > 0 ? (
              <View style={styles.listContent}>
                {friends.map((item, index) => (
                  <Animated.View
                    key={item.id}
                    style={{
                      opacity: fadeAnim,
                      transform: [{ 
                        translateY: fadeAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [30 * (index + 1), 0]
                        })
                      }]
                    }}
                  >
                    <UserCard
                      user={item}
                      isFriend={true}
                      onPress={() => handleRemoveFriend(item.id)}
                    />
                  </Animated.View>
                ))}
              </View>
            ) : (
              <EmptyState
                title="No Friends Yet"
                message="Search for users to add them as friends"
                buttonTitle="Find Friends"
                onButtonPress={() => setSearchQuery('a')}
                showImage={false}
              />
            )}
          </>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: 16,
    paddingTop: 20,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 44,
    color: Colors.white,
    fontSize: 16,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 16,
    color: Colors.white,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  resultsContainer: {
    flex: 1,
  },
  resultsTitle: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 16,
    color: Colors.white,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  listContent: {
    flex: 1,
  },
  noResults: {
    color: Colors.textLight,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
});