import React, { useState, useEffect, useMemo } from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { Task, FilterType } from './types';
import { Header } from './components/Header';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';
import { FilterBar } from './components/FilterBar';
import { Statistics } from './components/Statistics';
import { LanguageProvider } from './contexts/LanguageContext';
import { saveTasks, loadTasks } from './utils/storage';
import {
  requestNotificationPermissions,
  scheduleTaskNotification,
} from './utils/notifications';

function AppContent() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [showStats, setShowStats] = useState(false);

  // Load tasks and request notification permissions on app start
  useEffect(() => {
    const initialize = async () => {
      await requestNotificationPermissions();
      const savedTasks = await loadTasks();
      setTasks(savedTasks);
      setIsLoading(false);
    };
    initialize();
  }, []);

  // Save tasks whenever they change
  useEffect(() => {
    if (!isLoading) {
      saveTasks(tasks);
    }
  }, [tasks, isLoading]);

  // Filter and search tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filter === 'active' && task.completed) return false;
      if (filter === 'completed' && !task.completed) return false;
      if (searchQuery.trim()) {
        return task.title.toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    });
  }, [tasks, filter, searchQuery]);

  // Generate unique ID
  const generateId = () => Date.now().toString() + Math.random().toString(36).substr(2, 9);

  // Add new task with notification
  const handleAddTask = async (
    title: string,
    categoryId?: string,
    priorityId?: string,
    dueDate?: Date
  ) => {
    const newTask: Task = {
      id: generateId(),
      title,
      completed: false,
      createdAt: new Date(),
      categoryId,
      priorityId,
      dueDate,
    };

    if (dueDate) {
      const notificationId = await scheduleTaskNotification(newTask);
      if (notificationId) {
        newTask.notificationId = notificationId;
      }
    }

    setTasks((prev) => [newTask, ...prev]);
  };

  // Toggle task completion
  const handleToggle = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete task
  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Edit task title
  const handleEdit = (id: string, newTitle: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  };

  // Calculate counts
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />
        <Header
          taskCount={tasks.length}
          completedCount={completedCount}
          onStatsPress={() => setShowStats(true)}
        />
      </SafeAreaView>
      <TaskInput onAddTask={handleAddTask} />
      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filter={filter}
        onFilterChange={setFilter}
      />
      <View style={styles.listContainer}>
        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </View>

      {/* Statistics Modal */}
      {showStats && (
        <Statistics tasks={tasks} onClose={() => setShowStats(false)} />
      )}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  safeArea: {
    backgroundColor: '#4F46E5',
  },
  listContainer: {
    flex: 1,
  },
});
