import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
    View,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';

import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/auth/LoginScreen';
import CustomerTabs from './CustomerTabs';
import AdminTabs from './AdminTabs';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const { user, loading } = useAuth();

    if (loading) {
        return ( <
            View style = { styles.loader } >
            <
            ActivityIndicator size = "large"
            color = "#FF6B35" / >
            <
            /View>
        );
    }

    return ( <
        NavigationContainer >
        <
        Stack.Navigator screenOptions = {
            {
                headerShown: false,
                animation: 'fade',
            }
        } >
        {!user ? ( <
                Stack.Screen name = "Login"
                component = { LoginScreen }
                />
            ) : user.role === 'admin' ? ( <
                Stack.Screen name = "AdminApp"
                component = { AdminTabs }
                />
            ) : ( <
                Stack.Screen name = "CustomerApp"
                component = { CustomerTabs }
                />
            )
        } <
        /Stack.Navigator> <
        /NavigationContainer>
    );
}

const styles = StyleSheet.create({
    loader: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFF7F4',
    },
});