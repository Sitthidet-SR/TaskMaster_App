import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    LayoutAnimation,
    UIManager,
    Platform,
} from 'react-native';
import DraggableFlatList, {
    RenderItemParams,
    ScaleDecorator,
} from 'react-native-draggable-flatlist';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Task } from '../types';
import { TaskItem } from './TaskItem';
import { EmptyState } from './EmptyState';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface DraggableTaskListProps {
    tasks: Task[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, newTitle: string) => void;
    onReorder: (tasks: Task[]) => void;
}

export const DraggableTaskList: React.FC<DraggableTaskListProps> = ({
    tasks,
    onToggle,
    onDelete,
    onEdit,
    onReorder,
}) => {
    if (tasks.length === 0) {
        return <EmptyState />;
    }

    const handleDelete = (id: string) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        onDelete(id);
    };

    const handleToggle = (id: string) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        onToggle(id);
    };

    const renderItem = ({ item, drag, isActive }: RenderItemParams<Task>) => {
        return (
            <ScaleDecorator>
                <View style={[styles.itemWrapper, isActive && styles.itemDragging]}>
                    <View style={styles.dragHandle} onTouchStart={drag}>
                        <Text style={styles.dragIcon}>⋮⋮</Text>
                    </View>
                    <View style={styles.taskWrapper}>
                        <TaskItem
                            task={item}
                            onToggle={handleToggle}
                            onDelete={handleDelete}
                            onEdit={onEdit}
                        />
                    </View>
                </View>
            </ScaleDecorator>
        );
    };

    return (
        <GestureHandlerRootView style={styles.container}>
            <DraggableFlatList
                data={tasks}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                onDragEnd={({ data }) => onReorder(data)}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
            />
        </GestureHandlerRootView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    list: {
        paddingVertical: 8,
        paddingBottom: 32,
    },
    itemWrapper: {
        flexDirection: 'row',
        alignItems: 'stretch',
        marginHorizontal: 20,
        marginVertical: 6,
    },
    itemDragging: {
        opacity: 0.9,
        transform: [{ scale: 1.02 }],
    },
    dragHandle: {
        width: 28,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
        marginRight: -12,
        zIndex: 1,
    },
    dragIcon: {
        fontSize: 16,
        color: '#9CA3AF',
        fontWeight: 'bold',
    },
    taskWrapper: {
        flex: 1,
        marginLeft: 0,
    },
});
