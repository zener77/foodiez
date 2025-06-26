// Update types with new features
export type User = {
  id: string;
  email: string;
  name: string;
  profileImage?: string;
  friendIds: string[];
};

export type Post = {
  id: string;
  userId: string;
  imageUrl: string;
  caption: string;
  timestamp: number;
  mealType: 'breakfast' | 'lunch' | 'dinner';
  location?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
};

export type FriendRequest = {
  id: string;
  senderId: string;
  receiverId: string;
  status: 'pending' | 'accepted' | 'rejected';
  timestamp: number;
};

export type NotificationSettings = {
  breakfast: boolean;
  lunch: boolean;
  dinner: boolean;
  breakfastTime: string;
  lunchTime: string;
  dinnerTime: string;
};