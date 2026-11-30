import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useMenu } from '../../context/MenuContext';
import { useAuth } from '../../context/AuthContext';
import MealCard from '../../components/MealCard';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { getTodayMenus, getCategoryById } = useMenu();

  const [refreshing, setRefreshing] = useState(false);

  const lunchMenus = getTodayMenus('lunch');
  const dinnerMenus = getTodayMenus('dinner');

  const today = new Date();

  const dateStr = today.toLocaleDateString('bn-BD', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 800);
  };

  const handleOrder = (menu, category) => {
    navigation.navigate('PreOrder', { menu, category });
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
      {/* Header Banner */}
      <View style={styles.banner}>
        <View style={styles.greetingWrap}>
          <Text style={styles.greeting}>
            আসসালামু আলাইকুম,
          </Text>

          <Text style={styles.userName}>
            {user?.name || 'Guest'} 👋
          </Text>

          <Text style={styles.dateText}>
            {dateStr}
          </Text>
        </View>

        <View style={styles.logoSmall}>
          <Text style={styles.logoSmallText}>
            খাবারি
          </Text>
        </View>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statChip}>
          <Text style={styles.statNum}>
            {lunchMenus.length}
          </Text>

          <Text style={styles.statLabel}>
            ☀️ Lunch Menu
          </Text>
        </View>

        <View style={styles.statChip}>
          <Text style={styles.statNum}>
            {dinnerMenus.length}
          </Text>

          <Text style={styles.statLabel}>
            🌙 Dinner Menu
          </Text>
        </View>
      </View>

      {/* Menu Content */}
      <View style={styles.content}>
        {/* Lunch Section */}
        <SectionHeader
          title="দুপুরের মিল"
          subtitle="Lunch Menu"
          icon="sunny-outline"
        />

        {lunchMenus.length === 0 ? (
          <EmptyMeal label="আজকের দুপুরের মেনু পাওয়া যায়নি" />
        ) : (
          lunchMenus.map((menu) => (
            <MealCard
              key={menu.id}
              menu={menu}
              category={getCategoryById(menu.categoryId)}
              onOrder={handleOrder}
            />
          ))
        )}

        {/* Dinner Section */}
        <SectionHeader
          title="রাতের মিল"
          subtitle="Dinner Menu"
          icon="moon-outline"
        />

        {dinnerMenus.length === 0 ? (
          <EmptyMeal label="আজকের রাতের মেনু পাওয়া যায়নি" />
        ) : (
          dinnerMenus.map((menu) => (
            <MealCard
              key={menu.id}
              menu={menu}
              category={getCategoryById(menu.categoryId)}
              onOrder={handleOrder}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}

function SectionHeader({ title, subtitle, icon }) {
  return (
    <View style={styles.sectionHeader}>
      <Ionicons
        name={icon}
        size={22}
        color="#FF6B35"
      />

      <View style={styles.sectionHeaderText}>
        <Text style={styles.sectionTitle}>
          {title}
        </Text>

        <Text style={styles.sectionSub}>
          {subtitle}
        </Text>
      </View>
    </View>
  );
}

function EmptyMeal({ label }) {
  return (
    <View style={styles.empty}>
      <Ionicons
        name="restaurant-outline"
        size={32}
        color="#D1D5DB"
      />

      <Text style={styles.emptyText}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },

  banner: {
    backgroundColor: '#FF6B35',
    paddingTop: 54,
    paddingBottom: 24,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  greetingWrap: {
    flex: 1,
  },

  greeting: {
    color: '#FFE0D0',
    fontSize: 13,
  },

  userName: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
  },

  dateText: {
    color: '#FFD0BB',
    fontSize: 12,
    marginTop: 4,
  },

  logoSmall: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },

  logoSmallText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FF6B35',
    paddingBottom: 20,
  },

  statChip: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },

  statNum: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },

  statLabel: {
    color: '#FFE0D0',
    fontSize: 12,
    marginTop: 2,
  },

  content: {
    padding: 16,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },

  sectionHeaderText: {
    marginLeft: 8,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F2937',
  },

  sectionSub: {
    fontSize: 12,
    color: '#9CA3AF',
  },

  empty: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },

  emptyText: {
    color: '#9CA3AF',
    marginTop: 8,
    fontSize: 14,
    textAlign: 'center',
  },
});
