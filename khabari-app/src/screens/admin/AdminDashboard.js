import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../../context/AuthContext';
import { useOrder } from '../../context/OrderContext';

export default function AdminDashboard({ navigation }) {
  const { logout } = useAuth();
  const { getDashboardStats, getTodayOrders } = useOrder();

  const [refreshing, setRefreshing] = useState(false);

  const stats = getDashboardStats();
  const todayOrders = getTodayOrders();

  const pendingOrders = todayOrders.filter(
    (order) => order.status === 'pending'
  );

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 600);
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#FF6B35']}
        />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>
            খাবারি অ্যাডমিন
          </Text>

          <Text style={styles.headerSub}>
            KHABARI Admin Panel
          </Text>

          <Text style={styles.headerDate}>
            আজকের তারিখ: {new Date().toLocaleDateString('bn-BD')}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={logout}
        >
          <Ionicons
            name="log-out-outline"
            size={22}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>

      {/* Pending Alert */}
      {pendingOrders.length > 0 && (
        <TouchableOpacity
          style={styles.alertBanner}
          onPress={() => navigation.navigate('AdminOrders')}
        >
          <Ionicons
            name="notifications"
            size={18}
            color="#FFFFFF"
          />

          <Text style={styles.alertText}>
            {pendingOrders.length} টি নতুন অর্ডার অপেক্ষা করছে! নিশ্চিত করুন →
          </Text>
        </TouchableOpacity>
      )}

      <View style={styles.content}>
        {/* Statistics */}
        <Text style={styles.sectionTitle}>
          আজকের সারসংক্ষেপ · Today's Summary
        </Text>

        <View style={styles.statsGrid}>
          <StatCard
            icon="sunny"
            label="দুপুরের মিল"
            labelEn="Lunch"
            value={stats.lunchCount}
            color="#F59E0B"
          />

          <StatCard
            icon="moon"
            label="রাতের মিল"
            labelEn="Dinner"
            value={stats.dinnerCount}
            color="#8B5CF6"
          />

          <StatCard
            icon="receipt"
            label="মোট অর্ডার"
            labelEn="Orders"
            value={stats.totalOrders}
            color="#3B82F6"
          />

          <StatCard
            icon="cash"
            label="আয়"
            labelEn="Revenue"
            value={`৳${stats.revenue}`}
            color="#10B981"
          />
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>
          দ্রুত নেভিগেশন · Quick Nav
        </Text>

        <View style={styles.quickActions}>
          <QuickAction
            icon="list"
            label="অর্ডার ব্যবস্থাপনা"
            sub="Order Management"
            color="#FF6B35"
            onPress={() => navigation.navigate('AdminOrders')}
          />

          <QuickAction
            icon="grid"
            label="ক্যাটাগরি ব্যবস্থাপনা"
            sub="Category Manager"
            color="#8B5CF6"
            onPress={() => navigation.navigate('CategoryManager')}
          />

          <QuickAction
            icon="restaurant"
            label="মেনু ব্যবস্থাপনা"
            sub="Menu Manager"
            color="#3B82F6"
            onPress={() => navigation.navigate('MenuManager')}
          />
        </View>

        {/* Recent Orders */}
        <Text style={styles.sectionTitle}>
          সাম্প্রতিক অর্ডার · Recent Orders
        </Text>

        {todayOrders.length === 0 ? (
          <View style={styles.emptyOrders}>
            <Ionicons
              name="receipt-outline"
              size={30}
              color="#9CA3AF"
            />

            <Text style={styles.emptyOrdersText}>
              আজ এখনো কোনো অর্ডার নেই
            </Text>
          </View>
        ) : (
          todayOrders.slice(0, 3).map((order) => (
            <View key={order.id} style={styles.miniOrder}>
              <View style={styles.miniOrderInfo}>
                <Text style={styles.miniOrderName}>
                  {order.userName}
                </Text>

                <Text style={styles.miniOrderDetail}>
                  {order.mealType === 'lunch' ? '☀️' : '🌙'}{' '}
                  {order.categoryName} · x {order.quantity}
                </Text>
              </View>

              <Text style={styles.miniOrderPrice}>
                ৳{order.totalPrice}
              </Text>
            </View>
          ))
        )}

        {todayOrders.length > 3 && (
          <TouchableOpacity
            style={styles.viewAll}
            onPress={() => navigation.navigate('AdminOrders')}
          >
            <Text style={styles.viewAllText}>
              সব অর্ডার দেখুন · View All →
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

function StatCard({ icon, label, labelEn, value, color }) {
  return (
    <View
      style={[
        styles.statCard,
        { borderLeftColor: color },
      ]}
    >
      <Ionicons
        name={icon}
        size={24}
        color={color}
      />

      <Text style={styles.statValue}>
        {value}
      </Text>

      <Text style={styles.statLabel}>
        {label}
      </Text>

      <Text style={styles.statLabelEn}>
        {labelEn}
      </Text>
    </View>
  );
}

function QuickAction({ icon, label, sub, color, onPress }) {
  return (
    <TouchableOpacity
      style={styles.quickCard}
      onPress={onPress}
    >
      <View
        style={[
          styles.quickIcon,
          { backgroundColor: color + '20' },
        ]}
      >
        <Ionicons
          name={icon}
          size={24}
          color={color}
        />
      </View>

      <View style={styles.quickInfo}>
        <Text style={styles.quickLabel}>
          {label}
        </Text>

        <Text style={styles.quickSub}>
          {sub}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color="#9CA3AF"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },

  header: {
    backgroundColor: '#1F2937',
    paddingTop: 54,
    paddingBottom: 24,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  headerText: {
    flex: 1,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },

  headerSub: {
    color: '#9CA3AF',
    fontSize: 12,
  },

  headerDate: {
    color: '#D1D5DB',
    fontSize: 12,
    marginTop: 4,
  },

  logoutBtn: {
    backgroundColor: '#374151',
    padding: 10,
    borderRadius: 10,
    marginTop: 4,
    marginLeft: 12,
  },

  alertBanner: {
    backgroundColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 8,
  },

  alertText: {
    color: '#FFFFFF',
    fontWeight: '700',
    flex: 1,
    fontSize: 13,
  },

  content: {
    padding: 16,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 12,
    marginTop: 8,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },

  statCard: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
  },

  statValue: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1F2937',
    marginTop: 8,
  },

  statLabel: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },

  statLabelEn: {
    fontSize: 11,
    color: '#9CA3AF',
  },

  quickActions: {
    gap: 10,
    marginBottom: 16,
  },

  quickCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
  },

  quickIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  quickInfo: {
    flex: 1,
  },

  quickLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
  },

  quickSub: {
    fontSize: 12,
    color: '#9CA3AF',
  },

  miniOrder: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    elevation: 1,
  },

  miniOrderInfo: {
    flex: 1,
  },

  miniOrderName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },

  miniOrderDetail: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },

  miniOrderPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FF6B35',
  },

  emptyOrders: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },

  emptyOrdersText: {
    color: '#9CA3AF',
    fontSize: 13,
  },

  viewAll: {
    alignItems: 'center',
    paddingVertical: 12,
  },

  viewAllText: {
    color: '#FF6B35',
    fontWeight: '700',
    fontSize: 14,
  },
});
