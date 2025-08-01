import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useBooking } from '../context/BookingContext';
import { Booking } from '../types';
import { RootStackParamList } from '../navigation/AppNavigator';

type BookingHistoryScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'BookingHistory'
>;

interface Props {
  navigation: BookingHistoryScreenNavigationProp;
}

const BookingHistoryScreen: React.FC<Props> = ({ navigation }) => {
  const { state, removeBooking } = useBooking();

  const formatDateTime = (date: Date) => {
    return new Date(date).toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderBookingItem = ({ item }: { item: Booking }) => (
    <View style={styles.bookingItem}>
      <View style={styles.bookingHeader}>
        <Text style={styles.freelancerName}>{item.freelancerName}</Text>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => removeBooking(item.id)}
        >
          <Text style={styles.deleteButtonText}>×</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.bookingDetails}>
        <Text style={styles.customerInfo}>
          <Text style={styles.label}>Customer: </Text>
          {item.customerName}
        </Text>
        <Text style={styles.customerInfo}>
          <Text style={styles.label}>Email: </Text>
          {item.customerEmail}
        </Text>
        <Text style={styles.dateTime}>
          <Text style={styles.label}>Scheduled: </Text>
          {formatDateTime(item.dateTime)}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Booking History</Text>
        <View style={styles.headerSpacer} />
      </View>
      <SafeAreaView style={styles.content}>  
      {state.bookings.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No Bookings Yet</Text>
          <Text style={styles.emptySubtitle}>
            Your booking history will appear here once you make your first booking.
          </Text>
        </View>
      ) : (
        <FlatList
          data={state.bookings}
          renderItem={renderBookingItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60, 
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSpacer: {
    width: 50,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 12,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    lineHeight: 24,
  },
  listContainer: {
    padding: 16,
  },
  bookingItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  freelancerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  deleteButton: {
    backgroundColor: '#ff4444',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bookingDetails: {
    gap: 4,
  },
  customerInfo: {
    fontSize: 14,
    color: '#666',
  },
  dateTime: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  label: {
    fontWeight: '600',
    color: '#333',
  },
});

export default BookingHistoryScreen; 