import React, { useRef, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated, 
  Platform,
  TextInput,
  KeyboardAvoidingView,
  Alert
} from 'react-native';
import { Image } from 'expo-image';
import { MessageCircle, Heart, Send, MoreHorizontal } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { Post, User } from '@/types';
import { formatTimestamp } from '@/utils/time';
import * as Haptics from 'expo-haptics';

type PostCardProps = {
  post: Post;
  user: User;
  onCommentPress?: () => void;
};

export default function PostCard({ post, user, onCommentPress }: PostCardProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const [liked, setLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState<{text: string, username: string}[]>([]);
  
  const handleLikePress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    
    setLiked(!liked);
    
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };
  
  const handleCommentPress = () => {
    setShowComments(!showComments);
  };
  
  const handleSubmitComment = () => {
    if (comment.trim()) {
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      
      setComments([...comments, {text: comment, username: 'You'}]);
      setComment('');
    }
  };
  
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    
    return `${hours}:${formattedMinutes} ${ampm}`;
  };
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={user.profileImage || 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=100&auto=format&fit=crop'}
          style={styles.avatar}
          contentFit="cover"
          transition={300}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.timestamp}>{formatTime(post.timestamp)}</Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <MoreHorizontal size={20} color={Colors.white} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.imageContainer}>
        <Image
          source={post.imageUrl || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop'}
          style={styles.image}
          contentFit="cover"
          transition={300}
        />
      </View>
      
      {post.caption && (
        <View style={styles.captionContainer}>
          <Text style={styles.caption}>{post.caption}</Text>
        </View>
      )}
      
      {post.location && (
        <View style={styles.locationContainer}>
          <Text style={styles.location}>
            {post.mealType.charAt(0).toUpperCase() + post.mealType.slice(1)} from {post.location}
          </Text>
        </View>
      )}
      
      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={handleLikePress}
          activeOpacity={0.7}
        >
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Heart 
              size={22} 
              color={liked ? Colors.secondary : Colors.white} 
              fill={liked ? Colors.secondary : 'none'} 
            />
          </Animated.View>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={handleCommentPress}
          activeOpacity={0.7}
        >
          <MessageCircle size={22} color={Colors.white} />
        </TouchableOpacity>
      </View>
      
      {showComments && (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={100}
          style={styles.commentsContainer}
        >
          {comments.length > 0 ? (
            <View style={styles.commentsList}>
              {comments.map((item, index) => (
                <View key={index} style={styles.commentItem}>
                  <Text style={styles.commentUsername}>{item.username}</Text>
                  <Text style={styles.commentText}>{item.text}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.noCommentsText}>Add a comment...</Text>
          )}
          
          <View style={styles.commentInputContainer}>
            <TextInput
              style={styles.commentInput}
              placeholder="Add a comment..."
              placeholderTextColor={Colors.textLight}
              value={comment}
              onChangeText={setComment}
              multiline
            />
            <TouchableOpacity 
              style={styles.sendButton}
              onPress={handleSubmitComment}
              disabled={!comment.trim()}
            >
              <Send size={20} color={comment.trim() ? Colors.primary : Colors.textLight} />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.postBackground,
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.white,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  timestamp: {
    fontSize: 12,
    color: Colors.textLight,
    marginTop: 2,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  moreButton: {
    padding: 4,
  },
  imageContainer: {
    width: '100%',
    height: 400,
    marginBottom: 8,
  },
  image: {
    flex: 1,
  },
  captionContainer: {
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  caption: {
    fontSize: 14,
    color: Colors.white,
    lineHeight: 20,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  locationContainer: {
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  location: {
    fontSize: 12,
    color: Colors.textLight,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionButton: {
    marginRight: 16,
    padding: 4,
  },
  commentsContainer: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  commentsList: {
    marginBottom: 12,
  },
  commentItem: {
    marginBottom: 8,
  },
  commentUsername: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 2,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica-Bold' : 'sans-serif-medium',
  },
  commentText: {
    fontSize: 13,
    color: Colors.white,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  noCommentsText: {
    fontSize: 13,
    color: Colors.textLight,
    marginBottom: 12,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 20,
    paddingHorizontal: 12,
  },
  commentInput: {
    flex: 1,
    color: Colors.white,
    paddingVertical: 8,
    fontSize: 13,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  sendButton: {
    padding: 8,
  },
});