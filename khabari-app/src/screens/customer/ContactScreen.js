import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ADMIN_PHONE = '01800000001';

export default function ContactScreen() {
  const callAdmin = () => {
    Linking.openURL(`tel:${ADMIN_PHONE}`).catch(() => {
      Alert.alert('ত্রুটি', 'কল করা যাচ্ছে না।');
    });
  };

  const whatsappAdmin = () => {
    Linking.openURL(`https://wa.me/88${ADMIN_PHONE}`).catch(() => {
      Alert.alert('ত্রুটি', 'WhatsApp খোলা যাচ্ছে না।');
    });
  };

  const smsAdmin = () => {
    Linking.openURL(`sms:${ADMIN_PHONE}`).catch(() => {
      Alert.alert('ত্রুটি', 'SMS পাঠানো যাচ্ছে না।');
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerBn}>যোগাযোগ করুন</Text>
        <Text style={styles.headerEn}>Contact Admin</Text>
      </View>

      <View style={styles.content}>
        {/* Admin Information */}
        <View style={styles.infoCard}>
          <Ionicons
            name="person-circle"
            size={70}
            color="#FF6B35"
          />

          <Text style={styles.adminName}>
            খাবারি অ্যাডমিন
          </Text>

          <Text style={styles.adminTitle}>
            KHABARI · Meal Service
          </Text>

          <View style={styles.phoneWrap}>
            <Ionicons
              name="call"
              size={16}
              color="#FF6B35"
            />
            <Text style={styles.phoneNum}>
              {ADMIN_PHONE}
            </Text>
          </View>
        </View>

        {/* Contact Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: '#FF6B35' }]}
            onPress={callAdmin}
            activeOpacity={0.8}
          >
            <Ionicons name="call" size={28} color="#FFFFFF" />
            <Text style={styles.actionLabel}>কল করুন</Text>
            <Text style={styles.actionSub}>Call Admin</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: '#25D366' }]}
            onPress={whatsappAdmin}
            activeOpacity={0.8}
          >
            <Ionicons name="logo-whatsapp" size={28} color="#FFFFFF" />
            <Text style={styles.actionLabel}>WhatsApp</Text>
            <Text style={styles.actionSub}>Message Admin</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: '#3B82F6' }]}
            onPress={smsAdmin}
            activeOpacity={0.8}
          >
            <Ionicons name="chatbubble" size={28} color="#FFFFFF" />
            <Text style={styles.actionLabel}>SMS করুন</Text>
            <Text style={styles.actionSub}>Send SMS</Text>
          </TouchableOpacity>
        </View>

        {/* Service Information */}
        <View style={styles.hoursCard}>
          <Text style={styles.hoursTitle}>
            📅 সার্ভিস সময় · Service Hours
          </Text>

          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>দুপুর · Lunch</Text>
            <Text style={styles.hoursTime}>সকাল ৭টা – দুপুর ১টা</Text>
          </View>

          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>রাত · Dinner</Text>
            <Text style={styles.hoursTime}>বিকেল ৪টা – রাত ৯টা</Text>
          </View>

          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>অর্ডার ডেডলাইন</Text>
            <Text style={styles.hoursTime}>আগের রাত ৯টার মধ্যে</Text>
          </View>
        </View>
      </View>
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
  },

  content: {
    padding: 16,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 16,
  },

  adminName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F2937',
    marginTop: 8,
  },

  adminTitle: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 10,
  },

  phoneWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  phoneNum: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6B35',
  },

  actions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },

  actionBtn: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: 'center',
    gap: 4,
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },

  actionLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  actionSub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 11,
  },

  hoursCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
  },

  hoursTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 14,
  },

  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  hoursDay: {
    fontSize: 14,
    color: '#6B7280',
  },

  hoursTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
});
