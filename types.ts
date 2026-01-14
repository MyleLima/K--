
export enum UserRole {
  BUYER = 'BUYER',
  AFFILIATE = 'AFFILIATE',
  GUEST = 'GUEST'
}

// Added Product interface to support product listings throughout the app
export interface Product {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  affiliateUrl: string;
  affiliateId: string;
  category: string;
}

// Added AffiliateProfile interface used for mock data and public profiles
export interface AffiliateProfile {
  id: string;
  name: string;
  handle: string;
  bio: string;
  avatarUrl: string;
  metrics: {
    views: number;
    likes: number;
    clicks: number;
    estimatedEarnings: string;
  };
}

export interface User {
  id: string;
  name: string;
  handle: string;
  password?: string;
  bio: string;
  avatarUrl: string;
  role: UserRole;
  metrics?: {
    views: number;
    likes: number;
    clicks: number;
    estimatedEarnings: string;
  };
}

export interface AppState {
  currentUser: User | null;
  likedProductIds: string[];
  savedProductIds: string[];
  followingAffiliateIds: string[];
}
