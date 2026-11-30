import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MealCard({ menu, category, onOrder }) {
    if (!category) return null;
    return ( <
        View style = { styles.card } >
        <
        View style = { styles.topRow } >
        <
        View style = { styles.catBadge } >
        <
        Text style = { styles.catText } > { category.nameBn }· { category.name } <
        /Text> <
        /View> <
        Text style = { styles.price } > ৳{ menu.mealType === 'lunch' ? category.lunchPrice : category.dinnerPrice } <
        /Text> <
        /View> <
        Text style = { styles.itemsBn } > { menu.items } < /Text> <
        Text style = { styles.itemsEn } > { menu.itemsEn } < /Text> {
            onOrder && ( <
                TouchableOpacity style = { styles.orderBtn }
                onPress = {
                    () => onOrder(menu, category) } >
                <
                Ionicons name = "cart-outline"
                size = { 16 }
                color = "#fff" / >
                <
                Text style = { styles.orderBtnText } > অর্ ডার করুন· Order < /Text> <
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
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    catBadge: {
        backgroundColor: '#FFF0EA',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    catText: { color: '#FF6B35', fontSize: 12, fontWeight: '700' },
    price: { fontSize: 20, fontWeight: '800', color: '#FF6B35' },
    itemsBn: {
        fontSize: 15,
        color: '#1F2937',
        fontWeight: '600',
        marginBottom: 2,
    },
    itemsEn: { fontSize: 12, color: '#6B7280', marginBottom: 12 },
    orderBtn: {
        backgroundColor: '#FF6B35',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: 10,
        gap: 6,
    },
    orderBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});