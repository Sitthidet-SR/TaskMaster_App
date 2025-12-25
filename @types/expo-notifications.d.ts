declare module 'expo-notifications' {
    export interface NotificationPermissionsStatus {
        status: 'granted' | 'denied' | 'undetermined';
    }

    export interface NotificationContentInput {
        title?: string;
        body?: string;
        data?: Record<string, any>;
        sound?: boolean | string;
    }

    export enum SchedulableTriggerInputTypes {
        DATE = 'date',
        TIME_INTERVAL = 'timeInterval',
        DAILY = 'daily',
        WEEKLY = 'weekly',
        YEARLY = 'yearly',
        CALENDAR = 'calendar',
    }

    export interface DateTriggerInput {
        type: SchedulableTriggerInputTypes.DATE;
        date: Date | number;
    }

    export interface NotificationRequestInput {
        content: NotificationContentInput;
        trigger: DateTriggerInput | null;
    }

    export interface NotificationHandler {
        handleNotification: () => Promise<{
            shouldShowAlert: boolean;
            shouldPlaySound: boolean;
            shouldSetBadge: boolean;
            shouldShowBanner?: boolean;
            shouldShowList?: boolean;
        }>;
    }

    export function setNotificationHandler(handler: NotificationHandler): void;
    export function getPermissionsAsync(): Promise<NotificationPermissionsStatus>;
    export function requestPermissionsAsync(): Promise<NotificationPermissionsStatus>;
    export function scheduleNotificationAsync(request: NotificationRequestInput): Promise<string>;
    export function cancelScheduledNotificationAsync(identifier: string): Promise<void>;
    export function cancelAllScheduledNotificationsAsync(): Promise<void>;
}
