# Freelancer Booking App

A minimal React Native app for booking freelancer sessions with optimistic updates and error handling.

## Features

### 🎯 Core Functionality
- **Freelancer List**: Browse available freelancers with their skills and hourly rates
- **Booking Form**: Create bookings with customer information and date/time selection
- **Booking History**: View and manage all your bookings
- **Optimistic Updates**: Immediate UI updates with rollback on failure
- **Form Validation**: Comprehensive validation using react-hook-form

### 🛠 Technical Features
- **Global State Management**: React Context with useReducer
- **Navigation**: React Navigation with stack navigator
- **Form Handling**: react-hook-form with validation
- **Date/Time Picker**: react-native-modal-datetime-picker
- **Error Handling**: Simulated API failures with rollback
- **TypeScript**: Full type safety throughout the app

## Project Structure

```
src/
├── context/
│   └── BookingContext.tsx    # Global state management
├── data/
│   └── freelancers.ts        # Static freelancer data
├── navigation/
│   └── AppNavigator.tsx      # Navigation setup
├── screens/
│   ├── FreelancerListScreen.tsx
│   ├── BookingFormScreen.tsx
│   └── BookingHistoryScreen.tsx
└── types/
    └── index.ts              # TypeScript type definitions
```

## Key Implementation Details

### Global State Management
- Uses React Context with useReducer for predictable state updates
- Implements optimistic updates pattern
- Simulates API failures (20-30% chance) with automatic rollback

### Form Validation
- **Name**: Required, minimum 2 characters
- **Email**: Required, valid email format
- **Date/Time**: Required, must be in the future

### Error Handling
- Optimistic updates show immediately in UI
- Failed bookings are automatically removed from state
- User-friendly error messages displayed

## Getting Started

### Prerequisites
- Node.js (>=18)
- React Native CLI
- iOS Simulator or Android Emulator

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the Metro bundler:
```bash
npm start
```

3. Run on iOS:
```bash
npm run ios
```

4. Run on Android:
```bash
npm run android
```

## Usage

1. **Browse Freelancers**: View the list of available freelancers with their skills and rates
2. **Book a Session**: Tap on a freelancer to open the booking form
3. **Fill Form**: Enter your name, email, and select a date/time
4. **Submit**: The booking will be added immediately (optimistic update)
5. **View History**: Access booking history from the main screen
6. **Manage Bookings**: Delete bookings from the history screen

## Technical Highlights

### Optimistic Updates
- Bookings appear immediately in the UI
- Simulated API call runs in background
- Automatic rollback on failure (20-30% chance)
- Loading states and error messages

### Form Validation
- Real-time validation feedback
- Email format validation
- Required field validation
- Date/time validation (future dates only)

### State Management
- Centralized booking state
- Type-safe actions and state
- Predictable state updates
- Error state handling

## Dependencies

- `@react-navigation/native` - Navigation
- `@react-navigation/stack` - Stack navigation
- `react-hook-form` - Form handling and validation
- `react-native-modal-datetime-picker` - Date/time selection
- `react-native-screens` - Native navigation performance
- `react-native-safe-area-context` - Safe area handling
- `react-native-gesture-handler` - Gesture handling

## Testing the App

1. **Freelancer List**: Navigate through the list and tap on different freelancers
2. **Booking Form**: Try submitting with invalid data to test validation
3. **Optimistic Updates**: Submit bookings and observe immediate UI updates
4. **Error Handling**: Some bookings will fail (20-30% chance) - observe rollback
5. **Booking History**: View and delete bookings from the history screen

## Future Enhancements

- Persistent storage (AsyncStorage or SQLite)
- Real API integration
- Push notifications
- Payment integration
- User authentication
- Rating and review system
