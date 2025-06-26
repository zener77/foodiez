import React, { useEffect, useState } from 'react';
import { 
  View, 
  StyleSheet, 
  FlatList, 
  RefreshControl, 
  ActivityIndicator, 
  Text,
  TouchableOpacity,
  Animated,
  Platform,
  Alert
} from 'react-native';
import { useAuthStore } from '@/store/authStore';
import { usePostsStore } from '@/store/postsStore';
import { Post, User } from '@/types';
import Colors from '@/constants/colors';
import PostCard from '@/components/PostCard';
import EmptyState from '@/components/EmptyState';
import { router } from 'expo-router';
import { mockUsers } from '@/mocks/users';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera } from 'lucide-react-native';

export default function FeedScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [feedPosts, setFeedPosts] = useState<Array<{ post: Post; user: User }>>([]);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  
  const user = useAuthStore((state) => state.user);
  const { posts, fetchPosts, isLoading, getUserPosts } = usePostsStore();
  
  const userHasPosted = user ? getUserPosts(user.id).length > 0 : false;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [feedPosts]);
  
  useEffect(() => {
    loadFeed();
  }, [user, posts, userHasPosted]);
  
  const loadFeed = () => {
    if (!user) return;
    
    // Only show friends' posts if user has posted
    if (userHasPosted) {
      // Get posts from friends and self
      const friendIds = [...user.friendIds, user.id];
      const friendsPosts = posts.filter(post => 
        friendIds.includes(post.userId)
      ).sort((a, b) => b.timestamp - a.timestamp);
      
      // Map posts to include user data
      const postsWithUsers = friendsPosts.map(post => {
        const postUser = mockUsers.find(u => u.id === post.userId) || user;
        return { post, user: postUser };
      });
      
      setFeedPosts(postsWithUsers);
    } else {
      // Only show user's own posts if they have any
      const userPosts = posts.filter(post => post.userId === user.id)
        .sort((a, b) => b.timestamp - a.timestamp);
      
      const postsWithUsers = userPosts.map(post => {
        return { post, user };
      });
      
      setFeedPosts(postsWithUsers);
    }
  };
  
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchPosts();
    setRefreshing(false);
  };
  
  const handleCameraPress = () => {
    router.push('/camera');
  };
  
  const renderItem = ({ item, index }: { item: { post: Post; user: User }, index: number }) => (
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
      <PostCard 
        post={item.post} 
        user={item.user} 
      />
    </Animated.View>
  );
  
  if (isLoading && !refreshing) {
    return (
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientMiddle, Colors.gradientEnd]}
        style={styles.loadingContainer}
      >
        <ActivityIndicator size="large" color={Colors.primary} />
      </LinearGradient>
    );
  }
  
  return (
    <LinearGradient
      colors={[Colors.gradientStart, Colors.gradientMiddle, Colors.gradientEnd]}
      style={styles.container}
    >
      {!userHasPosted ? (
        <View style={styles.noPostsContainer}>
          <EmptyState
            title="Share Your First Meal"
            message="Take a photo of your food to see what your friends are eating!"
            buttonTitle="Take a Photo"
            onButtonPress={handleCameraPress}
            imageUrl="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=300&auto=format&fit=crop"
          />
        </View>
      ) : feedPosts.length === 0 ? (
        <View style={styles.noPostsContainer}>
          <EmptyState
            title="No Posts Yet"
            message="Your feed is empty. Add friends or create more posts!"
            buttonTitle="Find Friends"
            onButtonPress={() => router.push('/(tabs)/friends')}
          />
        </View>
      ) : (
        <FlatList
          data={feedPosts}
          renderItem={renderItem}
          keyExtractor={(item) => item.post.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[Colors.primary]}
              tintColor={Colors.primary}
            />
          }
        />
      )}
      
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
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noPostsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60, // Added more padding under the logo
  },
  listContent: {
    padding: 16,
    paddingTop: 60, // Added padding under the logo
    paddingBottom: 120,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 120, // Moved up to avoid tab bar overlap
    right: 20,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
    borderRadius: 30,
  },
  gradientButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});