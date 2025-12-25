import React, { useState, useEffect, useMemo } from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { Task, FilterType } from './types';
import { Header } from './components/Header';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';
import { FilterBar } from './components/FilterBar';
import { Statistics } from './components/Statistics';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { saveTasks, loadTasks } from './utils/storage';
import {
  requestNotificationPermissions,
  scheduleTaskNotification,
} from './utils/notifications';
import {
  initSounds,
  playAddSound,
  playCompleteSound,
  playDeleteSound,
} from './utils/sounds';

function AppContent() {
  const { language } = useLanguage();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [showStats, setShowStats] = useState(false);

  // Load tasks, request notification permissions, and init sounds on app start
  useEffect(() => {
    const initialize = async () => {
      await requestNotificationPermissions();
      await initSounds();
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
      const notificationId = await scheduleTaskNotification(newTask, language);
      if (notificationId) {
        newTask.notificationId = notificationId;
      }
    }

    setTasks((prev) => [newTask, ...prev]);
    playAddSound();
  };

  // Toggle task completion
  const handleToggle = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (task && !task.completed) {
      playCompleteSound();
    }
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Delete task
  const handleDelete = (id: string) => {
    playDeleteSound();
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
