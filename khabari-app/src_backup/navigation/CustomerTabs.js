import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/customer/HomeScreen';
import PreOrderScreen from '../screens/customer/PreOrderScreen';
import OrderHistoryScreen from '../screens/customer/OrderHistoryScreen';
import ContactScreen from '../screens/customer/ContactScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
    return ( <
        Stack.Navigator screenOptions = {
            { headerShown: false } } >
        <
        Stack.Screen name = "Home"
        component = { HomeScreen }
        /> <
        Stack.Screen name = "PreOrder"
        component = { PreOrderScreen }
        /> <
        /Stack.Navigator>
    );
}

export default function CustomerTabs() {
    return ( <
        Tab.Navigator screenOptions = {
            ({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: '#FF6B35',
                tabBarInactiveTintColor: '#9CA3AF',
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    borderTopWidth: 1,
                    borderTopColor: '#F3F4F6',
                    height: 62,
                    paddingBottom: 8,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '600',
                },
                tabBarIcon: ({ focused, color, size }) => {
                    const icons = {
                        HomeTab: focused ? 'home' : 'home-outline',
                        Orders: focused ? 'receipt' : 'receipt-outline',
                        Contact: focused ? 'call' : 'call-outline',
                    };

                    return ( <
                        Ionicons name = { icons[route.name] }
                        size = { size }
                        color = { color }
                        />
                    );
                },
            })
        } >
        <
        Tab.Screen name = "HomeTab"
        component = { HomeStack }
        options = {
            { title: 'Home' } }
        />

        <
        Tab.Screen name = "Orders"
        component = { OrderHistoryScreen }
        options = {
            { title: 'Orders' } }
        />

        <
        Tab.Screen name = "Contact"
        component = { ContactScreen }
        options = {
            { title: 'Contact' } }
        /> <
        /Tab.Navigator>
    );
}