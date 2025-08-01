import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import FreelancerListScreen from '../screens/FreelancerListScreen';
import BookingFormScreen from '../screens/BookingFormScreen';
import BookingHistoryScreen from '../screens/BookingHistoryScreen';

export type RootStackParamList = {
  FreelancerList: undefined;
  BookingForm: { freelancer: any };
  BookingHistory: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="FreelancerList"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="FreelancerList" component={FreelancerListScreen} />
        <Stack.Screen name="BookingForm" component={BookingFormScreen} />
        <Stack.Screen name="BookingHistory" component={BookingHistoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator; 