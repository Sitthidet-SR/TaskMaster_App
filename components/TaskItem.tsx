import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    StyleSheet,
    Alert,
} from 'react-native';
import { Task } from '../types';
import { getCategoryById, getPriorityById } from '../constants/categories';
import { useLanguage } from '../contexts/LanguageContext';

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, newTitle: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
    task,
    onToggle,
    onDelete,
    onEdit,
}) => {
    const { t } = useLanguage();
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.title);

    const category = task.categoryId ? getCategoryById(task.categoryId) : null;
    const priority = task.priorityId ? getPriorityById(task.priorityId) : null;

    // Get translated category name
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

    const handleSaveEdit = () => {
        if (editText.trim()) {
            onEdit(task.id, editText.trim());
            setIsEditing(false);
        }
    };

    const handleCancelEdit = () => {
        setEditText(task.title);
        setIsEditing(false);
    };

    const confirmDelete = () => {
        Alert.alert(
            t.deleteTask,
            t.deleteConfirm,
            [
                { text: t.cancel, style: 'cancel' },
                { text: t.delete, style: 'destructive', onPress: () => onDelete(task.id) },
            ]
        );
    };

    // Format due date with time
    const formatDueDate = (date: Date) => {
        const d = new Date(date);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const timeStr = d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', hour12: false });

        let dateStr = '';
        if (d.toDateString() === today.toDateString()) {
            dateStr = t.today;
        } else if (d.toDateString() === tomorrow.toDateString()) {
            dateStr = t.tomorrow;
        } else {
            dateStr = d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
        }

        return `${dateStr} ${timeStr}`;
    };

    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

    return (
        <View style={[styles.container, priority && { borderLeftColor: priority.color, borderLeftWidth: 4 }]}>
            {/* Checkbox */}
            <TouchableOpacity
                style={[styles.checkbox, task.completed && styles.checkboxChecked]}
                onPress={() => onToggle(task.id)}
            >
                {task.completed && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>

            {/* Main Content */}
            <View style={styles.content}>
                {/* Task Title / Edit Input */}
                {isEditing ? (
                    <TextInput
                        style={styles.editInput}
                        value={editText}
                        onChangeText={setEditText}
                        autoFocus
                        onBlur={handleCancelEdit}
                        onSubmitEditing={handleSaveEdit}
                        returnKeyType="done"
                    />
                ) : (
                    <TouchableOpacity onPress={() => setIsEditing(true)}>
                        <Text style={[styles.title, task.completed && styles.titleCompleted]}>
                            {task.title}
                        </Text>
                    </TouchableOpacity>
                )}

                {/* Tags Row */}
                {!isEditing && (category || priority || task.dueDate) && (
                    <View style={styles.tagsRow}>
                        {category && (
                            <View style={[styles.tag, { backgroundColor: category.color + '20' }]}>
                                <Text style={[styles.tagText, { color: category.color }]}>
                                    {category.emoji} {getCategoryName(category.id)}
                                </Text>
                            </View>
                        )}
                        {task.dueDate && (
                            <View style={[styles.tag, isOverdue && styles.tagOverdue]}>
                                <Text style={[styles.tagText, isOverdue && styles.tagTextOverdue]}>
                                    📅 {formatDueDate(task.dueDate)}
                                </Text>
                            </View>
                        )}
                    </View>
                )}
            </View>

            {/* Actions */}
            {!isEditing && (
                <View style={styles.actions}>
                    <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.actionBtn}>
                        <Text style={styles.actionText}>✏️</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={confirmDelete} style={styles.actionBtn}>
                        <Text style={styles.actionText}>🗑️</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        marginVertical: 6,
        padding: 16,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: '#D1D5DB',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        marginTop: 2,
    },
    checkboxChecked: {
        backgroundColor: '#10B981',
        borderColor: '#10B981',
    },
    checkmark: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        color: '#1F2937',
        marginBottom: 4,
    },
    titleCompleted: {
        textDecorationLine: 'line-through',
        color: '#9CA3AF',
    },
    editInput: {
        fontSize: 16,
        color: '#1F2937',
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },
    tagsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginTop: 4,
    },
    tag: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: '#F3F4F6',
    },
    tagText: {
        fontSize: 11,
        color: '#6B7280',
        fontWeight: '500',
    },
    tagOverdue: {
        backgroundColor: '#FEE2E2',
    },
    tagTextOverdue: {
        color: '#DC2626',
    },
    actions: {
        flexDirection: 'row',
        gap: 4,
    },
    actionBtn: {
        padding: 4,
    },
    actionText: {
        fontSize: 18,
    },
});
