export type ItemCategory = 
  | 'electronics'
  | 'outdoor'
  | 'tools'
  | 'audio'
  | 'sports'
  | 'events';

export type ItemCondition = 'Like New' | 'Excellent' | 'Good';

export type ItemStatus = 'Available' | 'Reserved' | 'Under Maintenance';

export interface ItemOwner {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  responseTime: string;
  memberSince: string;
  isVerified: boolean;
  location: string;
}

export interface Item {
  id: string;
  title: string;
  description: string;
  category: ItemCategory;
  categoryLabel: string;
  dailyPrice: number;
  weeklyDiscountPct?: number;
  replacementValue: number;
  securityDeposit: number;
  location: {
    neighborhood: string;
    city: string;
    distanceMiles?: number;
    approxCoords?: { lat: number; lng: number };
  };
  condition: ItemCondition;
  status: ItemStatus;
  images: string[];
  owner: ItemOwner;
  featured?: boolean;
  minDays: number;
  maxDays: number;
  includedAccessories: string[];
  rules: string[];
  specs: Record<string, string>;
  createdAt: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  itemId: string;
  itemTitle: string;
  itemImage: string;
  itemCategory: string;
  dailyPrice: number;
  startDate: string;
  endDate: string;
  totalDays: number;
  subtotal: number;
  serviceFee: number;
  deposit: number;
  totalAmount: number;
  status: BookingStatus;
  borrowerId: string;
  borrowerName: string;
  borrowerAvatar: string;
  ownerId: string;
  ownerName: string;
  pickupLocation: string;
  createdAt: string;
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'borrower' | 'lender' | 'admin';
  bio: string;
  location: string;
  phone: string;
  memberSince: string;
  isVerified: boolean;
  rating: number;
  reviewsCount: number;
  earningsToDate: number;
  totalSaved: number;
  activeListingsCount: number;
  completedBookingsCount: number;
}

export interface Dispute {
  id: string;
  bookingId: string;
  itemTitle: string;
  reporterName: string;
  reporterRole: 'borrower' | 'owner';
  accusedName: string;
  reason: string;
  description: string;
  status: 'open' | 'investigating' | 'resolved';
  createdAt: string;
  priority: 'low' | 'medium' | 'high';
}

export interface CategoryInfo {
  id: ItemCategory;
  name: string;
  description: string;
  icon: string;
  itemCount: number;
  popularItem: string;
}

export interface ItemFilterOptions {
  searchQuery: string;
  category: ItemCategory | 'all';
  maxPrice: number;
  condition: ItemCondition | 'all';
  availability: 'all' | 'available_only';
  sortBy: 'recommended' | 'price_low' | 'price_high' | 'rating' | 'newest';
}
