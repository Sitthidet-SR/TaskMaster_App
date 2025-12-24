// Category definitions with colors
export interface Category {
    id: string;
    name: string;
    color: string;
    emoji: string;
}

export const CATEGORIES: Category[] = [
    { id: 'personal', name: 'Personal', color: '#8B5CF6', emoji: '👤' },
    { id: 'work', name: 'Work', color: '#3B82F6', emoji: '💼' },
    { id: 'home', name: 'Home', color: '#10B981', emoji: '🏠' },
    { id: 'shopping', name: 'Shopping', color: '#F59E0B', emoji: '🛒' },
    { id: 'health', name: 'Health', color: '#EF4444', emoji: '❤️' },
    { id: 'study', name: 'Study', color: '#06B6D4', emoji: '📚' },
];

// Priority levels with colors
export interface Priority {
    id: string;
    name: string;
    color: string;
    emoji: string;
}

export const PRIORITIES: Priority[] = [
    { id: 'high', name: 'High', color: '#EF4444', emoji: '🔴' },
    { id: 'medium', name: 'Medium', color: '#F59E0B', emoji: '🟡' },
    { id: 'low', name: 'Low', color: '#10B981', emoji: '🟢' },
];

// Get category by ID
export const getCategoryById = (id: string): Category | undefined => {
    return CATEGORIES.find((cat) => cat.id === id);
};

// Get priority by ID
export const getPriorityById = (id: string): Priority | undefined => {
    return PRIORITIES.find((pri) => pri.id === id);
};
