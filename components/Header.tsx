import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';

interface HeaderProps {
    taskCount: number;
    completedCount: number;
    onStatsPress?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ taskCount, completedCount, onStatsPress }) => {
    const { t, language, setLanguage } = useLanguage();
    const progress = taskCount > 0 ? (completedCount / taskCount) * 100 : 0;

    const toggleLanguage = () => {
        setLanguage(language === 'th' ? 'en' : 'th');
    };

    return (
        <View style={styles.container}>
            {/* Title Row */}
            <View style={styles.titleRow}>
                <View style={styles.titleSection}>
                    <Text style={styles.greeting}>{t.greeting}</Text>
                    <Text style={styles.title}>{t.myTasks}</Text>
                </View>
                <View style={styles.rightSection}>
                    {/* Language Toggle */}
                    <TouchableOpacity style={styles.langButton} onPress={toggleLanguage}>
                        <Text style={styles.langButtonText}>{language === 'th' ? '🇹🇭' : '🇺🇸'}</Text>
                    </TouchableOpacity>
                    {/* Stats Button */}
                    {onStatsPress && (
                        <TouchableOpacity style={styles.statsButton} onPress={onStatsPress}>
                            <Text style={styles.statsButtonText}>📊</Text>
                        </TouchableOpacity>
                    )}
                    {/* Task Count Circle */}
                    <View style={styles.statsCircle}>
                        <Text style={styles.statsNumber}>{taskCount}</Text>
                        <Text style={styles.statsLabel}>{t.tasks}</Text>
                    </View>
                </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                <View style={styles.progressLabels}>
                    <Text style={styles.progressText}>{t.progress}</Text>
                    <Text style={styles.progressPercent}>{Math.round(progress)}%</Text>
                </View>
                <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${progress}%` }]} />
                </View>
                <Text style={styles.completedText}>
                    {completedCount} {t.of} {taskCount} {t.tasksCompleted}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingTop: 16,
        paddingBottom: 24,
        paddingHorizontal: 20,
        backgroundColor: '#4F46E5',
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    titleSection: {
        flex: 1,
    },
    rightSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    greeting: {
        fontSize: 14,
        color: '#C7D2FE',
        marginBottom: 2,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    langButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    langButtonText: {
        fontSize: 18,
    },
    statsButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    statsButtonText: {
        fontSize: 18,
    },
    statsCircle: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    statsNumber: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    statsLabel: {
        fontSize: 9,
        color: '#C7D2FE',
    },
    progressContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderRadius: 16,
        padding: 14,
    },
    progressLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    progressText: {
        fontSize: 13,
        color: '#C7D2FE',
        fontWeight: '500',
    },
    progressPercent: {
        fontSize: 13,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    progressBar: {
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 8,
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#10B981',
        borderRadius: 4,
    },
    completedText: {
        fontSize: 12,
        color: '#C7D2FE',
        textAlign: 'center',
    },
});
