import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { BookingState, BookingAction, Booking } from '../types';
import mockData from '../data/frontend_mock_data.json';

// Convert JSON booking format to our Booking type
const convertJsonBookingToBooking = (jsonBooking: any): Booking => {
  return {
    id: jsonBooking.id,
    freelancerId: jsonBooking.freelancerId,
    freelancerName: jsonBooking.freelancerName,
    customerName: jsonBooking.name,
    customerEmail: jsonBooking.email,
    dateTime: new Date(jsonBooking.dateTime),
    createdAt: new Date(), // Set to current time for existing bookings
  };
};

// Initial state
const initialState: BookingState = {
  bookings: mockData.bookings.map(convertJsonBookingToBooking), // Initialize with bookings from JSON
  isLoading: false,
  error: null,
};

// Reducer function
const bookingReducer = (state: BookingState, action: BookingAction): BookingState => {
  switch (action.type) {
    case 'ADD_BOOKING':
      return {
        ...state,
        bookings: [...state.bookings, action.payload],
        error: null,
      };
    case 'REMOVE_BOOKING':
      return {
        ...state,
        bookings: state.bookings.filter(booking => booking.id !== action.payload),
        error: null,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };
    default:
      return state;
  }
};

// Context
interface BookingContextType {
  state: BookingState;
  dispatch: React.Dispatch<BookingAction>;
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => Promise<boolean>;
  removeBooking: (id: string) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

// Provider component
export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  // Simulate API call with random failure
  const simulateApiCall = async (): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // 20-30% chance of failure
        const shouldFail = Math.random() < 0.25;
        resolve(!shouldFail);
      }, 1000);
    });
  };

  const addBooking = async (bookingData: Omit<Booking, 'id' | 'createdAt'>): Promise<boolean> => {
    const newBooking: Booking = {
      ...bookingData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };

    // Optimistic update
    dispatch({ type: 'ADD_BOOKING', payload: newBooking });
    dispatch({ type: 'SET_LOADING', payload: true });

    try {
      const success = await simulateApiCall();
      
      if (!success) {
        // Rollback on failure
        dispatch({ type: 'REMOVE_BOOKING', payload: newBooking.id });
        dispatch({ type: 'SET_ERROR', payload: 'Booking failed. Please try again.' });
        return false;
      } else {
        dispatch({ type: 'SET_LOADING', payload: false });
        return true;
      }
    } catch (error) {
      // Rollback on error
      dispatch({ type: 'REMOVE_BOOKING', payload: newBooking.id });
      dispatch({ type: 'SET_ERROR', payload: 'An error occurred. Please try again.' });
      return false;
    }
  };

  const removeBooking = (id: string) => {
    dispatch({ type: 'REMOVE_BOOKING', payload: id });
  };

  const value: BookingContextType = {
    state,
    dispatch,
    addBooking,
    removeBooking,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};

// Custom hook to use the booking context
export const useBooking = (): BookingContextType => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}; 