import React, { useEffect, useState } from 'react';
import { 
  View, 
  StyleSheet, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  RefreshControl,
  Dimensions,
  Platform,
  Animated,
  Modal,
} from 'react-native';
import { Image } from 'expo-image';
import { Grid, List, Share2, X } from 'lucide-react-native';
import { useAuthStore } from '@/store/authStore';
import { usePostsStore } from '@/store/postsStore';
import { useFriendsStore } from '@/store/friendsStore';
import { Post } from '@/types';
import Colors from '@/constants/colors';
import EmptyState from '@/components/EmptyState';
import PostCard from '@/components/PostCard';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - 48) / 2; // Account for padding and gap

type ListItem = 
  | { type: 'header' }
  | { type: 'post'; post: Post }
  | { type: 'empty' };

export default function ProfileScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [showPostModal, setShowPostModal] = useState(false);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  
  const user = useAuthStore((state) => state.user);
  const { getUserPosts, fetchPosts } = usePostsStore();
  const { getFriends } = useFriendsStore();
  
  const userPosts = user ? getUserPosts(user.id) : [];
  const friends = getFriends();
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchPosts();
    setRefreshing(false);
  };
  
  const handleCameraPress = () => {
    router.push('/camera');
  };
  
  const handleEditProfile = () => {
    router.push('/edit-profile');
  };
  
  const handlePostPress = (post: Post) => {
    setSelectedPost(post);
    setShowPostModal(true);
  };
  
  const closePostModal = () => {
    setShowPostModal(false);
    setSelectedPost(null);
  };
  
  const renderGridItem = ({ item, index }: { item: Post; index: number }) => {
    const postIndex = Math.floor((index - 1) / 2);
    const isLeft = (index - 1) % 2 === 0;
    
    return (
      <Animated.View 
        style={[
          styles.gridItem,
          {
            marginLeft: isLeft ? 0 : 8,
            marginRight: isLeft ? 8 : 0,
            opacity: fadeAnim,
            transform: [{ 
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [50, 0]
              })
            }]
          }
        ]}
      >
        <TouchableOpacity onPress={() => handlePostPress(item)}>
          <Image
            source={item.imageUrl}
            style={styles.gridImage}
            contentFit="cover"
            transition={300}
          />
          <View style={styles.mealTypeTag}>
            <Text style={styles.mealTypeText}>
              {item.mealType.charAt(0).toUpperCase() + item.mealType.slice(1)}
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };
  
  const renderListItem = ({ item }: { item: Post }) => (
    <Animated.View 
      style={[
        styles.listItem,
        {
          opacity: fadeAnim,
          transform: [{ 
            translateY: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [50, 0]
            })
          }]
        }
      ]}
    >
      <TouchableOpacity onPress={() => handlePostPress(item)}>
        <Image
          source={item.imageUrl}
          style={styles.listImage}
          contentFit="cover"
          transition={300}
        />
        <View style={styles.listItemContent}>
          <Text style={styles.listCaption}>{item.caption}</Text>
          <Text style={styles.listMealType}>
            {item.mealType.charAt(0).toUpperCase() + item.mealType.slice(1)}
          </Text>
          <Text style={styles.listTimestamp}>
            {formatTime(new Date(item.timestamp))}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
  
  const formatTime = (date: Date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    
    return `${hours}:${formattedMinutes} ${ampm}`;
  };
  
  if (!user) {
    return null;
  }

  // Create the data array with proper typing
  const listData: ListItem[] = [
    { type: 'header' },
    ...(userPosts.length === 0 
      ? [{ type: 'empty' } as ListItem]
      : userPosts.map(post => ({ type: 'post', post } as ListItem))
    )
  ];
  
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#000000', '#1E0033', '#2D004D']}
        style={StyleSheet.absoluteFill}
      />
      <FlatList
        data={listData}
        renderItem={({ item, index }) => {
          if (item.type === 'header') {
            return (
              <View style={styles.profileHeader}>
                <View style={styles.profileImageContainer}>
                  <Image
                    source={user.profileImage || "https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=1000&auto=format&fit=crop"}
                    style={styles.profileImage}
                    contentFit="cover"
                    transition={300}
                  />
                  <View style={styles.streakBadge}>
                    <Text style={styles.streakText}>🔥 {userPosts.length}</Text>
                  </View>
                </View>
                
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userLocation}>Foodie</Text>
                
                <TouchableOpacity 
                  style={styles.addLocationButton}
                  onPress={handleEditProfile}
                >
                  <Text style={styles.addLocationText}>+ Add location</Text>
                </TouchableOpacity>
                
                <View style={styles.statsContainer}>
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>{userPosts.length}</Text>
                    <Text style={styles.statLabel}>Posts</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>{friends.length}</Text>
                    <Text style={styles.statLabel}>Friends</Text>
                  </View>
                </View>
                
                <TouchableOpacity style={styles.shareProfileButton}>
                  <Share2 size={18} color="#FFFFFF" style={styles.shareIcon} />
                  <Text style={styles.shareProfileText}>Share Profile</Text>
                </TouchableOpacity>
                
                <Text style={styles.privacyText}>
                  Your food posts are private unless shared with friends
                </Text>
                
                {userPosts.length > 0 && (
                  <View style={styles.viewToggle}>
                    <TouchableOpacity 
                      style={[
                        styles.toggleButton, 
                        viewMode === 'grid' && styles.activeToggle
                      ]}
                      onPress={() => setViewMode('grid')}
                    >
                      <Grid 
                        size={20} 
                        color={viewMode === 'grid' ? Colors.primary : "#FFFFFF"} 
                      />
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[
                        styles.toggleButton, 
                        viewMode === 'list' && styles.activeToggle
                      ]}
                      onPress={() => setViewMode('list')}
                    >
                      <List 
                        size={20} 
                        color={viewMode === 'list' ? Colors.primary : "#FFFFFF"} 
                      />
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          }
          
          if (item.type === 'empty') {
            return (
              <View style={styles.emptyStateContainer}>
                <EmptyState
                  title="No Posts Yet"
                  message="Start sharing your food journey by taking your first photo!"
                  buttonTitle="Take a Photo"
                  onButtonPress={handleCameraPress}
                  imageUrl="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop"
                />
              </View>
            );
          }
          
          // item.type === 'post' - TypeScript now knows this has a post property
          if (item.type === 'post') {
            return viewMode === 'grid' ? 
              renderGridItem({ item: item.post, index }) :
              renderListItem({ item: item.post });
          }
          
          return null;
        }}
        keyExtractor={(item, index) => 
          item.type === 'header' ? 'header' : 
          item.type === 'empty' ? 'empty' :
          `post-${item.post.id}`
        }
        numColumns={viewMode === 'grid' ? 2 : 1}
        key={viewMode}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
        columnWrapperStyle={viewMode === 'grid' ? styles.gridRow : undefined}
      />
      
      {/* Post Detail Modal */}
      <Modal
        visible={showPostModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={closePostModal}
      >
        <LinearGradient
          colors={[Colors.gradientStart, Colors.gradientMiddle, Colors.gradientEnd]}
          style={styles.modalContainer}
        >
          <View style={styles.modalHeader}>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={closePostModal}
            >
              <X size={24} color={Colors.white} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Post</Text>
            <View style={styles.placeholder} />
          </View>
          
          {selectedPost && user && (
            <View style={styles.modalContent}>
              <PostCard 
                post={selectedPost} 
                user={user}
              />
            </View>
          )}
        </LinearGradient>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 150, // Increased padding to prevent overlap with tab bar
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  streakBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.primary,
    borderRadius: 15,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  streakText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  userLocation: {
    fontSize: 16,
    color: '#AAAAAA',
    marginBottom: 16,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  addLocationButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 24,
  },
  addLocationText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  statsContainer: {
    flexDirection: 'row',
    width: '80%',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  statLabel: {
    fontSize: 16,
    color: '#AAAAAA',
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  shareProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
    width: '80%',
    marginBottom: 16,
  },
  shareIcon: {
    marginRight: 8,
  },
  shareProfileText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  privacyText: {
    color: '#AAAAAA',
    fontSize: 12,
    textAlign: 'center',
    paddingHorizontal: 32,
    marginBottom: 24,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  toggleButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 12,
  },
  activeToggle: {
    backgroundColor: 'rgba(138, 86, 255, 0.3)',
  },
  emptyStateContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  gridRow: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  gridItem: {
    width: ITEM_WIDTH,
    marginBottom: 16,
  },
  gridImage: {
    width: '100%',
    height: ITEM_WIDTH,
    borderRadius: 16,
  },
  mealTypeTag: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(138, 86, 255, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  mealTypeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  listItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    marginBottom: 16,
    marginHorizontal: 16,
    overflow: 'hidden',
  },
  listImage: {
    width: '100%',
    height: 200,
  },
  listItemContent: {
    padding: 16,
  },
  listCaption: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 8,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  listMealType: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  listTimestamp: {
    fontSize: 12,
    color: '#AAAAAA',
    marginTop: 4,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.white,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  placeholder: {
    width: 40,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
});