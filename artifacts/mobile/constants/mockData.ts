export type User = {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  followers: number;
  following: number;
  treks: number;
  badges: Badge[];
  verified: boolean;
};

export type Badge = {
  id: string;
  name: string;
  icon: string;
  color: string;
};

export type Story = {
  id: string;
  userId: string;
  user: User;
  hasViewed: boolean;
};

export type Post = {
  id: string;
  userId: string;
  user: User;
  images: string[];
  caption: string;
  location: string;
  likes: number;
  comments: number;
  timestamp: string;
  liked: boolean;
  saved: boolean;
  type: 'photo' | 'reel';
};

export type Trek = {
  id: string;
  name: string;
  destination: string;
  coverImage: string;
  startDate: string;
  endDate: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Expert';
  participants: number;
  maxParticipants: number;
  organizer: User;
  description: string;
  distance: string;
  elevation: string;
  tags: string[];
  joined: boolean;
  rating: number;
};

export type ChatRoom = {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  isGroup: boolean;
  members: number;
  isTrek: boolean;
};

export type Message = {
  id: string;
  chatId: string;
  userId: string;
  user: User;
  text: string;
  timestamp: string;
  isMine: boolean;
};

export type GearItem = {
  id: string;
  name: string;
  category: string;
  pricePerDay: number;
  rating: number;
  reviews: number;
  owner: User;
  available: boolean;
  image: string;
};

export type Expense = {
  id: string;
  trekId: string;
  description: string;
  amount: number;
  paidBy: string;
  paidByUser: User;
  splitAmong: string[];
  timestamp: string;
};

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    username: 'priya.treks',
    avatar: 'https://i.pravatar.cc/150?img=47',
    bio: 'Adventure seeker | 28 peaks conquered | Himalayas lover 🏔',
    location: 'Manali, India',
    followers: 12400,
    following: 893,
    treks: 28,
    verified: true,
    badges: [
      { id: 'b1', name: 'Peak Bagger', icon: 'trophy', color: '#F59E0B' },
      { id: 'b2', name: 'Trail Blazer', icon: 'flash', color: '#10B981' },
      { id: 'b3', name: 'Snow Walker', icon: 'snow', color: '#60A5FA' },
    ],
  },
  {
    id: '2',
    name: 'Arjun Mehta',
    username: 'arjun_explorer',
    avatar: 'https://i.pravatar.cc/150?img=11',
    bio: 'High altitude photographer | Documenting trails across Asia',
    location: 'Leh, Ladakh',
    followers: 8900,
    following: 456,
    treks: 45,
    verified: false,
    badges: [
      { id: 'b4', name: 'Photo Pro', icon: 'camera', color: '#8B5CF6' },
      { id: 'b5', name: 'Altitude King', icon: 'trending-up', color: '#EF4444' },
    ],
  },
  {
    id: '3',
    name: 'Kavya Reddy',
    username: 'kavya_outdoors',
    avatar: 'https://i.pravatar.cc/150?img=41',
    bio: 'Solo trekker | Wildlife enthusiast | Leave no trace',
    location: 'Coorg, Karnataka',
    followers: 5600,
    following: 712,
    treks: 17,
    verified: false,
    badges: [
      { id: 'b6', name: 'Solo Star', icon: 'star', color: '#F59E0B' },
    ],
  },
  {
    id: '4',
    name: 'Rohan Nair',
    username: 'rohan_peaks',
    avatar: 'https://i.pravatar.cc/150?img=15',
    bio: 'Mountaineer | Rescue volunteer | Safety first',
    location: 'Rishikesh, Uttarakhand',
    followers: 3400,
    following: 290,
    treks: 62,
    verified: true,
    badges: [
      { id: 'b7', name: 'Safety Pro', icon: 'shield-checkmark', color: '#2D9B6F' },
      { id: 'b8', name: 'Guide Elite', icon: 'ribbon', color: '#F59E0B' },
    ],
  },
  {
    id: '5',
    name: 'Sneha Patel',
    username: 'sneha_wanders',
    avatar: 'https://i.pravatar.cc/150?img=43',
    bio: 'Travel blogger | 30 countries | Western Ghats obsessed',
    location: 'Mumbai, India',
    followers: 22000,
    following: 1200,
    treks: 34,
    verified: true,
    badges: [
      { id: 'b9', name: 'World Trekker', icon: 'globe', color: '#3B82F6' },
    ],
  },
  {
    id: 'me',
    name: 'Alex Rivers',
    username: 'alex_adventures',
    avatar: 'https://i.pravatar.cc/150?img=33',
    bio: 'Amateur trekker | Nature photographer | Always exploring',
    location: 'Bengaluru, India',
    followers: 1240,
    following: 380,
    treks: 8,
    verified: false,
    badges: [
      { id: 'b10', name: 'Explorer', icon: 'compass', color: '#2D9B6F' },
    ],
  },
];

export const MOCK_STORIES: Story[] = [
  { id: 's1', userId: '1', user: MOCK_USERS[0], hasViewed: false },
  { id: 's2', userId: '2', user: MOCK_USERS[1], hasViewed: false },
  { id: 's3', userId: '3', user: MOCK_USERS[2], hasViewed: true },
  { id: 's4', userId: '4', user: MOCK_USERS[3], hasViewed: false },
  { id: 's5', userId: '5', user: MOCK_USERS[4], hasViewed: true },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: '1',
    user: MOCK_USERS[0],
    images: ['https://images.unsplash.com/photo-1551632811-561732d1e306?w=800'],
    caption: 'Day 3 on Kedarkantha peak — the views from the summit at 12,500 ft are absolutely breathtaking! Every step of the climb was worth it. The snow-capped Himalayas stretching endlessly into the horizon. #Kedarkantha #Trekking #Himalayas',
    location: 'Kedarkantha, Uttarakhand',
    likes: 2847,
    comments: 143,
    timestamp: '2h ago',
    liked: false,
    saved: false,
    type: 'photo',
  },
  {
    id: 'p2',
    userId: '2',
    user: MOCK_USERS[1],
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'],
    caption: 'Sunrise at Stok Kangri base camp. Shot this at 4 AM before summit push. The silence was deafening, only broken by the crunch of snow underfoot. #Photography #Ladakh #SunriseShots',
    location: 'Stok Kangri, Ladakh',
    likes: 5123,
    comments: 267,
    timestamp: '5h ago',
    liked: true,
    saved: true,
    type: 'photo',
  },
  {
    id: 'p3',
    userId: '3',
    user: MOCK_USERS[2],
    images: ['https://images.unsplash.com/photo-1527489377706-5bf97e608852?w=800'],
    caption: 'Solo trail through Kudremukh today. Spotted a Malabar giant squirrel and a family of deer! The Western Ghats are so alive this season 🌿 #SoloTrek #WildlifePhotography',
    location: 'Kudremukh, Karnataka',
    likes: 1456,
    comments: 89,
    timestamp: '8h ago',
    liked: false,
    saved: false,
    type: 'photo',
  },
  {
    id: 'p4',
    userId: '4',
    user: MOCK_USERS[3],
    images: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800'],
    caption: 'Completed the Valley of Flowers traverse today with 12 amazing souls. This place is sacred. Reminder: always register with forest dept before entering. #ValleyOfFlowers #SafeTrekking',
    location: 'Valley of Flowers, Uttarakhand',
    likes: 3901,
    comments: 198,
    timestamp: '1d ago',
    liked: true,
    saved: false,
    type: 'photo',
  },
  {
    id: 'p5',
    userId: '5',
    user: MOCK_USERS[4],
    images: ['https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=800'],
    caption: 'Hampta Pass crossing done! 14,009 ft and I am absolutely done. But also absolutely alive. What a journey. The transition from green Kullu to barren Lahaul is just magical.',
    location: 'Hampta Pass, Himachal Pradesh',
    likes: 6720,
    comments: 412,
    timestamp: '2d ago',
    liked: false,
    saved: true,
    type: 'photo',
  },
];

export const MOCK_TREKS: Trek[] = [
  {
    id: 't1',
    name: 'Roopkund Skeleton Lake',
    destination: 'Uttarakhand, India',
    coverImage: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800',
    startDate: 'Aug 15',
    endDate: 'Aug 22',
    difficulty: 'Hard',
    participants: 8,
    maxParticipants: 12,
    organizer: MOCK_USERS[0],
    description: 'A mystical high-altitude trek to the famous skeleton lake at 16,499 ft. Experience breathtaking meadows, glaciers, and one of India\'s greatest trekking mysteries.',
    distance: '53 km',
    elevation: '16,499 ft',
    tags: ['Snow', 'High Altitude', 'Camping', 'Mystery'],
    joined: false,
    rating: 4.8,
  },
  {
    id: 't2',
    name: 'Kashmir Great Lakes',
    destination: 'Kashmir, India',
    coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    startDate: 'Sep 3',
    endDate: 'Sep 10',
    difficulty: 'Moderate',
    participants: 12,
    maxParticipants: 15,
    organizer: MOCK_USERS[3],
    description: 'A spectacular traverse through 7 pristine alpine lakes nestled in the Himalayas. One of the most beautiful treks in India.',
    distance: '70 km',
    elevation: '13,780 ft',
    tags: ['Lakes', 'Camping', 'Photography', 'Wildlife'],
    joined: true,
    rating: 4.9,
  },
  {
    id: 't3',
    name: 'Chadar Frozen River',
    destination: 'Zanskar, Ladakh',
    coverImage: 'https://images.unsplash.com/photo-1527489377706-5bf97e608852?w=800',
    startDate: 'Jan 20',
    endDate: 'Jan 27',
    difficulty: 'Expert',
    participants: 6,
    maxParticipants: 10,
    organizer: MOCK_USERS[1],
    description: 'Walk on the frozen Zanskar river in sub-zero temperatures. One of the world\'s most extreme and thrilling winter treks.',
    distance: '105 km',
    elevation: '10,285 ft',
    tags: ['Winter', 'Extreme', 'Ice', 'Unique'],
    joined: false,
    rating: 4.7,
  },
  {
    id: 't4',
    name: 'Hampta Pass',
    destination: 'Himachal Pradesh, India',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
    startDate: 'Jul 10',
    endDate: 'Jul 14',
    difficulty: 'Moderate',
    participants: 14,
    maxParticipants: 20,
    organizer: MOCK_USERS[4],
    description: 'Cross the dramatic Hampta Pass connecting the lush Kullu valley to the stark Lahaul-Spiti desert. A trek of dramatic contrasts.',
    distance: '35 km',
    elevation: '14,009 ft',
    tags: ['Pass', 'Green', 'Desert', 'Quick'],
    joined: false,
    rating: 4.6,
  },
];

export const MOCK_CHATS: ChatRoom[] = [
  {
    id: 'c1',
    name: 'Roopkund Trek 2025',
    avatar: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400',
    lastMessage: 'Priya: Everyone pack extra layers!',
    timestamp: '2m',
    unread: 5,
    isGroup: true,
    members: 8,
    isTrek: true,
  },
  {
    id: 'c2',
    name: 'Priya Sharma',
    avatar: 'https://i.pravatar.cc/150?img=47',
    lastMessage: 'Are you joining the Kashmir trek?',
    timestamp: '15m',
    unread: 1,
    isGroup: false,
    members: 2,
    isTrek: false,
  },
  {
    id: 'c3',
    name: 'Kashmir Great Lakes Gang',
    avatar: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    lastMessage: 'Rohan: Train tickets booked ✓',
    timestamp: '1h',
    unread: 12,
    isGroup: true,
    members: 12,
    isTrek: true,
  },
  {
    id: 'c4',
    name: 'Arjun Mehta',
    avatar: 'https://i.pravatar.cc/150?img=11',
    lastMessage: 'Check out these shots from today!',
    timestamp: '3h',
    unread: 0,
    isGroup: false,
    members: 2,
    isTrek: false,
  },
  {
    id: 'c5',
    name: 'Trekking Buddies India',
    avatar: 'https://i.pravatar.cc/150?img=43',
    lastMessage: 'Sneha: Anyone doing Chadar this winter?',
    timestamp: '6h',
    unread: 0,
    isGroup: true,
    members: 247,
    isTrek: false,
  },
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: 'm1',
    chatId: 'c1',
    userId: '1',
    user: MOCK_USERS[0],
    text: 'Hey team! Roopkund trek is in 2 weeks. Please make sure you have all your gear ready.',
    timestamp: '10:30 AM',
    isMine: false,
  },
  {
    id: 'm2',
    chatId: 'c1',
    userId: 'me',
    user: MOCK_USERS[5],
    text: 'All set! Just got my new sleeping bag. -20°C rated!',
    timestamp: '10:32 AM',
    isMine: true,
  },
  {
    id: 'm3',
    chatId: 'c1',
    userId: '4',
    user: MOCK_USERS[3],
    text: 'Quick reminder to everyone: acclimatization is key. We start at Loharjung at 7,700 ft, so take it slow the first day.',
    timestamp: '10:45 AM',
    isMine: false,
  },
  {
    id: 'm4',
    chatId: 'c1',
    userId: '2',
    user: MOCK_USERS[1],
    text: 'Will be bringing the emergency kit. What about food supplies?',
    timestamp: '11:00 AM',
    isMine: false,
  },
  {
    id: 'm5',
    chatId: 'c1',
    userId: '1',
    user: MOCK_USERS[0],
    text: 'Everyone pack extra layers! Weather forecast shows snow on summit day.',
    timestamp: '11:15 AM',
    isMine: false,
  },
];

export const MOCK_GEAR: GearItem[] = [
  {
    id: 'g1',
    name: 'Osprey Atmos 65 Backpack',
    category: 'Backpacks',
    pricePerDay: 150,
    rating: 4.9,
    reviews: 48,
    owner: MOCK_USERS[0],
    available: true,
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400',
  },
  {
    id: 'g2',
    name: 'North Face Tent 2P',
    category: 'Camping',
    pricePerDay: 250,
    rating: 4.7,
    reviews: 32,
    owner: MOCK_USERS[3],
    available: true,
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400',
  },
  {
    id: 'g3',
    name: 'Garmin GPS inReach',
    category: 'Navigation',
    pricePerDay: 200,
    rating: 4.8,
    reviews: 21,
    owner: MOCK_USERS[1],
    available: false,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400',
  },
  {
    id: 'g4',
    name: 'Mammut Winter Jacket',
    category: 'Clothing',
    pricePerDay: 180,
    rating: 4.6,
    reviews: 67,
    owner: MOCK_USERS[2],
    available: true,
    image: 'https://images.unsplash.com/photo-1544966503-7cc5e0a8bf8b?w=400',
  },
];

export const MOCK_EXPENSES: Expense[] = [
  {
    id: 'e1',
    trekId: 't1',
    description: 'Permits & Fees',
    amount: 2800,
    paidBy: '1',
    paidByUser: MOCK_USERS[0],
    splitAmong: ['1', '2', 'me', '4'],
    timestamp: '2d ago',
  },
  {
    id: 'e2',
    trekId: 't1',
    description: 'Camp food supplies',
    amount: 4500,
    paidBy: 'me',
    paidByUser: MOCK_USERS[5],
    splitAmong: ['1', '2', 'me', '4'],
    timestamp: '1d ago',
  },
  {
    id: 'e3',
    trekId: 't1',
    description: 'Porter charges',
    amount: 6000,
    paidBy: '4',
    paidByUser: MOCK_USERS[3],
    splitAmong: ['1', '2', 'me', '4'],
    timestamp: '5h ago',
  },
];

export const NEARBY_TREKKERS = [
  { id: 'n1', user: MOCK_USERS[1], distance: '2.3 km', status: 'On Manali-Leh highway' },
  { id: 'n2', user: MOCK_USERS[3], distance: '4.7 km', status: 'At Rohtang Pass' },
  { id: 'n3', user: MOCK_USERS[2], distance: '8.1 km', status: 'Trekking towards Solang' },
];
