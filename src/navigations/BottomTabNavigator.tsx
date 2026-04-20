import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ScanScreen from '../screens/ScanScreen';
import DeliverScreen from '../screens/DeliverScreen';
import Icon from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: '#0066ff',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          paddingBottom: 5,
          height: 60,
        },
      }}
    >
      <Tab.Screen 
        name="Scan" 
        component={ScanScreen} 
        options={{
          tabBarLabel: 'SCAN',
          tabBarIcon: ({ focused, color, size }) => (
      <Icon 
        name={focused ? 'qr-code' : 'qr-code-outline'} 
        size={size} 
        color={color} 
      />
    )
        }}
      />
      
      <Tab.Screen 
        name="Deliver" 
        component={DeliverScreen}
        options={{
          tabBarLabel: 'DELIVER',
          tabBarIcon: ({ focused, color, size }) => (
      <Icon 
        name={focused ? 'location' : 'location-outline'} 
        size={size} 
        color={color} 
      />
    )
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;