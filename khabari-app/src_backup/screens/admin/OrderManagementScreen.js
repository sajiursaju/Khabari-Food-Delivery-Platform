import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    RefreshControl,
} from 'react-native';
import { useOrder } from '../../context/OrderContext';
import OrderCard from '../../components/OrderCard';

const FILTERS = [
    { key: 'all', label: 'সব · All' },
    { key: 'pending', label: '⏳ Pending' },
    { key: 'lunch', label: '☀️ Lunch' },
    { key: 'dinner', label: '🌙 Dinner' },
];

export default function OrderManagementScreen() {
    const { getTodayOrders, updateOrderStatus } = useOrder();
    const [filter, setFilter] = useState('all');
    const [refreshing, setRefreshing] = useState(false);

    const todayOrders = getTodayOrders();

    const filtered = todayOrders
        .filter((o) => {
            if (filter === 'all') return true;
            if (filter === 'pending') return o.status === 'pending';
            return o.mealType === filter;
        })
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 600);
    };

    return ( <
        View style = { styles.container } >
        <
        View style = { styles.header } >
        <
        Text style = { styles.headerBn } > অর্ ডার ব্ যবস্ থাপনা < /Text> <
        Text style = { styles.headerEn } >
        Order Management· আজকের অর্ ডার: { todayOrders.length }
        টি <
        /Text> <
        /View>

        { /* Filter Tabs */ } <
        View style = { styles.filterRow } > {
            FILTERS.map((f) => ( <
                TouchableOpacity key = { f.key }
                style = {
                    [
                        styles.filterBtn,
                        filter === f.key && styles.filterBtnActive,
                    ]
                }
                onPress = {
                    () => setFilter(f.key) } >
                <
                Text style = {
                    [
                        styles.filterText,
                        filter === f.key && styles.filterTextActive,
                    ]
                } >
                { f.label } <
                /Text> <
                /TouchableOpacity>
            ))
        } <
        /View>

        <
        FlatList data = { filtered }
        keyExtractor = {
            (item) => item.id }
        renderItem = {
            ({ item }) => ( <
                OrderCard order = { item }
                isAdmin = { true }
                onStatusUpdate = { updateOrderStatus }
                />
            )
        }
        contentContainerStyle = { styles.list }
        refreshControl = { <
            RefreshControl
            refreshing = { refreshing }
            onRefresh = { onRefresh }
            colors = {
                ['#FF6B35'] }
            />
        }
        ListEmptyComponent = { <
            View style = { styles.empty } >
            <
            Text style = { styles.emptyText } > কো নো অর্ ডার নেই· No orders < /Text> <
            /View>
        }
        /> <
        /View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F9FAFB' },
    header: {
        backgroundColor: '#FF6B35',
        paddingTop: 54,
        paddingBottom: 20,
        paddingHorizontal: 20,
    },
    headerBn: { color: '#fff', fontSize: 22, fontWeight: '800' },
    headerEn: { color: '#FFD0BB', fontSize: 12, marginTop: 2 },
    filterRow: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        paddingHorizontal: 10,
        paddingVertical: 10,
        gap: 6,
        borderBottomWidth: 1,
        borderColor: '#F3F4F6',
    },
    filterBtn: {
        flex: 1,
        paddingVertical: 7,
        borderRadius: 8,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
    },
    filterBtnActive: { backgroundColor: '#FF6B35' },
    filterText: { fontSize: 11, fontWeight: '600', color: '#6B7280' },
    filterTextActive: { color: '#fff' },
    list: { padding: 16 },
    empty: { alignItems: 'center', paddingTop: 60 },
    emptyText: { color: '#9CA3AF', fontSize: 15 },
});