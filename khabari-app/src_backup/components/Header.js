import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header({ title, titleBn, onBack, rightAction, rightIcon }) {
    return ( <
        View style = { styles.container } > {
            onBack ? ( <
                TouchableOpacity onPress = { onBack }
                style = { styles.backBtn } >
                <
                Ionicons name = "arrow-back"
                size = { 24 }
                color = "#fff" / >
                <
                /TouchableOpacity>
            ) : ( <
                View style = { styles.placeholder }
                />
            )
        } <
        View style = { styles.titleWrap } > {
            titleBn && < Text style = { styles.titleBn } > { titleBn } < /Text>} <
            Text style = { styles.title } > { title } < /Text> <
            /View> {
                rightAction ? ( <
                    TouchableOpacity onPress = { rightAction }
                    style = { styles.backBtn } >
                    <
                    Ionicons name = { rightIcon || 'add' }
                    size = { 24 }
                    color = "#fff" / >
                    <
                    /TouchableOpacity>
                ) : ( <
                    View style = { styles.placeholder }
                    />
                )
            } <
            /View>
        );
    }

    const styles = StyleSheet.create({
        container: {
            backgroundColor: '#FF6B35',
            paddingTop: 50,
            paddingBottom: 14,
            paddingHorizontal: 16,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            elevation: 4,
            shadowColor: '#000',
            shadowOpacity: 0.15,
            shadowOffset: { width: 0, height: 2 },
        },
        backBtn: { padding: 4 },
        placeholder: { width: 32 },
        titleWrap: { alignItems: 'center' },
        titleBn: { color: '#FFE0D0', fontSize: 12, fontWeight: '500' },
        title: { color: '#fff', fontSize: 18, fontWeight: '700' },
    });