import * as Notifications from 'expo-notifications';
import { Task } from '../types';

// Configure notification behavior
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});

// Request notification permissions
export const requestNotificationPermissions = async (): Promise<boolean> => {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }

    return finalStatus === 'granted';
};

// Schedule a notification for a task
export const scheduleTaskNotification = async (task: Task): Promise<string | null> => {
    if (!task.dueDate) return null;

    const dueDate = new Date(task.dueDate);
    const now = new Date();

    // Don't schedule if due date is in the past
    if (dueDate <= now) return null;

    // Schedule notification 1 hour before due date
    const notificationTime = new Date(dueDate.getTime() - 60 * 60 * 1000);

    // If notification time is in the past, schedule for 1 minute from now
    const triggerTime = notificationTime > now ? notificationTime : new Date(now.getTime() + 60 * 1000);

    try {
        const notificationId = await Notifications.scheduleNotificationAsync({
            content: {
                title: '⏰ Task Reminder',
                body: `"${task.title}" is due soon!`,
                data: { taskId: task.id },
                sound: true,
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: triggerTime,
            },
        });

        return notificationId;
    } catch (error) {
        console.error('Error scheduling notification:', error);
        return null;
    }
};

// Cancel a scheduled notification
export const cancelTaskNotification = async (notificationId: string): Promise<void> => {
    try {
        await Notifications.cancelScheduledNotificationAsync(notificationId);
    } catch (error) {
        console.error('Error canceling notification:', error);
    }
};

// Cancel all notifications
export const cancelAllNotifications = async (): Promise<void> => {
    await Notifications.cancelAllScheduledNotificationsAsync();
};
