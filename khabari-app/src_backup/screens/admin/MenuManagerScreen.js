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
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useMenu } from '../../context/MenuContext';
import { getTodayDate } from '../../data/mockData';

export default function MenuManagerScreen() {
    const {
        menus,
        categories,
        addMenu,
        updateMenu,
        deleteMenu,
        getCategoryById,
    } = useMenu();

    const [mealTab, setMealTab] = useState('lunch');
    const [modalVisible, setModalVisible] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        categoryId: '',
        items: '',
        itemsEn: '',
        date: getTodayDate(),
    });

    const filtered = menus.filter(
        (m) => m.mealType === mealTab
    );

    const openAdd = () => {
        setEditingId(null);

        setForm({
            categoryId: categories[0] ?.id || '',
            items: '',
            itemsEn: '',
            date: getTodayDate(),
        });

        setModalVisible(true);
    };

    const openEdit = (menu) => {
        setEditingId(menu.id);

        setForm({
            categoryId: menu.categoryId,
            items: menu.items || '',
            itemsEn: menu.itemsEn || '',
            date: menu.date || getTodayDate(),
        });

        setModalVisible(true);
    };

    const handleDelete = (id) => {
        Alert.alert(
            'মেনু মুছে ফেলবেন?',
            'আপনি কি নিশ্চিত?', [{
                    text: 'বাতিল',
                    style: 'cancel',
                },
                {
                    text: 'মুছে ফেলুন',
                    style: 'destructive',
                    onPress: () => deleteMenu(id),
                },
            ]
        );
    };

    const handleSave = () => {
        if (!form.categoryId || !form.items.trim()) {
            Alert.alert(
                'তথ্য অসম্পূর্ণ',
                'ক্যাটাগরি এবং খাবারের নাম দিন।'
            );
            return;
        }

        const data = {
            ...form,
            mealType: mealTab,
            available: true,
        };

        if (editingId) {
            updateMenu(editingId, data);
        } else {
            addMenu(data);
        }

        setModalVisible(false);
    };

    const renderMenuItem = ({ item }) => {
        const cat = getCategoryById(item.categoryId);

        return ( <
            View style = { styles.menuCard } >
            <
            View style = { styles.menuTop } >
            <
            View style = { styles.catBadge } >
            <
            Text style = { styles.catBadgeText } > { cat ?.nameBn || 'ক্যাটাগরি' } <
            /Text> <
            /View>

            <
            Text style = { styles.menuDate } > { item.date } <
            /Text> <
            /View>

            <
            Text style = { styles.menuItems } > { item.items } <
            /Text>

            {
                !!item.itemsEn && ( <
                    Text style = { styles.menuItemsEn } > { item.itemsEn } <
                    /Text>
                )
            }

            <
            View style = { styles.menuActions } >
            <
            TouchableOpacity style = { styles.editBtn }
            onPress = {
                () => openEdit(item) } >
            <
            Ionicons name = "pencil-outline"
            size = { 16 }
            color = "#3B82F6" /
            >
            <
            Text style = { styles.editBtnText } >
            সম্ পাদনা <
            /Text> <
            /TouchableOpacity>

            <
            TouchableOpacity style = { styles.deleteBtn }
            onPress = {
                () => handleDelete(item.id) } >
            <
            Ionicons name = "trash-outline"
            size = { 16 }
            color = "#EF4444" /
            >
            <
            Text style = { styles.deleteBtnText } >
            মুছুন <
            /Text> <
            /TouchableOpacity> <
            /View> <
            /View>
        );
    };

    return ( <
        View style = { styles.container } > { /* Header */ } <
        View style = { styles.header } >
        <
        View >
        <
        Text style = { styles.headerBn } >
        মেনু ব্ যবস্ থাপনা <
        /Text> <
        Text style = { styles.headerEn } >
        Menu Manager <
        /Text> <
        /View>

        <
        TouchableOpacity style = { styles.addBtn }
        onPress = { openAdd } >
        <
        Ionicons name = "add"
        size = { 22 }
        color = "#FFFFFF" /
        >
        <
        Text style = { styles.addBtnText } >
        নতুন <
        /Text> <
        /TouchableOpacity> <
        /View>

        { /* Lunch and Dinner Tabs */ } <
        View style = { styles.tabs } > {
            ['lunch', 'dinner'].map((type) => ( <
                TouchableOpacity key = { type }
                style = {
                    [
                        styles.tab,
                        mealTab === type && styles.tabActive,
                    ]
                }
                onPress = {
                    () => setMealTab(type) } >
                <
                Text style = {
                    [
                        styles.tabText,
                        mealTab === type &&
                        styles.tabTextActive,
                    ]
                } >
                {
                    type === 'lunch' ?
                    '☀️ দুপুর · Lunch' :
                        '🌙 রাত · Dinner'
                } <
                /Text> <
                /TouchableOpacity>
            ))
        } <
        /View>

        { /* Menu List */ } <
        FlatList data = { filtered }
        keyExtractor = {
            (item) => String(item.id) }
        renderItem = { renderMenuItem }
        contentContainerStyle = { styles.list }
        ListEmptyComponent = { <
            View style = { styles.empty } >
            <
            Ionicons
            name = "restaurant-outline"
            size = { 48 }
            color = "#D1D5DB" /
            >
            <
            Text style = { styles.emptyText } >
            কো নো মেনু নেই <
            /Text> <
            /View>
        }
        />

        { /* Add/Edit Modal */ } <
        Modal visible = { modalVisible }
        animationType = "slide"
        transparent onRequestClose = {
            () => setModalVisible(false) } >
        <
        KeyboardAvoidingView style = { styles.modalOverlay }
        behavior = {
            Platform.OS === 'ios' ?
            'padding' :
                undefined
        } >
        <
        View style = { styles.modalBox } >
        <
        View style = { styles.modalHeader } >
        <
        Text style = { styles.modalTitle } > {
            editingId ?
            'মেনু সম্পাদনা' :
                'নতুন মেনু'
        } <
        /Text>

        <
        TouchableOpacity onPress = {
            () => setModalVisible(false) } >
        <
        Ionicons name = "close-circle"
        size = { 28 }
        color = "#6B7280" /
        >
        <
        /TouchableOpacity> <
        /View>

        <
        ScrollView keyboardShouldPersistTaps = "handled" >
        { /* Category Picker */ } <
        Text style = { styles.inputLabel } >
        ক্ যাটাগরি· Category <
        /Text>

        <
        ScrollView horizontal showsHorizontalScrollIndicator = { false }
        style = { styles.categoryScroll } >
        {
            categories.map((cat) => ( <
                TouchableOpacity key = { cat.id }
                style = {
                    [
                        styles.catChip,
                        form.categoryId === cat.id &&
                        styles.catChipActive,
                    ]
                }
                onPress = {
                    () =>
                    setForm({
                        ...form,
                        categoryId: cat.id,
                    })
                } >
                <
                Text style = {
                    [
                        styles.catChipText,
                        form.categoryId === cat.id &&
                        styles.catChipTextActive,
                    ]
                } >
                { cat.nameBn } <
                /Text> <
                /TouchableOpacity>
            ))
        } <
        /ScrollView>

        { /* Bengali Food Items */ } <
        Text style = { styles.inputLabel } >
        খাবারের তালিকা(বাংলা) <
        /Text>

        <
        TextInput style = { styles.formInput }
        value = { form.items }
        onChangeText = {
            (v) =>
            setForm({
                ...form,
                items: v,
            })
        }
        placeholder = "ভাত, ডাল, মাছ, সবজি"
        multiline textAlignVertical = "top" /
        >

        { /* English Food Items */ } <
        Text style = { styles.inputLabel } >
        খাবারের তালিকা(English) <
        /Text>

        <
        TextInput style = { styles.formInput }
        value = { form.itemsEn }
        onChangeText = {
            (v) =>
            setForm({
                ...form,
                itemsEn: v,
            })
        }
        placeholder = "Rice, Dal, Fish, Vegetables"
        multiline textAlignVertical = "top" /
        >

        { /* Date */ } <
        Text style = { styles.inputLabel } >
        তারিখ· Date <
        /Text>

        <
        TextInput style = { styles.formInput }
        value = { form.date }
        onChangeText = {
            (v) =>
            setForm({
                ...form,
                date: v,
            })
        }
        placeholder = "YYYY-MM-DD" /
        >

        { /* Save Button */ } <
        TouchableOpacity style = { styles.saveBtn }
        onPress = { handleSave } >
        <
        Ionicons name = "checkmark-circle-outline"
        size = { 20 }
        color = "#FFFFFF" /
        >

        <
        Text style = { styles.saveBtnText } > {
            editingId ?
            'আপডেট করুন' :
                'মেনু সংরক্ষণ করুন'
        } <
        /Text> <
        /TouchableOpacity> <
        /ScrollView> <
        /View> <
        /KeyboardAvoidingView> <
        /Modal> <
        /View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },

    header: {
        paddingHorizontal: 18,
        paddingVertical: 18,
        backgroundColor: '#FFFFFF',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },

    headerBn: {
        fontSize: 21,
        fontWeight: 'bold',
        color: '#111827',
    },

    headerEn: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 3,
    },

    addBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FF6B35',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 9,
        gap: 5,
    },

    addBtnText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 14,
    },

    tabs: {
        flexDirection: 'row',
        margin: 16,
        backgroundColor: '#E5E7EB',
        padding: 4,
        borderRadius: 10,
    },

    tab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 12,
        borderRadius: 8,
    },

    tabActive: {
        backgroundColor: '#FF6B35',
    },

    tabText: {
        color: '#4B5563',
        fontSize: 14,
        fontWeight: '600',
    },

    tabTextActive: {
        color: '#FFFFFF',
    },

    list: {
        paddingHorizontal: 16,
        paddingBottom: 30,
        flexGrow: 1,
    },

    menuCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },

    menuTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },

    catBadge: {
        backgroundColor: '#FFF0E9',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 7,
    },

    catBadgeText: {
        color: '#E85D25',
        fontWeight: 'bold',
        fontSize: 12,
    },

    menuDate: {
        color: '#6B7280',
        fontSize: 12,
    },

    menuItems: {
        fontSize: 16,
        color: '#111827',
        fontWeight: '600',
        lineHeight: 25,
    },

    menuItemsEn: {
        fontSize: 13,
        color: '#6B7280',
        marginTop: 5,
    },

    menuActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        marginTop: 14,
        paddingTop: 12,
        gap: 20,
    },

    editBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },

    editBtnText: {
        color: '#3B82F6',
        fontWeight: '600',
    },

    deleteBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },

    deleteBtnText: {
        color: '#EF4444',
        fontWeight: '600',
    },

    empty: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 70,
    },

    emptyText: {
        marginTop: 12,
        color: '#9CA3AF',
        fontSize: 15,
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },

    modalBox: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 22,
        borderTopRightRadius: 22,
        padding: 20,
        paddingBottom: 30,
        maxHeight: '90%',
    },

    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 22,
    },

    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
    },

    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 9,
        marginTop: 12,
    },

    categoryScroll: {
        marginBottom: 10,
    },

    catChip: {
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
        marginRight: 8,
    },

    catChipActive: {
        backgroundColor: '#FF6B35',
    },

    catChipText: {
        fontSize: 13,
        color: '#4B5563',
        fontWeight: '600',
    },

    catChipTextActive: {
        color: '#FFFFFF',
    },

    formInput: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 9,
        paddingHorizontal: 13,
        paddingVertical: 12,
        minHeight: 48,
        fontSize: 14,
        color: '#111827',
        marginBottom: 8,
    },

    saveBtn: {
        backgroundColor: '#FF6B35',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 15,
        borderRadius: 10,
        marginTop: 22,
        marginBottom: 10,
        gap: 8,
    },

    saveBtnText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold',
    },
});
