export interface Freelancer {
  id: string;
  name: string;
  hourlyRate: number;
  skill: string;
}

export interface Booking {
  id: string;
  freelancerId: string;
  freelancerName: string;
  customerName: string;
  customerEmail: string;
  dateTime: Date;
  createdAt: Date;
}

export interface BookingState {
  bookings: Booking[];
  isLoading: boolean;
  error: string | null;
}

export type BookingAction =
  | { type: 'ADD_BOOKING'; payload: Booking }
  | { type: 'REMOVE_BOOKING'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'CLEAR_ERROR' }; 