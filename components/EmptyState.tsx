import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';

export const EmptyState: React.FC = () => {
    const { t } = useLanguage();

    return (
        <View style={styles.container}>
            {/* Illustration */}
            <View style={styles.illustration}>
                <Text style={styles.bigEmoji}>🌴</Text>
                <View style={styles.cloud}>
                    <Text style={styles.cloudEmoji}>☁️</Text>
                </View>
                <View style={styles.sun}>
                    <Text style={styles.sunEmoji}>🌞</Text>
                </View>
            </View>

            {/* Text */}
            <Text style={styles.title}>{t.allCaughtUp}</Text>
            <Text style={styles.subtitle}>{t.enjoyFreeTime}</Text>

            {/* Decorative dots */}
            <View style={styles.dots}>
                <View style={[styles.dot, { backgroundColor: '#4F46E5' }]} />
                <View style={[styles.dot, { backgroundColor: '#10B981' }]} />
                <View style={[styles.dot, { backgroundColor: '#F59E0B' }]} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 40,
        paddingHorizontal: 40,
    },
    illustration: {
        position: 'relative',
        width: 150,
        height: 150,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    bigEmoji: {
        fontSize: 80,
    },
    cloud: {
        position: 'absolute',
        top: 10,
        left: 10,
    },
    cloudEmoji: {
        fontSize: 30,
        opacity: 0.8,
    },
    sun: {
        position: 'absolute',
        top: 0,
        right: 10,
    },
    sunEmoji: {
        fontSize: 35,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1F2937',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 15,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 24,
    },
    dots: {
        flexDirection: 'row',
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
});
