import React, { createContext, useContext, useState, useEffect } from 'react';
import { Item, Booking, User, Dispute, BookingStatus, ItemCategory } from '../types';
import { INITIAL_ITEMS, INITIAL_BOOKINGS, CURRENT_USER, INITIAL_DISPUTES } from '../data/mockData';

interface AppContextType {
  // Navigation
  currentPath: string;
  navigate: (to: string) => void;
  
  // Items Catalog
  items: Item[];
  addItem: (itemData: Partial<Item>) => void;
  updateItem: (id: string, updates: Partial<Item>) => void;
  deleteItem: (id: string) => void;
  toggleItemStatus: (id: string) => void;
  
  // Bookings
  bookings: Booking[];
  createBooking: (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>) => string;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  
  // Saved / Favorites
  savedItemIds: string[];
  toggleFavorite: (itemId: string) => void;
  isFavorite: (itemId: string) => boolean;
  
  // User Profile & Role Simulation
  currentUser: User;
  activeRole: 'borrower' | 'lender' | 'admin';
  setActiveRole: (role: 'borrower' | 'lender' | 'admin') => void;
  updateUserProfile: (updates: Partial<User>) => void;
  
  // Admin & Disputes
  disputes: Dispute[];
  resolveDispute: (id: string) => void;
  dismissDispute: (id: string) => void;
  
  // Global Toast Feedback
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Sync with browser URL path
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const [items, setItems] = useState<Item[]>(() => {
    const saved = localStorage.getItem('btf_items');
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('btf_bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [savedItemIds, setSavedItemIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('btf_saved_items');
    return saved ? JSON.parse(saved) : ['item-1', 'item-3'];
  });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('btf_user');
    return saved ? JSON.parse(saved) : CURRENT_USER;
  });

  const [activeRole, setActiveRole] = useState<'borrower' | 'lender' | 'admin'>('lender');

  const [disputes, setDisputes] = useState<Dispute[]>(INITIAL_DISPUTES);

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Sync route changes with window history
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to: string) => {
    if (to !== currentPath) {
      window.history.pushState({}, '', to);
      setCurrentPath(to);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const addItem = (itemData: Partial<Item>) => {
    const newItem: Item = {
      id: `item-${Date.now()}`,
      title: itemData.title || 'Untitled Listing',
      description: itemData.description || '',
      category: itemData.category || 'tools',
      categoryLabel: itemData.categoryLabel || 'Tools & Workshop',
      dailyPrice: Number(itemData.dailyPrice) || 25,
      replacementValue: Number(itemData.replacementValue) || 300,
      securityDeposit: Number(itemData.securityDeposit) || 50,
      location: itemData.location || {
        neighborhood: 'Mission District',
        city: 'San Francisco, CA',
        distanceMiles: 1.0,
      },
      condition: itemData.condition || 'Excellent',
      status: 'Available',
      images: itemData.images && itemData.images.length > 0 ? itemData.images : ['/src/assets/images/item_powertool_dewalt_1792440241956.jpg'],
      owner: {
        id: currentUser.id,
        name: currentUser.name,
        avatar: currentUser.avatar,
        rating: 5.0,
        reviewsCount: 1,
        responseTime: 'Within 30 mins',
        memberSince: 'October 2026',
        isVerified: true,
        location: currentUser.location,
      },
      minDays: itemData.minDays || 1,
      maxDays: itemData.maxDays || 14,
      includedAccessories: itemData.includedAccessories || ['Protective case', 'Instruction manual'],
      rules: itemData.rules || ['Return cleaned and in full working condition'],
      specs: itemData.specs || { 'Model Year': '2025' },
      createdAt: new Date().toISOString().split('T')[0],
    };

    const updated = [newItem, ...items];
    setItems(updated);
    localStorage.setItem('btf_items', JSON.stringify(updated));
    showToast(`"${newItem.title}" was published successfully!`);
  };

  const updateItem = (id: string, updates: Partial<Item>) => {
    const updated = items.map((item) => (item.id === id ? { ...item, ...updates } : item));
    setItems(updated);
    localStorage.setItem('btf_items', JSON.stringify(updated));
    showToast('Listing updated.');
  };

  const deleteItem = (id: string) => {
    const updated = items.filter((item) => item.id !== id);
    setItems(updated);
    localStorage.setItem('btf_items', JSON.stringify(updated));
    showToast('Listing removed from catalog.', 'info');
  };

  const toggleItemStatus = (id: string) => {
    const updated = items.map((item) => {
      if (item.id === id) {
        const nextStatus = item.status === 'Available' ? 'Under Maintenance' : 'Available';
        showToast(`Item status set to ${nextStatus}.`);
        return { ...item, status: nextStatus as any };
      }
      return item;
    });
    setItems(updated);
    localStorage.setItem('btf_items', JSON.stringify(updated));
  };

  const createBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>): string => {
    const newId = `bk-${Date.now().toString().slice(-5)}`;
    const newBooking: Booking = {
      ...bookingData,
      id: newId,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem('btf_bookings', JSON.stringify(updated));
    showToast('Booking request submitted to owner for review!');
    return newId;
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(updated);
    localStorage.setItem('btf_bookings', JSON.stringify(updated));
    showToast(`Reservation marked as ${status}.`);
  };

  const toggleFavorite = (itemId: string) => {
    setSavedItemIds((prev) => {
      const exists = prev.includes(itemId);
      const next = exists ? prev.filter((id) => id !== itemId) : [...prev, itemId];
      localStorage.setItem('btf_saved_items', JSON.stringify(next));
      showToast(exists ? 'Removed from saved items.' : 'Saved to your wishlist.');
      return next;
    });
  };

  const isFavorite = (itemId: string) => savedItemIds.includes(itemId);

  const updateUserProfile = (updates: Partial<User>) => {
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    localStorage.setItem('btf_user', JSON.stringify(updated));
    showToast('Profile settings updated.');
  };

  const resolveDispute = (id: string) => {
    setDisputes((prev) => prev.map((d) => (d.id === id ? { ...d, status: 'resolved' } : d)));
    showToast('Dispute marked as resolved.', 'info');
  };

  const dismissDispute = (id: string) => {
    setDisputes((prev) => prev.filter((d) => d.id !== id));
    showToast('Dispute closed.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentPath,
        navigate,
        items,
        addItem,
        updateItem,
        deleteItem,
        toggleItemStatus,
        bookings,
        createBooking,
        updateBookingStatus,
        savedItemIds,
        toggleFavorite,
        isFavorite,
        currentUser,
        activeRole,
        setActiveRole,
        updateUserProfile,
        disputes,
        resolveDispute,
        dismissDispute,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
