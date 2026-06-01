export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  rating: number;
  tag?: string;
  isPopular?: boolean;
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
  date: string;
  avatar: string;
  isLocalGuide?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  size: 'normal' | 'tall' | 'wide';
}

export interface ReservationDetails {
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  seatingVibe: 'swing' | 'couple' | 'family' | 'work' | 'general';
  specialRequests?: string;
}
