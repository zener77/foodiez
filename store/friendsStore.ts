import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FriendRequest, User } from '@/types';
import { mockFriendRequests } from '@/mocks/friendRequests';
import { mockUsers } from '@/mocks/users';
import { useAuthStore } from './authStore';

interface FriendsState {
  friendRequests: FriendRequest[];
  isLoading: boolean;
  error: string | null;
  fetchFriendRequests: () => Promise<void>;
  sendFriendRequest: (receiverId: string) => Promise<void>;
  acceptFriendRequest: (requestId: string) => Promise<void>;
  rejectFriendRequest: (requestId: string) => Promise<void>;
  removeFriend: (friendId: string) => Promise<void>;
  getPendingRequests: () => FriendRequest[];
  getFriends: () => User[];
  searchUsers: (query: string) => User[];
}

export const useFriendsStore = create<FriendsState>()(
  persist(
    (set, get) => ({
      friendRequests: mockFriendRequests,
      isLoading: false,
      error: null,
      
      fetchFriendRequests: async () => {
        set({ isLoading: true, error: null });
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // In a real app, we would fetch friend requests from an API
          set({ friendRequests: mockFriendRequests, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to fetch friend requests', 
            isLoading: false 
          });
        }
      },
      
      sendFriendRequest: async (receiverId) => {
        set({ isLoading: true, error: null });
        
        try {
          const currentUser = useAuthStore.getState().user;
          
          if (!currentUser) {
            throw new Error('You must be logged in to send a friend request');
          }
          
          // Check if request already exists
          const existingRequest = get().friendRequests.find(
            req => 
              (req.senderId === currentUser.id && req.receiverId === receiverId) ||
              (req.senderId === receiverId && req.receiverId === currentUser.id)
          );
          
          if (existingRequest) {
            throw new Error('Friend request already exists');
          }
          
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          const newRequest: FriendRequest = {
            id: `req-${Date.now()}`,
            senderId: currentUser.id,
            receiverId,
            status: 'pending',
            timestamp: Date.now(),
          };
          
          set(state => ({
            friendRequests: [...state.friendRequests, newRequest],
            isLoading: false,
          }));
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to send friend request', 
            isLoading: false 
          });
        }
      },
      
      acceptFriendRequest: async (requestId) => {
        set({ isLoading: true, error: null });
        
        try {
          const currentUser = useAuthStore.getState().user;
          
          if (!currentUser) {
            throw new Error('You must be logged in to accept a friend request');
          }
          
          // Find the request
          const request = get().friendRequests.find(req => req.id === requestId);
          
          if (!request) {
            throw new Error('Friend request not found');
          }
          
          if (request.receiverId !== currentUser.id) {
            throw new Error('You can only accept requests sent to you');
          }
          
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Update the request status
          set(state => ({
            friendRequests: state.friendRequests.map(req => 
              req.id === requestId ? { ...req, status: 'accepted' } : req
            ),
            isLoading: false,
          }));
          
          // Update user's friends list
          const updatedFriendIds = [...currentUser.friendIds, request.senderId];
          useAuthStore.getState().updateUser({ friendIds: updatedFriendIds });
          
          // Also update the sender's friend list (in a real app, this would be done on the server)
          const sender = mockUsers.find(u => u.id === request.senderId);
          if (sender) {
            const senderIndex = mockUsers.findIndex(u => u.id === request.senderId);
            if (senderIndex !== -1) {
              mockUsers[senderIndex] = {
                ...sender,
                friendIds: [...sender.friendIds, currentUser.id]
              };
            }
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to accept friend request', 
            isLoading: false 
          });
        }
      },
      
      rejectFriendRequest: async (requestId) => {
        set({ isLoading: true, error: null });
        
        try {
          const currentUser = useAuthStore.getState().user;
          
          if (!currentUser) {
            throw new Error('You must be logged in to reject a friend request');
          }
          
          // Find the request
          const request = get().friendRequests.find(req => req.id === requestId);
          
          if (!request) {
            throw new Error('Friend request not found');
          }
          
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 500));
          
          // Update the request status
          set(state => ({
            friendRequests: state.friendRequests.map(req => 
              req.id === requestId ? { ...req, status: 'rejected' } : req
            ),
            isLoading: false,
          }));
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to reject friend request', 
            isLoading: false 
          });
        }
      },
      
      removeFriend: async (friendId) => {
        set({ isLoading: true, error: null });
        
        try {
          const currentUser = useAuthStore.getState().user;
          
          if (!currentUser) {
            throw new Error('You must be logged in to remove a friend');
          }
          
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Update user's friends list
          const updatedFriendIds = currentUser.friendIds.filter(id => id !== friendId);
          useAuthStore.getState().updateUser({ friendIds: updatedFriendIds });
          
          // Also update the friend's friend list (in a real app, this would be done on the server)
          const friend = mockUsers.find(u => u.id === friendId);
          if (friend) {
            const friendIndex = mockUsers.findIndex(u => u.id === friendId);
            if (friendIndex !== -1) {
              mockUsers[friendIndex] = {
                ...friend,
                friendIds: friend.friendIds.filter(id => id !== currentUser.id)
              };
            }
          }
          
          set({ isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to remove friend', 
            isLoading: false 
          });
        }
      },
      
      getPendingRequests: () => {
        const currentUser = useAuthStore.getState().user;
        
        if (!currentUser) {
          return [];
        }
        
        return get().friendRequests.filter(
          req => req.receiverId === currentUser.id && req.status === 'pending'
        );
      },
      
      getFriends: () => {
        const currentUser = useAuthStore.getState().user;
        
        if (!currentUser) {
          return [];
        }
        
        return mockUsers.filter(user => 
          currentUser.friendIds.includes(user.id)
        );
      },
      
      searchUsers: (query) => {
        const currentUser = useAuthStore.getState().user;
        
        if (!currentUser || !query.trim()) {
          return [];
        }
        
        const lowerQuery = query.toLowerCase();
        
        return mockUsers.filter(user => 
          user.id !== currentUser.id && 
          (user.name.toLowerCase().includes(lowerQuery) || 
           user.email.toLowerCase().includes(lowerQuery))
        );
      },
    }),
    {
      name: 'foodiez-friends-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);