import React, { useState } from 'react';
import {
    View,
    TextInput,
    TouchableOpacity,
    Text,
    StyleSheet,
    Keyboard,
    LayoutAnimation,
    UIManager,
    Platform,
} from 'react-native';
import { CategoryPicker } from './CategoryPicker';
import { DatePicker } from './DatePicker';
import { useLanguage } from '../contexts/LanguageContext';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface TaskInputProps {
    onAddTask: (title: string, categoryId?: string, priorityId?: string, dueDate?: Date) => void;
}

export const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
    const { t } = useLanguage();
    const [text, setText] = useState('');
    const [showPicker, setShowPicker] = useState(false);
    const [categoryId, setCategoryId] = useState<string | undefined>();
    const [priorityId, setPriorityId] = useState<string | undefined>();
    const [dueDate, setDueDate] = useState<Date | undefined>();

    const handleAdd = () => {
        if (text.trim()) {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            onAddTask(text.trim(), categoryId, priorityId, dueDate);
            setText('');
            setCategoryId(undefined);
            setPriorityId(undefined);
            setDueDate(undefined);
            setShowPicker(false);
            Keyboard.dismiss();
        }
    };

    const togglePicker = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setShowPicker(!showPicker);
    };

    const hasOptions = categoryId || priorityId || dueDate;

    return (
        <View style={styles.container}>
            <View style={styles.inputRow}>
                <TextInput
                    style={styles.input}
                    placeholder={t.addTask}
                    placeholderTextColor="#9CA3AF"
                    value={text}
                    onChangeText={setText}
                    onSubmitEditing={handleAdd}
                    returnKeyType="done"
                />
                <TouchableOpacity
                    style={[styles.optionBtn, (showPicker || hasOptions) ? styles.optionBtnActive : undefined]}
                    onPress={togglePicker}
                >
                    <Text style={styles.optionText}>⚙️</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.button, !text.trim() && styles.buttonDisabled]}
                    onPress={handleAdd}
                    disabled={!text.trim()}
                >
                    <Text style={styles.buttonText}>+</Text>
                </TouchableOpacity>
            </View>

            {/* Category/Priority/Date Picker */}
            {showPicker && (
                <View style={styles.pickerContainer}>
                    <View style={styles.pickerCard}>
                        <CategoryPicker
                            selectedCategoryId={categoryId}
                            selectedPriorityId={priorityId}
                            onCategoryChange={setCategoryId}
                            onPriorityChange={setPriorityId}
                        />
                        <View style={styles.datePickerWrapper}>
                            <DatePicker value={dueDate} onChange={setDueDate} />
                        </View>
                    </View>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    inputRow: {
        flexDirection: 'row',
        gap: 8,
    },
    input: {
        flex: 1,
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: '#1F2937',
    },
    optionBtn: {
        width: 48,
        height: 52,
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    optionBtnActive: {
        backgroundColor: '#E0E7FF',
    },
    optionText: {
        fontSize: 20,
    },
    button: {
        width: 52,
        height: 52,
        backgroundColor: '#4F46E5',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#C7D2FE',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '600',
        marginTop: -2,
    },
    pickerContainer: {
        marginTop: 12,
    },
    pickerCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    datePickerWrapper: {
        marginTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        paddingTop: 12,
    },
});
