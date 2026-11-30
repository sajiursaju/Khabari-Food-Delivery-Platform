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
    const { categories, addCategory, updateCategory, deleteCategory } = useMenu();
    const [modalVisible, setModalVisible] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(EMPTY_FORM);

    const openAdd = () => {
        setEditingId(null);
        setForm(EMPTY_FORM);
        setModalVisible(true);
    };

    const openEdit = (cat) => {
        setEditingId(cat.id);
        setForm({
            name: cat.name,
            nameBn: cat.nameBn,
            lunchPrice: String(cat.lunchPrice),
            dinnerPrice: String(cat.dinnerPrice),
            description: cat.description,
        });
        setModalVisible(true);
    };

    const handleDelete = (id) => {
        Alert.alert(
            'মুছে ফেলুন?',
            'এই ক্যাটাগরি এবং এর সব মেনু মুছে যাবে।', [
                { text: 'বাতিল', style: 'cancel' },
                {
                    text: 'মুছুন',
                    style: 'destructive',
                    onPress: () => deleteCategory(id),
                },
            ]
        );
    };

    const handleSave = () => {
        if (!form.name || !form.nameBn || !form.lunchPrice || !form.dinnerPrice) {
            Alert.alert('ত্রুটি', 'সব তথ্য পূরণ করুন');
            return;
        }
        const data = {
            name: form.name,
            nameBn: form.nameBn,
            lunchPrice: Number(form.lunchPrice),
            dinnerPrice: Number(form.dinnerPrice),
            description: form.description,
        };
        if (editingId) {
            updateCategory(editingId, data);
        } else {
            addCategory(data);
        }
        setModalVisible(false);
    };

    return ( <
        View style = { styles.container } >
        <
        View style = { styles.header } >
        <
        View >
        <
        Text style = { styles.headerBn } > ক্ যাটাগরি ব্ যবস্ থাপনা < /Text> <
        Text style = { styles.headerEn } > Category Manager < /Text> <
        /View> <
        TouchableOpacity style = { styles.addBtn }
        onPress = { openAdd } >
        <
        Ionicons name = "add"
        size = { 22 }
        color = "#fff" / >
        <
        Text style = { styles.addBtnText } > নতুন < /Text> <
        /TouchableOpacity> <
        /View>

        <
        FlatList data = { categories }
        keyExtractor = {
            (item) => item.id }
        renderItem = {
            ({ item }) => ( <
                CategoryCard category = { item }
                onEdit = { openEdit }
                onDelete = { handleDelete }
                />
            )
        }
        contentContainerStyle = { styles.list }
        ListEmptyComponent = { <
            View style = { styles.empty } >
            <
            Ionicons name = "grid-outline"
            size = { 48 }
            color = "#E5E7EB" / >
            <
            Text style = { styles.emptyText } >
            কো নো ক্ যাটাগরি নেই· No categories <
            /Text> <
            /View>
        }
        />

        { /* Add/Edit Modal */ } <
        Modal visible = { modalVisible }
        animationType = "slide"
        transparent >
        <
        KeyboardAvoidingView style = {
            { flex: 1 } }
        behavior = { Platform.OS === 'ios' ? 'padding' : undefined } >
        <
        View style = { styles.modalOverlay } >
        <
        View style = { styles.modalBox } >
        <
        View style = { styles.modalHeader } >
        <
        Text style = { styles.modalTitle } > { editingId ? 'ক্যাটাগরি সম্পাদনা' : 'নতুন ক্যাটাগরি' } <
        /Text> <
        TouchableOpacity onPress = {
            () => setModalVisible(false) } >
        <
        Ionicons name = "close-circle"
        size = { 28 }
        color = "#6B7280" / >
        <
        /TouchableOpacity> <
        /View> <
        ScrollView keyboardShouldPersistTaps = "handled" >
        <
        FormInput label = "নাম (English)"
        value = { form.name }
        onChange = {
            (v) => setForm({...form, name: v }) }
        placeholder = "e.g. Standard" /
        >
        <
        FormInput label = "নাম (বাংলা)"
        value = { form.nameBn }
        onChange = {
            (v) => setForm({...form, nameBn: v }) }
        placeholder = "যেমন: সাধারণ" /
        >
        <
        FormInput label = "দুপুরের মূল্য (৳)"
        value = { form.lunchPrice }
        onChange = {
            (v) => setForm({...form, lunchPrice: v }) }
        placeholder = "80"
        keyboardType = "numeric" /
        >
        <
        FormInput label = "রাতের মূল্য (৳)"
        value = { form.dinnerPrice }
        onChange = {
            (v) => setForm({...form, dinnerPrice: v }) }
        placeholder = "80"
        keyboardType = "numeric" /
        >
        <
        FormInput label = "বিবরণ · Description"
        value = { form.description }
        onChange = {
            (v) => setForm({...form, description: v }) }
        placeholder = "Meal items included..."
        multiline /
        >
        <
        TouchableOpacity style = { styles.saveBtn }
        onPress = { handleSave } >
        <
        Text style = { styles.saveBtnText } > { editingId ? 'আপডেট করুন · Update' : 'যোগ করুন · Add' } <
        /Text> <
        /TouchableOpacity> <
        /ScrollView> <
        /View> <
        /View> <
        /KeyboardAvoidingView> <
        /Modal> <
        /View>
    );
}

function FormInput({ label, value, onChange, placeholder, keyboardType, multiline }) {
    return ( <
        View style = {
            { marginBottom: 14 } } >
        <
        Text style = { styles.inputLabel } > { label } < /Text> <
        TextInput style = {
            [
                styles.formInput,
                multiline && { height: 80, textAlignVertical: 'top' },
            ]
        }
        value = { value }
        onChangeText = { onChange }
        placeholder = { placeholder }
        placeholderTextColor = "#9CA3AF"
        keyboardType = { keyboardType || 'default' }
        multiline = { multiline }
        /> <
        /View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F9FAFB' },
    header: {
        backgroundColor: '#8B5CF6',
        paddingTop: 54,
        paddingBottom: 20,
        paddingHorizontal: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    headerBn: { color: '#fff', fontSize: 20, fontWeight: '800' },
    headerEn: { color: '#DDD6FE', fontSize: 12 },
    addBtn: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 10,
    },
    addBtnText: { color: '#fff', fontWeight: '700' },
    list: { padding: 16 },
    empty: { alignItems: 'center', paddingTop: 60 },
    emptyText: { color: '#9CA3AF', marginTop: 10, fontSize: 14 },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalBox: {
        backgroundColor: '#fff',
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
    modalTitle: { fontSize: 18, fontWeight: '800', color: '#1F2937' },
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
    saveBtn: {
        backgroundColor: '#8B5CF6',
        borderRadius: 12,
        paddingVertical: 15,
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 20,
    },
    saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});