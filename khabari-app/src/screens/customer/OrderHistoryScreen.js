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

const FILTERS = [
  { key: 'all', label: 'সব · All' },
  { key: 'lunch', label: '☀️ Lunch' },
  { key: 'dinner', label: '🌙 Dinner' },
];

export default function OrderHistoryScreen() {
  const { user } = useAuth();
  const { getUserOrders } = useOrder();

  const [filter, setFilter] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const allOrders = getUserOrders(user?.id) || [];

  const filtered =
    filter === 'all'
      ? allOrders
      : allOrders.filter((order) => order.mealType === filter);

  const totalSpend = allOrders.reduce(
    (sum, order) => sum + Number(order.totalPrice || 0),
    0
  );

  const onRefresh = () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 600);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerBn}>অর্ডার ইতিহাস</Text>
        <Text style={styles.headerEn}>Order History</Text>

        <View style={styles.spendChip}>
          <Text style={styles.spendText}>
            মোট খরচ · Total: ৳{totalSpend}
          </Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {FILTERS.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={[
              styles.filterBtn,
              filter === item.key && styles.filterBtnActive,
            ]}
            onPress={() => setFilter(item.key)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.filterText,
                filter === item.key && styles.filterTextActive,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Orders List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <OrderCard
            order={item}
            isAdmin={false}
          />
        )}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#FF6B35']}
          />
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="receipt-outline"
              size={48}
              color="#E5E7EB"
            />

            <Text style={styles.emptyTitle}>
              কোনো অর্ডার নেই
            </Text>

            <Text style={styles.emptyText}>
              No orders found
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },

  header: {
    backgroundColor: '#FF6B35',
    paddingTop: 54,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },

  headerBn: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },

  headerEn: {
    color: '#FFD0BB',
    fontSize: 13,
    marginBottom: 10,
  },

  spendChip: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },

  spendText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  filterRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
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

  filterBtnActive: {
    backgroundColor: '#FF6B35',
  },

  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },

  filterTextActive: {
    color: '#FFFFFF',
  },

  list: {
    padding: 16,
    flexGrow: 1,
  },

  empty: {
    alignItems: 'center',
    paddingTop: 60,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#9CA3AF',
    marginTop: 12,
  },

  emptyText: {
    fontSize: 13,
    color: '#D1D5DB',
    marginTop: 4,
  },
});
