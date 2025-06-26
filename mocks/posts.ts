import { Post } from '@/types';

export const mockPosts: Post[] = [
  {
    id: '1',
    userId: '1',
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop',
    caption: 'Highly recommend. 10/10.',
    timestamp: Date.now() - 3600000, // 1 hour ago
    mealType: 'breakfast',
    location: 'Yava',
  },
  {
    id: '2',
    userId: '2',
    imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1000&auto=format&fit=crop',
    caption: 'Best sandwich ever!',
    timestamp: Date.now() - 7200000, // 2 hours ago
    mealType: 'lunch',
    location: "Houston's",
  },
  {
    id: '3',
    userId: '3',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop',
    caption: 'Pizza night with friends',
    timestamp: Date.now() - 86400000, // 1 day ago
    mealType: 'dinner',
  },
  {
    id: '4',
    userId: '4',
    imageUrl: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?q=80&w=1000&auto=format&fit=crop',
    caption: 'Healthy breakfast to start the day!',
    timestamp: Date.now() - 172800000, // 2 days ago
    mealType: 'breakfast',
    location: 'Home',
  },
  {
    id: '5',
    userId: '5',
    imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1000&auto=format&fit=crop',
    caption: 'Fresh salad for lunch',
    timestamp: Date.now() - 259200000, // 3 days ago
    mealType: 'lunch',
    location: 'Sweetgreen',
  },
];