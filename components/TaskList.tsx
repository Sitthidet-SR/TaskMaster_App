import React from 'react';
import {
    FlatList,
    StyleSheet,
    LayoutAnimation,
    UIManager,
    Platform,
} from 'react-native';
import { Task } from '../types';
import { TaskItem } from './TaskItem';
import { EmptyState } from './EmptyState';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface TaskListProps {
    tasks: Task[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, newTitle: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
    tasks,
    onToggle,
    onDelete,
    onEdit,
}) => {
    if (tasks.length === 0) {
        return <EmptyState />;
    }

    const handleDelete = (id: string) => {
        // Animate the deletion
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        onDelete(id);
    };

    const handleToggle = (id: string) => {
        // Smooth toggle animation
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        onToggle(id);
    };

    return (
        <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <TaskItem
                    task={item}
                    onToggle={handleToggle}
                    onDelete={handleDelete}
                    onEdit={onEdit}
                />
            )}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    list: {
        paddingVertical: 8,
        paddingBottom: 32,
    },
});
