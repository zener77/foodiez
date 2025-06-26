import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/types';
import { mockUsers } from '@/mocks/users';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, name: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

// Store user credentials for demo purposes
// In a real app, this would be handled securely on a backend
const userCredentials: {[email: string]: string} = {
  'kamran@example.com': 'password123',
  'jaiyen@example.com': 'password123',
  'alex@example.com': 'password123',
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      
      login: async (email, password) => {
        set({ isLoading: true, error: null });
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Check if email exists and password matches
          if (!userCredentials[email]) {
            throw new Error('Invalid email or password');
          }
          
          if (userCredentials[email] !== password) {
            throw new Error('Invalid email or password');
          }
          
          // Find user in mock data
          const user = mockUsers.find(u => u.email === email);
          
          if (!user) {
            throw new Error('User not found');
          }
          
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Login failed', 
            isLoading: false 
          });
        }
      },
      
      signup: async (email, name, password) => {
        set({ isLoading: true, error: null });
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Check if email already exists
          const existingUser = mockUsers.find(u => u.email === email);
          
          if (existingUser) {
            throw new Error('Email already in use');
          }
          
          // Create new user
          const newUser: User = {
            id: `user-${Date.now()}`,
            email,
            name,
            friendIds: [],
          };
          
          // Store credentials for future login
          userCredentials[email] = password;
          
          // Add to mock users (in a real app, this would be done on the backend)
          mockUsers.push(newUser);
          
          set({ user: newUser, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Signup failed', 
            isLoading: false 
          });
        }
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      
      updateUser: (userData) => {
        set(state => {
          if (!state.user) return state;
          
          const updatedUser = { ...state.user, ...userData };
          
          // Update the user in mockUsers array too (for persistence)
          const userIndex = mockUsers.findIndex(u => u.id === state.user?.id);
          if (userIndex !== -1) {
            mockUsers[userIndex] = { ...mockUsers[userIndex], ...userData };
          }
          
          return { user: updatedUser };
        });
      },
    }),
    {
      name: 'foodiez-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);