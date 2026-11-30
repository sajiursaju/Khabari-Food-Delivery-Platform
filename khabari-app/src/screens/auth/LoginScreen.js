import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen() {
  const { login, quickLogin } = useAuth();

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async () => {
    if (!phone.trim() || !password.trim()) {
      Alert.alert('ত্রুটি', 'ফোন নম্বর ও পাসওয়ার্ড দিন');
      return;
    }

    try {
      setLoading(true);

      const result = await login(phone, password);

      if (!result?.success) {
        Alert.alert('Login Failed', result?.message || 'Invalid credentials');
      }
    } catch (error) {
      Alert.alert('Error', 'Login failed. Please try again.');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (role) => {
    try {
      setLoading(true);
      await quickLogin(role);
    } catch (error) {
      Alert.alert('Error', 'Demo login failed.');
      console.error('Quick login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoWrap}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>খাবারি</Text>
          </View>

          <Text style={styles.logoSub}>KHABARI</Text>
          <Text style={styles.tagline}>Daily Meal · Daily Care</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.formTitle}>লগইন করুন · Sign In</Text>

          <View style={styles.inputWrap}>
            <Ionicons
              name="call-outline"
              size={20}
              color="#9CA3AF"
              style={styles.inputIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="ফোন নম্বর · Phone Number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.inputWrap}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#9CA3AF"
              style={styles.inputIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="পাসওয়ার্ড · Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPass}
              placeholderTextColor="#9CA3AF"
            />

            <TouchableOpacity
              onPress={() => setShowPass(!showPass)}
              style={styles.eyeButton}
            >
              <Ionicons
                name={showPass ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color="#9CA3AF"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.loginBtn}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.loginBtnText}>লগইন · Login</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.demoWrap}>
          <Text style={styles.demoTitle}>⚡ Quick Demo Access</Text>
          <Text style={styles.demoSub}>
            Test without entering credentials
          </Text>

          <View style={styles.demoRow}>
            <TouchableOpacity
              style={[styles.demoBtn, { backgroundColor: '#FF6B35' }]}
              onPress={() => handleQuickLogin('customer')}
              disabled={loading}
            >
              <Ionicons name="person-outline" size={20} color="#FFFFFF" />
              <Text style={styles.demoBtnText}>Customer</Text>
              <Text style={styles.demoBtnSub}>গ্রাহক</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.demoBtn, { backgroundColor: '#1F2937' }]}
              onPress={() => handleQuickLogin('admin')}
              disabled={loading}
            >
              <Ionicons name="settings-outline" size={20} color="#FFFFFF" />
              <Text style={styles.demoBtnText}>Admin</Text>
              <Text style={styles.demoBtnSub}>অ্যাডমিন</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.credBox}>
            <Text style={styles.credTitle}>Manual Login Credentials:</Text>
            <Text style={styles.credText}>
              👤 Customer: 01700000001 / 1234
            </Text>
            <Text style={styles.credText}>
              🔧 Admin: 01800000001 / admin123
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    backgroundColor: '#FFF7F4',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  logoWrap: {
    alignItems: 'center',
    paddingTop: 70,
    paddingBottom: 40,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#FF6B35',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 },
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  logoSub: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1F2937',
    marginTop: 12,
    letterSpacing: 4,
  },
  tagline: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 4,
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    elevation: 3,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 14,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: '#1F2937',
  },
  eyeButton: {
    padding: 8,
  },
  loginBtn: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 4,
  },
  loginBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  demoWrap: {
    marginTop: 28,
    alignItems: 'center',
  },
  demoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
  },
  demoSub: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 14,
  },
  demoRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  demoBtn: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    gap: 4,
  },
  demoBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  demoBtnSub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
  },
  credBox: {
    marginTop: 16,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 14,
    width: '100%',
  },
  credTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 6,
  },
  credText: {
    fontSize: 13,
    color: '#374151',
    marginBottom: 2,
  },
});
