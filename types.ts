// Task interface for To-Do List items
export interface Task {
    id: string;
    title: string;
    completed: boolean;
    createdAt: Date;
    // Phase 3 additions
    categoryId?: string;
    priorityId?: string;
    dueDate?: Date;
    // Notification ID for scheduled reminders
    notificationId?: string;
}

// Filter options for task list
export type FilterType = 'all' | 'active' | 'completed';
