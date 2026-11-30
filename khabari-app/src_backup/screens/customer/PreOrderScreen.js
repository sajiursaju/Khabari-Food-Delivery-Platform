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

    const unitPrice = menu ?.mealType === 'lunch' ?
        category ?.lunchPrice :
        category ?.dinnerPrice;

    const [quantity, setQuantity] = useState(1);
    const [address, setAddress] = useState(user ?.address || '');
    const [date, setDate] = useState(getTodayDate());
    const [note, setNote] = useState('');
    const [loading, setLoading] = useState(false);

    const totalPrice = unitPrice * quantity;

    const changeQty = (delta) => {
        setQuantity((q) => Math.max(1, Math.min(20, q + delta)));
    };

    const handlePlaceOrder = () => {
        if (!address.trim()) {
            Alert.alert('à¦ à¦¿à¦•à¦¾à¦¨à¦¾ à¦¦à¦¿à¦¨', 'à¦¡à§‡à¦²à¦¿à¦­à¦¾à¦°à¦¿ à¦ à¦¿à¦•à¦¾à¦¨à¦¾ à¦²à¦¿à¦–à§à¦¨');
            return;
        }
        Alert.alert(
            'à¦…à¦°à§à¦¡à¦¾à¦° à¦¨à¦¿à¦¶à§à¦šà¦¿à¦¤ à¦•à¦°à§à¦¨',
            `${category?.nameBn} Â· ${menu?.mealType === 'lunch' ? 'à¦¦à§à¦ªà§à¦°' : 'à¦°à¦¾à¦¤'}\nà¦ªà¦°à¦¿à¦®à¦¾à¦£: ${quantity}à¦Ÿà¦¿\nà¦®à§‹à¦Ÿ: à§³${totalPrice}`, [
                { text: 'à¦¬à¦¾à¦¤à¦¿à¦²', style: 'cancel' },
                {
                    text: 'à¦…à¦°à§à¦¡à¦¾à¦° à¦•à¦°à§à¦¨ âœ“',
                    onPress: () => {
                        setLoading(true);
                        setTimeout(() => {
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
                                deliveryAddress: address,
                                note,
                            });
                            setLoading(false);
                            Alert.alert('à¦¸à¦«à¦²! ðŸŽ‰', 'à¦†à¦ªà¦¨à¦¾à¦° à¦…à¦°à§à¦¡à¦¾à¦° à¦¦à§‡à¦“à¦¯à¦¼à¦¾ à¦¹à¦¯à¦¼à§‡à¦›à§‡', [{
                                text: 'à¦ à¦¿à¦• à¦†à¦›à§‡',
                                onPress: () => navigation.navigate('Orders'),
                            }, ]);
                        }, 700);
                    },
                },
            ]
        );
    };

    return ( <
        KeyboardAvoidingView style = {
            { flex: 1 } }
        behavior = { Platform.OS === 'ios' ? 'padding' : undefined } >
        <
        View style = { styles.headerBar } >
        <
        TouchableOpacity onPress = {
            () => navigation.goBack() }
        style = { styles.backBtn } >
        <
        Ionicons name = "arrow-back"
        size = { 24 }
        color = "#fff" / >
        <
        /TouchableOpacity> <
        View >
        <
        Text style = { styles.headerBn } > à¦ªà§ à¦°à¦¿ - à¦…à¦°à§ à¦¡à¦¾à¦° < /Text> <
        Text style = { styles.headerEn } > Pre - Order < /Text> <
        /View> <
        View style = {
            { width: 36 } }
        /> <
        /View>

        <
        ScrollView style = { styles.container }
        keyboardShouldPersistTaps = "handled" >
        { /* Meal Summary Card */ } <
        View style = { styles.summaryCard } >
        <
        Text style = { styles.mealTypeBadge } > {
            menu ?.mealType === 'lunch' ?
            'â˜€ï¸ à¦¦à§à¦ªà§à¦°à§‡à¦° à¦®à¦¿à¦² Â· Lunch' :
            'ðŸŒ™ à¦°à¦¾à¦¤à§‡à¦° à¦®à¦¿à¦² Â· Dinner'
        } <
        /Text> <
        Text style = { styles.catName } > { category ?.nameBn }Â· { category ?.name } <
        /Text> <
        Text style = { styles.menuItems } > { menu ?.items } < /Text> <
        Text style = { styles.menuItemsEn } > { menu ?.itemsEn } < /Text> <
        Text style = { styles.unitPrice } >
        à¦à¦•à¦Ÿà¦¿ à¦®à¦¿à¦²à§‡à¦° à¦®à§‚à¦²à§ à¦¯: à§³{ unitPrice } <
        /Text> <
        /View>

        <
        View style = { styles.form } > { /* Quantity */ } <
        Text style = { styles.label } > à¦ªà¦°à¦¿à¦®à¦¾à¦£Â· Quantity < /Text> <
        View style = { styles.qtyRow } >
        <
        TouchableOpacity style = { styles.qtyBtn }
        onPress = {
            () => changeQty(-1) } >
        <
        Ionicons name = "remove"
        size = { 22 }
        color = "#FF6B35" / >
        <
        /TouchableOpacity> <
        Text style = { styles.qtyNum } > { quantity } < /Text> <
        TouchableOpacity style = { styles.qtyBtn }
        onPress = {
            () => changeQty(1) } >
        <
        Ionicons name = "add"
        size = { 22 }
        color = "#FF6B35" / >
        <
        /TouchableOpacity> <
        /View>

        { /* Delivery Date */ } <
        Text style = { styles.label } >
        à¦¡à§‡à¦²à¦¿à¦­à¦¾à¦°à¦¿à¦° à¦¤à¦¾à¦°à¦¿à¦–Â· Delivery Date <
        /Text> <
        View style = { styles.inputWrap } >
        <
        Ionicons name = "calendar-outline"
        size = { 18 }
        color = "#9CA3AF" / >
        <
        TextInput style = { styles.input }
        value = { date }
        onChangeText = { setDate }
        placeholder = "YYYY-MM-DD"
        placeholderTextColor = "#9CA3AF" /
        >
        <
        /View>

        { /* Delivery Address */ } <
        Text style = { styles.label } >
        à¦¡à§‡à¦²à¦¿à¦­à¦¾à¦°à¦¿ à¦ à¦¿à¦•à¦¾à¦¨à¦¾Â· Delivery Address <
        /Text> <
        View style = {
            [styles.inputWrap, { alignItems: 'flex-start', paddingTop: 12 }] } >
        <
        Ionicons name = "location-outline"
        size = { 18 }
        color = "#9CA3AF"
        style = {
            { marginTop: 2 } }
        /> <
        TextInput style = {
            [styles.input, { height: 80 }] }
        value = { address }
        onChangeText = { setAddress }
        placeholder = "à¦®à§‡à¦¸ / à¦…à¦«à¦¿à¦¸ / à¦¦à§‹à¦•à¦¾à¦¨à§‡à¦° à¦ à¦¿à¦•à¦¾à¦¨à¦¾ à¦²à¦¿à¦–à§à¦¨"
        placeholderTextColor = "#9CA3AF"
        multiline textAlignVertical = "top" /
        >
        <
        /View>

        { /* Special Note */ } <
        Text style = { styles.label } >
        à¦¬à¦¿à¦¶à§‡à¦· à¦¨à¦¿à¦°à§ à¦¦à§‡à¦¶à¦¨à¦¾(à¦à¦šà§ à¦›à¦¿à¦•)Â· Note <
        /Text> <
        View style = {
            [styles.inputWrap, { alignItems: 'flex-start', paddingTop: 12 }] } >
        <
        Ionicons name = "chatbubble-outline"
        size = { 18 }
        color = "#9CA3AF"
        style = {
            { marginTop: 2 } }
        /> <
        TextInput style = {
            [styles.input, { height: 60 }] }
        value = { note }
        onChangeText = { setNote }
        placeholder = "à¦•à§‹à¦¨à§‹ à¦¬à¦¿à¦¶à§‡à¦· à¦¨à¦¿à¦°à§à¦¦à§‡à¦¶à¦¨à¦¾ à¦¥à¦¾à¦•à¦²à§‡ à¦²à¦¿à¦–à§à¦¨..."
        placeholderTextColor = "#9CA3AF"
        multiline textAlignVertical = "top" /
        >
        <
        /View> <
        /View>

        { /* Price Summary */ } <
        View style = { styles.priceCard } >
        <
        View style = { styles.priceRow } >
        <
        Text style = { styles.priceLabel } > à¦à¦•à¦Ÿà¦¿ à¦®à¦¿à¦² < /Text> <
        Text style = { styles.priceVal } > à§³{ unitPrice } < /Text> <
        /View> <
        View style = { styles.priceRow } >
        <
        Text style = { styles.priceLabel } > à¦ªà¦°à¦¿à¦®à¦¾à¦£ < /Text> <
        Text style = { styles.priceVal } > Ã—{ quantity } < /Text> <
        /View> <
        View style = { styles.divider }
        /> <
        View style = { styles.priceRow } >
        <
        Text style = { styles.totalLabel } > à¦®à§‹ à¦ŸÂ· Total < /Text> <
        Text style = { styles.totalVal } > à§³{ totalPrice } < /Text> <
        /View> <
        /View>

        { /* Place Order Button */ } <
        TouchableOpacity style = { styles.orderBtn }
        onPress = { handlePlaceOrder }
        disabled = { loading } >
        <
        Ionicons name = "checkmark-circle-outline"
        size = { 22 }
        color = "#fff" / >
        <
        Text style = { styles.orderBtnText } > { loading ? 'à¦…à¦°à§à¦¡à¦¾à¦° à¦¹à¦šà§à¦›à§‡...' : 'à¦…à¦°à§à¦¡à¦¾à¦° à¦•à¦°à§à¦¨ Â· Place Order' } <
        /Text> <
        /TouchableOpacity>

        <
        /ScrollView> <
        /KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    headerBar: {
        backgroundColor: '#FF6B35',
        paddingTop: 52,
        paddingBottom: 16,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    backBtn: { padding: 4 },
    headerBn: { color: '#fff', fontSize: 18, fontWeight: '800', textAlign: 'center' },
    headerEn: { color: '#FFD0BB', fontSize: 12, textAlign: 'center' },
    container: { flex: 1, backgroundColor: '#F9FAFB' },
    summaryCard: {
        backgroundColor: '#FF6B35',
        margin: 16,
        borderRadius: 16,
        padding: 20,
    },
    mealTypeBadge: { color: '#FFE0D0', fontSize: 13, fontWeight: '600', marginBottom: 8 },
    catName: { color: '#fff', fontSize: 20, fontWeight: '800', marginBottom: 4 },
    menuItems: { color: '#FFE0D0', fontSize: 14, marginBottom: 2 },
    menuItemsEn: { color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 8 },
    unitPrice: { color: '#fff', fontSize: 13, fontWeight: '600' },
    form: { paddingHorizontal: 16 },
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
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        overflow: 'hidden',
    },
    qtyBtn: { padding: 16, backgroundColor: '#FFF7F4' },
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
        backgroundColor: '#fff',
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
    priceCard: {
        backgroundColor: '#fff',
        margin: 16,
        borderRadius: 16,
        padding: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.07,
        shadowOffset: { width: 0, height: 2 },
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    priceLabel: { fontSize: 14, color: '#6B7280' },
    priceVal: { fontSize: 14, color: '#1F2937', fontWeight: '600' },
    divider: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 8 },
    totalLabel: { fontSize: 16, fontWeight: '800', color: '#1F2937' },
    totalVal: { fontSize: 22, fontWeight: '800', color: '#FF6B35' },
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
    orderBtnText: { color: '#fff', fontSize: 17, fontWeight: '800' },
});
