import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../../context/AuthContext';
import { useOrder } from '../../context/OrderContext';
import { getTodayDate } from '../../data/mockData';

export default function PreOrderScreen({ route, navigation }) {
  const { menu, category } = route.params || {};
  const { user } = useAuth();
  const { placeOrder } = useOrder();

  const unitPrice = Number(
    menu?.mealType === 'lunch'
      ? category?.lunchPrice || 0
      : category?.dinnerPrice || 0
  );

  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState(user?.address || '');
  const [date, setDate] = useState(getTodayDate());
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const totalPrice = unitPrice * quantity;

  const changeQty = (delta) => {
    setQuantity((current) => Math.max(1, Math.min(20, current + delta)));
  };

  const handlePlaceOrder = () => {
    if (!menu || !category) {
      Alert.alert('ত্রুটি', 'মিলের তথ্য পাওয়া যায়নি।');
      return;
    }

    if (!user) {
      Alert.alert('ত্রুটি', 'অর্ডার করার জন্য লগইন করুন।');
      return;
    }

    if (!address.trim()) {
      Alert.alert(
        'ঠিকানা দিন',
        'ডেলিভারির ঠিকানা লিখুন।'
      );
      return;
    }

    if (!date.trim()) {
      Alert.alert(
        'তারিখ দিন',
        'ডেলিভারির তারিখ লিখুন।'
      );
      return;
    }

    if (unitPrice <= 0) {
      Alert.alert('ত্রুটি', 'মিলের মূল্য সঠিক নয়।');
      return;
    }

    const mealName =
      menu.mealType === 'lunch' ? 'দুপুর' : 'রাত';

    Alert.alert(
      'অর্ডার নিশ্চিত করুন',
      `${category.nameBn || category.name} · ${mealName}\nপরিমাণ: ${quantity}টি\nমোট: ৳${totalPrice}`,
      [
        {
          text: 'বাতিল',
          style: 'cancel',
        },
        {
          text: 'অর্ডার করুন ✓',
          onPress: () => {
            setLoading(true);

            setTimeout(() => {
              try {
                placeOrder({
                  userId: user.id,
                  userName: user.name,
                  userPhone: user.phone,
                  categoryId: category.id,
                  categoryName: category.name,
                  mealType: menu.mealType,
                  quantity,
                  totalPrice,
                  deliveryDate: date,
                  deliveryAddress: address.trim(),
                  note: note.trim(),
                });

                setLoading(false);

                Alert.alert(
                  'সফল! 🎉',
                  'আপনার অর্ডার দেওয়া হয়েছে।',
                  [
                    {
                      text: 'ঠিক আছে',
                      onPress: () => navigation.navigate('Orders'),
                    },
                  ]
                );
              } catch (error) {
                setLoading(false);
                Alert.alert(
                  'অর্ডার ব্যর্থ',
                  'আবার চেষ্টা করুন।'
                );
              }
            }, 700);
          },
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={styles.headerBar}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          activeOpacity={0.8}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <View>
          <Text style={styles.headerBn}>প্রি-অর্ডার</Text>
          <Text style={styles.headerEn}>Pre-Order</Text>
        </View>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Meal Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.mealTypeBadge}>
            {menu?.mealType === 'lunch'
              ? '☀️ দুপুরের মিল · Lunch'
              : '🌙 রাতের মিল · Dinner'}
          </Text>

          <Text style={styles.catName}>
            {category?.nameBn || category?.name || 'Meal'}
          </Text>

          <Text style={styles.menuItems}>
            {menu?.items || ''}
          </Text>

          <Text style={styles.menuItemsEn}>
            {menu?.itemsEn || ''}
          </Text>

          <Text style={styles.unitPrice}>
            একটির মিলের মূল্য: ৳{unitPrice}
          </Text>
        </View>

        <View style={styles.form}>
          {/* Quantity */}
          <Text style={styles.label}>
            পরিমাণ · Quantity
          </Text>

          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => changeQty(-1)}
              activeOpacity={0.7}
            >
              <Ionicons
                name="remove"
                size={22}
                color="#FF6B35"
              />
            </TouchableOpacity>

            <Text style={styles.qtyNum}>
              {quantity}
            </Text>

            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => changeQty(1)}
              activeOpacity={0.7}
            >
              <Ionicons
                name="add"
                size={22}
                color="#FF6B35"
              />
            </TouchableOpacity>
          </View>

          {/* Delivery Date */}
          <Text style={styles.label}>
            ডেলিভারির তারিখ · Delivery Date
          </Text>

          <View style={styles.inputWrap}>
            <Ionicons
              name="calendar-outline"
              size={18}
              color="#9CA3AF"
            />

            <TextInput
              style={styles.input}
              value={date}
              onChangeText={setDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Delivery Address */}
          <Text style={styles.label}>
            ডেলিভারি ঠিকানা · Delivery Address
          </Text>

          <View style={styles.inputWrap}>
            <Ionicons
              name="location-outline"
              size={18}
              color="#9CA3AF"
              style={styles.inputIconTop}
            />

            <TextInput
              style={[styles.input, styles.addressInput]}
              value={address}
              onChangeText={setAddress}
              placeholder="মেস / অফিস / দোকানের ঠিকানা লিখুন"
              placeholderTextColor="#9CA3AF"
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* Special Note */}
          <Text style={styles.label}>
            বিশেষ নির্দেশনা (ঐচ্ছিক) · Note
          </Text>

          <View style={styles.inputWrap}>
            <Ionicons
              name="chatbubble-outline"
              size={18}
              color="#9CA3AF"
              style={styles.inputIconTop}
            />

            <TextInput
              style={[styles.input, styles.noteInput]}
              value={note}
              onChangeText={setNote}
              placeholder="কোনো বিশেষ নির্দেশনা থাকলে লিখুন..."
              placeholderTextColor="#9CA3AF"
              multiline
              textAlignVertical="top"
            />
          </View>
        </View>

        {/* Price Summary */}
        <View style={styles.priceCard}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>
              একটির মিল
            </Text>

            <Text style={styles.priceVal}>
              ৳{unitPrice}
            </Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>
              পরিমাণ
            </Text>

            <Text style={styles.priceVal}>
              ×{quantity}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <Text style={styles.totalLabel}>
              মোট · Total
            </Text>

            <Text style={styles.totalVal}>
              ৳{totalPrice}
            </Text>
          </View>
        </View>

        {/* Place Order */}
        <TouchableOpacity
          style={[
            styles.orderBtn,
            loading && styles.orderBtnDisabled,
          ]}
          onPress={handlePlaceOrder}
          disabled={loading}
          activeOpacity={0.8}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={22}
            color="#FFFFFF"
          />

          <Text style={styles.orderBtnText}>
            {loading
              ? 'অর্ডার হচ্ছে...'
              : 'অর্ডার করুন · Place Order'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },

  headerBar: {
    backgroundColor: '#FF6B35',
    paddingTop: 52,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backBtn: {
    padding: 4,
  },

  headerBn: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },

  headerEn: {
    color: '#FFD0BB',
    fontSize: 12,
    textAlign: 'center',
  },

  headerSpacer: {
    width: 36,
  },

  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },

  scrollContent: {
    paddingBottom: 20,
  },

  summaryCard: {
    backgroundColor: '#FF6B35',
    margin: 16,
    borderRadius: 16,
    padding: 20,
  },

  mealTypeBadge: {
    color: '#FFE0D0',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },

  catName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },

  menuItems: {
    color: '#FFE0D0',
    fontSize: 14,
    marginBottom: 2,
  },

  menuItemsEn: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    marginBottom: 8,
  },

  unitPrice: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },

  form: {
    paddingHorizontal: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
    marginTop: 16,
  },

  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },

  qtyBtn: {
    padding: 16,
    backgroundColor: '#FFF7F4',
  },

  qtyNum: {
    flex: 1,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '800',
    color: '#1F2937',
  },

  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 14,
    gap: 8,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: '#1F2937',
    paddingVertical: 14,
  },

  inputIconTop: {
    marginTop: 2,
  },

  addressInput: {
    height: 80,
  },

  noteInput: {
    height: 60,
  },

  priceCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  priceLabel: {
    fontSize: 14,
    color: '#6B7280',
  },

  priceVal: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '600',
  },

  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 8,
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2937',
  },

  totalVal: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FF6B35',
  },

  orderBtn: {
    backgroundColor: '#FF6B35',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginBottom: 40,
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
    elevation: 4,
    shadowColor: '#FF6B35',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 },
  },

  orderBtnDisabled: {
    opacity: 0.6,
  },

  orderBtnText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
});
