import { FriendRequest } from '@/types';

export const mockFriendRequests: FriendRequest[] = [
  {
    id: '1',
    senderId: '3',
    receiverId: '2',
    status: 'pending',
    timestamp: Date.now() - 86400000, // 1 day ago
  },
];