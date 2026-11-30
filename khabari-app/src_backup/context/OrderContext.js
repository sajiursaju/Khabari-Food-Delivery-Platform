import React, { createContext, useContext, useState, useEffect } from 'react';
import { Storage } from '../utils/storage';
import { MOCK_ORDERS, generateId, getTodayDate } from '../data/mockData';

const OrderContext = createContext();

export function OrderProvider({ children }) {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        (async() => {
            const saved = await Storage.get('khabari_orders');
            setOrders(saved || MOCK_ORDERS);
        })();
    }, []);

    const saveOrders = (data) => {
        setOrders(data);
        Storage.set('khabari_orders', data);
    };

    // Customer places a new order
    const placeOrder = (orderData) => {
        const newOrder = {
            ...orderData,
            id: generateId(),
            status: 'pending',
            createdAt: new Date().toISOString(),
        };
        saveOrders([newOrder, ...orders]);
        return newOrder;
    };

    // Admin updates order status
    const updateOrderStatus = (orderId, status) => {
        const updated = orders.map((o) =>
            o.id === orderId ? {...o, status } : o
        );
        saveOrders(updated);
    };

    // Get orders for one user
    const getUserOrders = (userId) =>
        orders
        .filter((o) => o.userId === userId)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Today's orders for admin
    const getTodayOrders = () => {
        const today = getTodayDate();
        return orders.filter((o) => o.deliveryDate === today);
    };

    // Admin dashboard stats
    const getDashboardStats = () => {
        const todayOrders = getTodayOrders();
        const lunchOrders = todayOrders.filter((o) => o.mealType === 'lunch');
        const dinnerOrders = todayOrders.filter((o) => o.mealType === 'dinner');
        const revenue = todayOrders.reduce((sum, o) => sum + o.totalPrice, 0);
        const totalMeals = todayOrders.reduce((sum, o) => sum + o.quantity, 0);
        return {
            totalOrders: todayOrders.length,
            lunchCount: lunchOrders.reduce((s, o) => s + o.quantity, 0),
            dinnerCount: dinnerOrders.reduce((s, o) => s + o.quantity, 0),
            revenue,
            totalMeals,
            pendingCount: todayOrders.filter((o) => o.status === 'pending').length,
        };
    };

    return ( <
        OrderContext.Provider value = {
            {
                orders,
                placeOrder,
                updateOrderStatus,
                getUserOrders,
                getTodayOrders,
                getDashboardStats,
            }
        } >
        { children } <
        /OrderContext.Provider>
    );
}

export const useOrder = () => useContext(OrderContext);