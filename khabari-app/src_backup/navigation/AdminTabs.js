import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import AdminDashboard from '../screens/admin/AdminDashboard';
import CategoryManagerScreen from '../screens/admin/CategoryManagerScreen';
import MenuManagerScreen from '../screens/admin/MenuManagerScreen';
import OrderManagementScreen from '../screens/admin/OrderManagementScreen';

const Tab = createBottomTabNavigator();

export default function AdminTabs() {
    return ( <
        Tab.Navigator screenOptions = {
            ({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: '#1F2937',
                tabBarInactiveTintColor: '#9CA3AF',
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    borderTopWidth: 1,
                    borderTopColor: '#F3F4F6',
                    height: 62,
                    paddingBottom: 8,
                },
                tabBarLabelStyle: {
                    fontSize: 10,
                    fontWeight: '600',
                },
                tabBarIcon: ({ focused, color, size }) => {
                    const icons = {
                        Dashboard: focused ? 'grid' : 'grid-outline',
                        AdminOrders: focused ? 'receipt' : 'receipt-outline',
                        CategoryManager: focused ? 'pricetag' : 'pricetag-outline',
                        MenuManager: focused ? 'restaurant' : 'restaurant-outline',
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
        Tab.Screen name = "Dashboard"
        component = { AdminDashboard }
        options = {
            { title: 'Dashboard' } }
        />

        <
        Tab.Screen name = "AdminOrders"
        component = { OrderManagementScreen }
        options = {
            { title: 'Orders' } }
        />

        <
        Tab.Screen name = "CategoryManager"
        component = { CategoryManagerScreen }
        options = {
            { title: 'Categories' } }
        />

        <
        Tab.Screen name = "MenuManager"
        component = { MenuManagerScreen }
        options = {
            { title: 'Menu' } }
        /> <
        /Tab.Navigator>
    );
}