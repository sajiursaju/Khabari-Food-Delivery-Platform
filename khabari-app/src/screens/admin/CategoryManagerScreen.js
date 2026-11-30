import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useMenu } from '../../context/MenuContext';
import CategoryCard from '../../components/CategoryCard';

const EMPTY_FORM = {
  name: '',
  nameBn: '',
  lunchPrice: '',
  dinnerPrice: '',
  description: '',
};

export default function CategoryManagerScreen() {
  const {
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
  } = useMenu();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const openAdd = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM });
    setModalVisible(true);
  };

  const openEdit = (cat) => {
    setEditingId(cat.id);

    setForm({
      name: cat.name || '',
      nameBn: cat.nameBn || '',
      lunchPrice: String(cat.lunchPrice ?? ''),
      dinnerPrice: String(cat.dinnerPrice ?? ''),
      description: cat.description || '',
    });

    setModalVisible(true);
  };

  const handleDelete = (id) => {
    Alert.alert(
      'মুছে ফেলবেন?',
      'এই ক্যাটাগরি এবং এর সব মেনু মুছে যাবে।',
      [
        {
          text: 'বাতিল',
          style: 'cancel',
        },
        {
          text: 'মুছুন',
          style: 'destructive',
          onPress: () => deleteCategory(id),
        },
      ]
    );
  };

  const handleSave = () => {
    if (
      !form.name.trim() ||
      !form.nameBn.trim() ||
      !form.lunchPrice.trim() ||
      !form.dinnerPrice.trim()
    ) {
      Alert.alert(
        'ত্রুটি',
        'সব প্রয়োজনীয় তথ্য পূরণ করুন।'
      );
      return;
    }

    const lunchPrice = Number(form.lunchPrice);
    const dinnerPrice = Number(form.dinnerPrice);

    if (
      !Number.isFinite(lunchPrice) ||
      !Number.isFinite(dinnerPrice) ||
      lunchPrice < 0 ||
      dinnerPrice < 0
    ) {
      Alert.alert(
        'ত্রুটি',
        'সঠিক মূল্য লিখুন।'
      );
      return;
    }

    const data = {
      name: form.name.trim(),
      nameBn: form.nameBn.trim(),
      lunchPrice,
      dinnerPrice,
      description: form.description.trim(),
    };

    if (editingId !== null) {
      updateCategory(editingId, data);
    } else {
      addCategory(data);
    }

    setModalVisible(false);
    setEditingId(null);
    setForm({ ...EMPTY_FORM });
  };

  const updateForm = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerBn}>
            ক্যাটাগরি ব্যবস্থাপনা
          </Text>

          <Text style={styles.headerEn}>
            Category Manager
          </Text>
        </View>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={openAdd}
          activeOpacity={0.8}
        >
          <Ionicons
            name="add"
            size={22}
            color="#FFFFFF"
          />

          <Text style={styles.addBtnText}>
            নতুন
          </Text>
        </TouchableOpacity>
      </View>

      {/* Category List */}
      <FlatList
        data={categories}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="grid-outline"
              size={48}
              color="#E5E7EB"
            />

            <Text style={styles.emptyText}>
              কোনো ক্যাটাগরি নেই · No categories
            </Text>
          </View>
        }
      />

      {/* Add / Edit Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {editingId !== null
                    ? 'ক্যাটাগরি সম্পাদনা'
                    : 'নতুন ক্যাটাগরি'}
                </Text>

                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                >
                  <Ionicons
                    name="close-circle"
                    size={28}
                    color="#6B7280"
                  />
                </TouchableOpacity>
              </View>

              <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              >
                <FormInput
                  label="নাম (English)"
                  value={form.name}
                  onChange={(value) => updateForm('name', value)}
                  placeholder="e.g. Standard"
                />

                <FormInput
                  label="নাম (বাংলা)"
                  value={form.nameBn}
                  onChange={(value) => updateForm('nameBn', value)}
                  placeholder="যেমন: সাধারণ"
                />

                <FormInput
                  label="দুপুরের মূল্য (৳)"
                  value={form.lunchPrice}
                  onChange={(value) => updateForm('lunchPrice', value)}
                  placeholder="80"
                  keyboardType="numeric"
                />

                <FormInput
                  label="রাতের মূল্য (৳)"
                  value={form.dinnerPrice}
                  onChange={(value) => updateForm('dinnerPrice', value)}
                  placeholder="80"
                  keyboardType="numeric"
                />

                <FormInput
                  label="বিবরণ · Description"
                  value={form.description}
                  onChange={(value) => updateForm('description', value)}
                  placeholder="Meal items included..."
                  multiline
                />

                {/* Save Button */}
                <TouchableOpacity
                  style={styles.saveBtn}
                  onPress={handleSave}
                  activeOpacity={0.8}
                >
                  <Text style={styles.saveBtnText}>
                    {editingId !== null
                      ? 'আপডেট করুন · Update'
                      : 'যোগ করুন · Add'}
                  </Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

function FormInput({
  label,
  value,
  onChange,
  placeholder,
  keyboardType,
  multiline,
}) {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>
        {label}
      </Text>

      <TextInput
        style={[
          styles.formInput,
          multiline && styles.multilineInput,
        ]}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        keyboardType={keyboardType || 'default'}
        multiline={multiline}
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
    backgroundColor: '#8B5CF6',
    paddingTop: 54,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },

  headerBn: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },

  headerEn: {
    color: '#DDD6FE',
    fontSize: 12,
  },

  addBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },

  addBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  list: {
    padding: 16,
    flexGrow: 1,
  },

  empty: {
    alignItems: 'center',
    paddingTop: 60,
  },

  emptyText: {
    color: '#9CA3AF',
    marginTop: 10,
    fontSize: 14,
  },

  keyboardContainer: {
    flex: 1,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },

  modalBox: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '90%',
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F2937',
  },

  inputContainer: {
    marginBottom: 14,
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 6,
  },

  formInput: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1F2937',
  },

  multilineInput: {
    height: 80,
    textAlignVertical: 'top',
  },

  saveBtn: {
    backgroundColor: '#8B5CF6',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },

  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
