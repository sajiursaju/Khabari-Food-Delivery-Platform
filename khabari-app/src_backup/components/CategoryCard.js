import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CategoryCard({ category, onEdit, onDelete }) {
    return ( <
        View style = { styles.card } >
        <
        View style = { styles.topRow } >
        <
        View >
        <
        Text style = { styles.nameBn } > { category.nameBn } < /Text> <
        Text style = { styles.nameEn } > { category.name } < /Text> <
        /View> <
        View style = { styles.actions } >
        <
        TouchableOpacity style = { styles.editBtn }
        onPress = {
            () => onEdit(category) } >
        <
        Ionicons name = "pencil-outline"
        size = { 18 }
        color = "#3B82F6" / >
        <
        /TouchableOpacity> <
        TouchableOpacity style = { styles.deleteBtn }
        onPress = {
            () => onDelete(category.id) } >
        <
        Ionicons name = "trash-outline"
        size = { 18 }
        color = "#EF4444" / >
        <
        /TouchableOpacity> <
        /View> <
        /View> <
        Text style = { styles.desc } > { category.description } < /Text> <
        View style = { styles.priceRow } >
        <
        View style = { styles.priceChip } >
        <
        Text style = { styles.priceLabel } > ☀️Lunch < /Text> <
        Text style = { styles.priceVal } > ৳{ category.lunchPrice } < /Text> <
        /View> <
        View style = { styles.priceChip } >
        <
        Text style = { styles.priceLabel } > 🌙Dinner < /Text> <
        Text style = { styles.priceVal } > ৳{ category.dinnerPrice } < /Text> <
        /View> <
        /View> <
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
        alignItems: 'flex-start',
    },
    nameBn: { fontSize: 18, fontWeight: '700', color: '#1F2937' },
    nameEn: { fontSize: 13, color: '#6B7280' },
    actions: { flexDirection: 'row', gap: 8 },
    editBtn: {
        padding: 6,
        backgroundColor: '#EFF6FF',
        borderRadius: 8,
    },
    deleteBtn: {
        padding: 6,
        backgroundColor: '#FEF2F2',
        borderRadius: 8,
    },
    desc: { fontSize: 13, color: '#6B7280', marginVertical: 8 },
    priceRow: { flexDirection: 'row', gap: 10 },
    priceChip: {
        flex: 1,
        backgroundColor: '#FFF7F4',
        borderRadius: 10,
        padding: 10,
        alignItems: 'center',
    },
    priceLabel: { fontSize: 12, color: '#6B7280' },
    priceVal: { fontSize: 18, fontWeight: '800', color: '#FF6B35' },
});