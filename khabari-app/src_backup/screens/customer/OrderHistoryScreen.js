import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useOrder } from '../../context/OrderContext';
import OrderCard from '../../components/OrderCard';

export default function OrderHistoryScreen() {
    const { user } = useAuth();
    const { getUserOrders } = useOrder();
    const [filter, setFilter] = useState('all');
    const [refreshing, setRefreshing] = useState(false);

    const allOrders = getUserOrders(user ?.id);
    const filtered = filter === 'all' ?
        allOrders :
        allOrders.filter((o) => o.mealType === filter);

    const totalSpend = allOrders.reduce((s, o) => s + o.totalPrice, 0);

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 600);
    };

    return ( <
        View style = { styles.container } > { /* Header */ } <
        View style = { styles.header } >
        <
        Text style = { styles.headerBn } > à¦…à¦°à§ à¦¡à¦¾à¦° à¦‡à¦¤à¦¿à¦¹à¦¾à¦¸ < /Text> <
        Text style = { styles.headerEn } > Order History < /Text> <
        View style = { styles.spendChip } >
        <
        Text style = { styles.spendText } >
        à¦®à§‹ à¦Ÿ à¦–à¦°à¦šÂ· Total: à§³{ totalSpend } <
        /Text> <
        /View> <
        /View>

        { /* Filter Tabs */ } <
        View style = { styles.filterRow } > {
            ['all', 'lunch', 'dinner'].map((f) => ( <
                TouchableOpacity key = { f }
                style = {
                    [styles.filterBtn, filter === f && styles.filterBtnActive] }
                onPress = {
                    () => setFilter(f) } >
                <
                Text style = {
                    [styles.filterText, filter === f && styles.filterTextActive] } > { f === 'all' ? 'à¦¸à¦¬ Â· All' : f === 'lunch' ? 'â˜€ï¸ Lunch' : 'ðŸŒ™ Dinner' } <
                /Text> <
                /TouchableOpacity>
            ))
        } <
        /View>

        { /* Orders List */ } <
        FlatList data = { filtered }
        keyExtractor = {
            (item) => item.id }
        renderItem = {
            ({ item }) => ( <
                OrderCard order = { item }
                isAdmin = { false }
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
            Ionicons name = "receipt-outline"
            size = { 48 }
            color = "#E5E7EB" / >
            <
            Text style = { styles.emptyTitle } > à¦•à§‹ à¦¨à§‹ à¦…à¦°à§ à¦¡à¦¾à¦° à¦¨à§‡à¦‡ < /Text> <
            Text style = { styles.emptyText } > No orders found < /Text> <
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
    headerEn: { color: '#FFD0BB', fontSize: 13, marginBottom: 10 },
    spendChip: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignSelf: 'flex-start',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
    },
    spendText: { color: '#fff', fontSize: 13, fontWeight: '700' },
    filterRow: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingVertical: 10,
        gap: 8,
        borderBottomWidth: 1,
        borderColor: '#F3F4F6',
    },
    filterBtn: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 10,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
    },
    filterBtnActive: { backgroundColor: '#FF6B35' },
    filterText: { fontSize: 13, fontWeight: '600', color: '#6B7280' },
    filterTextActive: { color: '#fff' },
    list: { padding: 16 },
    empty: { alignItems: 'center', paddingTop: 60 },
    emptyTitle: { fontSize: 18, fontWeight: '700', color: '#9CA3AF', marginTop: 12 },
    emptyText: { fontSize: 13, color: '#D1D5DB', marginTop: 4 },
});
