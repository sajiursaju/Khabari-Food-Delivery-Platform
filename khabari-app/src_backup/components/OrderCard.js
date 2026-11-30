import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import StatusBadge from './StatusBadge';

const STATUS_FLOW = ['pending', 'confirmed', 'out_for_delivery', 'delivered'];

export default function OrderCard({ order, isAdmin, onStatusUpdate }) {
    const nextStatus = STATUS_FLOW[STATUS_FLOW.indexOf(order.status) + 1];

    return ( <
        View style = { styles.card } >
        <
        View style = { styles.row } >
        <
        View style = {
            { flex: 1 } } >
        <
        Text style = { styles.mealType } > { order.mealType === 'lunch' ? '☀️ দুপুর · Lunch' : '🌙 রাত · Dinner' } <
        /Text> <
        Text style = { styles.category } > { order.categoryName } < /Text> <
        /View> <
        StatusBadge status = { order.status }
        /> <
        /View>

        <
        View style = { styles.divider }
        />

        {
            isAdmin && ( <
                View style = { styles.infoRow } >
                <
                Ionicons name = "person-outline"
                size = { 14 }
                color = "#6B7280" / >
                <
                Text style = { styles.infoText } > { order.userName }· { order.userPhone } <
                /Text> <
                /View>
            )
        }

        <
        View style = { styles.infoRow } >
        <
        Ionicons name = "location-outline"
        size = { 14 }
        color = "#6B7280" / >
        <
        Text style = { styles.infoText } > { order.deliveryAddress } < /Text> <
        /View>

        <
        View style = { styles.infoRow } >
        <
        Ionicons name = "calendar-outline"
        size = { 14 }
        color = "#6B7280" / >
        <
        Text style = { styles.infoText } > { order.deliveryDate } < /Text> <
        /View>

        <
        View style = { styles.bottomRow } >
        <
        Text style = { styles.qty } > x { order.quantity }
        মিল < /Text> <
        Text style = { styles.price } > ৳{ order.totalPrice } < /Text> <
        /View>

        {
            isAdmin && nextStatus && ( <
                TouchableOpacity style = { styles.updateBtn }
                onPress = {
                    () => onStatusUpdate(order.id, nextStatus) } >
                <
                Ionicons name = "arrow-forward-circle-outline"
                size = { 16 }
                color = "#fff" / >
                <
                Text style = { styles.updateBtnText } > {
                    nextStatus === 'confirmed' ?
                    'নিশ্চিত করুন' :
                        nextStatus === 'out_for_delivery' ?
                        'ডেলিভারিতে দিন' :
                        'পৌঁছে গেছে'
                } <
                /Text> <
                /TouchableOpacity>
            )
        } <
        /View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 14,
        padding: 16,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.07,
        shadowOffset: { width: 0, height: 2 },
    },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
    },
    mealType: { fontSize: 13, color: '#6B7280', marginBottom: 2 },
    category: { fontSize: 17, fontWeight: '700', color: '#1F2937' },
    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginVertical: 10,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 4,
    },
    infoText: { fontSize: 13, color: '#4B5563', flex: 1 },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    qty: { fontSize: 14, color: '#6B7280' },
    price: { fontSize: 20, fontWeight: '800', color: '#FF6B35' },
    updateBtn: {
        backgroundColor: '#10B981',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: 10,
        gap: 6,
        marginTop: 10,
    },
    updateBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});