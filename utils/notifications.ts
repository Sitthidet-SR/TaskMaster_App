import * as Notifications from 'expo-notifications';
import { Task } from '../types';
import { Language } from '../constants/translations';

// Notification messages
const notificationMessages = {
    th: {
        title: '⏰ ถึงเวลาแล้ว!',
        body: (taskTitle: string) => `"${taskTitle}" ครบกำหนดแล้ว!`,
    },
    en: {
        title: '⏰ Time is up!',
        body: (taskTitle: string) => `"${taskTitle}" is due now!`,
    },
};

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

// Schedule a notification for a task - AT EXACT DUE TIME
export const scheduleTaskNotification = async (
    task: Task,
    language: Language = 'th'
): Promise<string | null> => {
    if (!task.dueDate) return null;

    const dueDate = new Date(task.dueDate);
    const now = new Date();

    const triggerTime = new Date(dueDate.getTime());

    // Don't schedule if due date is in the past or too close (less than 10 seconds)
    if (triggerTime.getTime() - now.getTime() < 10000) {
        console.log('Due date too close or in the past, skipping notification');
        return null;
    }

    const messages = notificationMessages[language];

    try {
        const notificationId = await Notifications.scheduleNotificationAsync({
            content: {
                title: messages.title,
                body: messages.body(task.title),
                data: { taskId: task.id },
                sound: true,
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: triggerTime,
            },
        });

        console.log(`Notification scheduled for: ${triggerTime.toLocaleString()}`);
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
