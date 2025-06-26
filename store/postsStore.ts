import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Post } from '@/types';
import { mockPosts } from '@/mocks/posts';
import { getMealType } from '@/utils/time';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

interface PostsState {
  posts: Post[];
  isLoading: boolean;
  error: string | null;
  fetchPosts: () => Promise<void>;
  addPost: (post: Omit<Post, 'id' | 'timestamp' | 'mealType'>) => Promise<void>;
  editPost: (postId: string, updates: Partial<Pick<Post, 'caption' | 'location'>>) => Promise<void>;
  deletePost: (postId: string) => Promise<void>;
  getUserPosts: (userId: string) => Post[];
  getFriendsPosts: (friendIds: string[]) => Post[];
}

export const usePostsStore = create<PostsState>()(
  persist(
    (set, get) => ({
      posts: mockPosts,
      isLoading: false,
      error: null,
      
      fetchPosts: async () => {
        set({ isLoading: true, error: null });
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // In a real app, we would fetch posts from an API
          // For now, we'll keep the existing posts
          set(state => ({ 
            posts: state.posts,
            isLoading: false 
          }));
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to fetch posts', 
            isLoading: false 
          });
        }
      },
      
      addPost: async (postData) => {
        set({ isLoading: true, error: null });
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          if (Platform.OS !== 'web') {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          }
          
          const newPost: Post = {
            id: `post-${Date.now()}`,
            timestamp: Date.now(),
            mealType: getMealType(),
            ...postData,
          };
          
          set(state => ({
            posts: [newPost, ...state.posts],
            isLoading: false,
          }));
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to add post', 
            isLoading: false 
          });
        }
      },
      
      editPost: async (postId, updates) => {
        set({ isLoading: true, error: null });
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          if (Platform.OS !== 'web') {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          }
          
          set(state => ({
            posts: state.posts.map(post => 
              post.id === postId 
                ? { ...post, ...updates }
                : post
            ),
            isLoading: false,
          }));
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to edit post', 
            isLoading: false 
          });
        }
      },
      
      deletePost: async (postId) => {
        set({ isLoading: true, error: null });
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 500));
          
          if (Platform.OS !== 'web') {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          }
          
          set(state => ({
            posts: state.posts.filter(post => post.id !== postId),
            isLoading: false,
          }));
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to delete post', 
            isLoading: false 
          });
        }
      },
      
      getUserPosts: (userId) => {
        return get().posts.filter(post => post.userId === userId)
          .sort((a, b) => b.timestamp - a.timestamp);
      },
      
      getFriendsPosts: (friendIds) => {
        return get().posts.filter(post => 
          friendIds.includes(post.userId)
        ).sort((a, b) => b.timestamp - a.timestamp);
      },
    }),
    {
      name: 'foodiez-posts-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ posts: state.posts }),
    }
  )
);