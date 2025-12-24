import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types';

const STORAGE_KEY = '@todo_tasks';

// Save tasks to AsyncStorage
export const saveTasks = async (tasks: Task[]): Promise<void> => {
    try {
        const jsonValue = JSON.stringify(tasks);
        await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (error) {
        console.error('Error saving tasks:', error);
    }
};

// Load tasks from AsyncStorage
export const loadTasks = async (): Promise<Task[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        if (jsonValue !== null) {
            const tasks = JSON.parse(jsonValue);
            // Convert createdAt strings back to Date objects
            return tasks.map((task: Task) => ({
                ...task,
                createdAt: new Date(task.createdAt),
            }));
        }
        return [];
    } catch (error) {
        console.error('Error loading tasks:', error);
        return [];
    }
};

// Clear all tasks (utility function)
export const clearTasks = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Error clearing tasks:', error);
    }
};
