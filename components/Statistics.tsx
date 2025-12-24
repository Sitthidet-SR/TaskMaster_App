import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { Task } from '../types';
import { CATEGORIES, PRIORITIES } from '../constants/categories';
import { useLanguage } from '../contexts/LanguageContext';

interface StatisticsProps {
    tasks: Task[];
    onClose: () => void;
}

export const Statistics: React.FC<StatisticsProps> = ({ tasks, onClose }) => {
    const { t } = useLanguage();

    // Get translated category names
    const getCategoryName = (id: string) => {
        const names: Record<string, string> = {
            personal: t.personal,
            work: t.work,
            home: t.home,
            shopping: t.shopping,
            health: t.health,
            study: t.study,
        };
        return names[id] || id;
    };

    // Get translated priority names
    const getPriorityName = (id: string) => {
        const names: Record<string, string> = {
            high: t.high,
            medium: t.medium,
            low: t.low,
        };
        return names[id] || id;
    };

    // Calculate statistics
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.completed).length;
    const activeTasks = totalTasks - completedTasks;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    // Tasks by category
    const tasksByCategory = CATEGORIES.map((cat) => ({
        ...cat,
        name: getCategoryName(cat.id),
        count: tasks.filter((task) => task.categoryId === cat.id).length,
    })).filter((cat) => cat.count > 0);

    // Tasks by priority
    const tasksByPriority = PRIORITIES.map((pri) => ({
        ...pri,
        name: getPriorityName(pri.id),
        count: tasks.filter((task) => task.priorityId === pri.id).length,
    }));

    // Overdue tasks
    const overdueTasks = tasks.filter(
        (task) => task.dueDate && new Date(task.dueDate) < new Date() && !task.completed
    ).length;

    // Tasks due today
    const today = new Date().toDateString();
    const dueToday = tasks.filter(
        (task) => task.dueDate && new Date(task.dueDate).toDateString() === today && !task.completed
    ).length;

    return (
        <View style={styles.overlay}>
            <View style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>📊 {t.statistics}</Text>
                    <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                        <Text style={styles.closeText}>✕</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                    {/* Overview Cards */}
                    <View style={styles.overviewRow}>
                        <View style={[styles.card, styles.cardPrimary]}>
                            <Text style={styles.cardNumber}>{totalTasks}</Text>
                            <Text style={styles.cardLabel}>{t.total}</Text>
                        </View>
                        <View style={[styles.card, styles.cardSuccess]}>
                            <Text style={styles.cardNumber}>{completedTasks}</Text>
                            <Text style={styles.cardLabel}>{t.completed}</Text>
                        </View>
                        <View style={[styles.card, styles.cardWarning]}>
                            <Text style={styles.cardNumber}>{activeTasks}</Text>
                            <Text style={styles.cardLabel}>{t.active}</Text>
                        </View>
                    </View>

                    {/* Completion Rate */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>{t.completionRate}</Text>
                        <View style={styles.progressContainer}>
                            <View style={styles.progressBar}>
                                <View style={[styles.progressFill, { width: `${completionRate}%` }]} />
                            </View>
                            <Text style={styles.progressText}>{completionRate}%</Text>
                        </View>
                    </View>

                    {/* Alerts */}
                    {(overdueTasks > 0 || dueToday > 0) && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>⏰ {t.alerts}</Text>
                            {overdueTasks > 0 && (
                                <View style={[styles.alertBox, styles.alertDanger]}>
                                    <Text style={styles.alertText}>🔴 {overdueTasks} {t.overdueTask}</Text>
                                </View>
                            )}
                            {dueToday > 0 && (
                                <View style={[styles.alertBox, styles.alertWarning]}>
                                    <Text style={styles.alertText}>🟡 {dueToday} {t.dueTodayTask}</Text>
                                </View>
                            )}
                        </View>
                    )}

                    {/* By Category */}
                    {tasksByCategory.length > 0 && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>{t.byCategory}</Text>
                            {tasksByCategory.map((cat) => (
                                <View key={cat.id} style={styles.statRow}>
                                    <View style={styles.statLabel}>
                                        <Text style={styles.statEmoji}>{cat.emoji}</Text>
                                        <Text style={styles.statName}>{cat.name}</Text>
                                    </View>
                                    <View style={[styles.statBadge, { backgroundColor: cat.color }]}>
                                        <Text style={styles.statBadgeText}>{cat.count}</Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}

                    {/* By Priority */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>{t.byPriority}</Text>
                        {tasksByPriority.map((pri) => (
                            <View key={pri.id} style={styles.statRow}>
                                <View style={styles.statLabel}>
                                    <Text style={styles.statEmoji}>{pri.emoji}</Text>
                                    <Text style={styles.statName}>{pri.name}</Text>
                                </View>
                                <View style={[styles.statBadge, { backgroundColor: pri.color }]}>
                                    <Text style={styles.statBadgeText}>{pri.count}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </ScrollView>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 100,
    },
    container: {
        width: '90%',
        maxHeight: '80%',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    closeBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeText: {
        fontSize: 16,
        color: '#6B7280',
    },
    overviewRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20,
    },
    card: {
        flex: 1,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    cardPrimary: {
        backgroundColor: '#EEF2FF',
    },
    cardSuccess: {
        backgroundColor: '#D1FAE5',
    },
    cardWarning: {
        backgroundColor: '#FEF3C7',
    },
    cardNumber: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    cardLabel: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 4,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 12,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    progressBar: {
        flex: 1,
        height: 12,
        backgroundColor: '#E5E7EB',
        borderRadius: 6,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#10B981',
        borderRadius: 6,
    },
    progressText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#10B981',
        width: 50,
        textAlign: 'right',
    },
    alertBox: {
        padding: 12,
        borderRadius: 10,
        marginBottom: 8,
    },
    alertDanger: {
        backgroundColor: '#FEE2E2',
    },
    alertWarning: {
        backgroundColor: '#FEF3C7',
    },
    alertText: {
        fontSize: 14,
        color: '#1F2937',
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    statLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    statEmoji: {
        fontSize: 18,
    },
    statName: {
        fontSize: 15,
        color: '#374151',
    },
    statBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statBadgeText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },
});
