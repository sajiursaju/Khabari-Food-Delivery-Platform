import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const STATUS_CONFIG = {
    pending: {
        label: 'অপেক্ষমান',
        color: '#F59E0B',
        bg: '#FEF3C7',
    },
    confirmed: {
        label: 'নিশ্চিত',
        color: '#3B82F6',
        bg: '#DBEAFE',
    },
    out_for_delivery: {
        label: 'ডেলিভারিতে',
        color: '#8B5CF6',
        bg: '#EDE9FE',
    },
    delivered: {
        label: 'পৌঁছে গেছে',
        color: '#10B981',
        bg: '#D1FAE5',
    },
    cancelled: {
        label: 'বাতিল',
        color: '#EF4444',
        bg: '#FEE2E2',
    },
};

export default function StatusBadge({ status }) {
    const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
    return ( <
        View style = {
            [styles.badge, { backgroundColor: cfg.bg }] } >
        <
        Text style = {
            [styles.text, { color: cfg.color }] } > { cfg.label } <
        /Text> <
        /View>
    );
}

const styles = StyleSheet.create({
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },
    text: {
        fontSize: 12,
        fontWeight: '700',
    },
});