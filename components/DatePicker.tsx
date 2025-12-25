import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Platform,
    Modal,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useLanguage } from '../contexts/LanguageContext';

interface DatePickerProps {
    value?: Date;
    onChange: (date: Date | undefined) => void;
}

export const DatePicker: React.FC<DatePickerProps> = ({ value, onChange }) => {
    const { t, language } = useLanguage();
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [tempDate, setTempDate] = useState(value || new Date());

    const formatDate = (date: Date) => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) return t.today;
        if (date.toDateString() === tomorrow.toDateString()) return t.tomorrow;

        return date.toLocaleDateString(language === 'th' ? 'th-TH' : 'en-US', {
            day: 'numeric',
            month: 'short',
        });
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString(language === 'th' ? 'th-TH' : 'en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        });
    };

    // Android: Date picker change
    const handleDateChange = (event: any, selectedDate?: Date) => {
        if (Platform.OS === 'android') {
            setShowDatePicker(false);
            if (event.type === 'set' && selectedDate) {
                // Keep existing time, update date
                const newDate = new Date(selectedDate);
                if (value) {
                    newDate.setHours(value.getHours(), value.getMinutes());
                }
                onChange(newDate);
            }
        } else {
            if (selectedDate) {
                setTempDate(selectedDate);
            }
        }
    };

    // Android: Time picker change
    const handleTimeChange = (event: any, selectedTime?: Date) => {
        if (Platform.OS === 'android') {
            setShowTimePicker(false);
            if (event.type === 'set' && selectedTime && value) {
                const newDate = new Date(value);
                newDate.setHours(selectedTime.getHours(), selectedTime.getMinutes());
                onChange(newDate);
            }
        } else {
            if (selectedTime) {
                setTempDate(selectedTime);
            }
        }
    };

    const handleConfirm = () => {
        onChange(tempDate);
        setShowDatePicker(false);
        setShowTimePicker(false);
    };

    const handleClear = () => {
        onChange(undefined);
        setShowDatePicker(false);
        setShowTimePicker(false);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{t.dueDate}</Text>
            <View style={styles.row}>
                {/* Date Button */}
                <TouchableOpacity
                    style={[styles.dateButton, value && styles.dateButtonActive]}
                    onPress={() => {
                        setTempDate(value || new Date());
                        setShowDatePicker(true);
                    }}
                >
                    <Text style={styles.dateIcon}>📅</Text>
                    <Text style={[styles.dateText, value && styles.dateTextActive]}>
                        {value ? formatDate(value) : t.setDueDate}
                    </Text>
                </TouchableOpacity>

                {/* Time Button (only show if date is set) */}
                {value && (
                    <TouchableOpacity
                        style={[styles.timeButton, styles.dateButtonActive]}
                        onPress={() => {
                            setTempDate(value);
                            setShowTimePicker(true);
                        }}
                    >
                        <Text style={styles.dateIcon}>⏰</Text>
                        <Text style={[styles.dateText, styles.dateTextActive]}>
                            {formatTime(value)}
                        </Text>
                    </TouchableOpacity>
                )}

                {/* Clear Button */}
                {value && (
                    <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
                        <Text style={styles.clearText}>✕</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Android Date Picker */}
            {showDatePicker && Platform.OS === 'android' && (
                <DateTimePicker
                    value={tempDate}
                    mode="date"
                    display="default"
                    onChange={handleDateChange}
                    minimumDate={new Date()}
                />
            )}

            {/* Android Time Picker */}
            {showTimePicker && Platform.OS === 'android' && (
                <DateTimePicker
                    value={tempDate}
                    mode="time"
                    display="default"
                    onChange={handleTimeChange}
                    is24Hour={true}
                />
            )}

            {/* iOS Date Picker Modal */}
            {Platform.OS === 'ios' && (
                <Modal visible={showDatePicker} transparent animationType="slide">
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                                    <Text style={styles.modalCancel}>{t.cancel}</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={handleConfirm}>
                                    <Text style={styles.modalDone}>OK</Text>
                                </TouchableOpacity>
                            </View>
                            <DateTimePicker
                                value={tempDate}
                                mode="date"
                                display="spinner"
                                onChange={handleDateChange}
                                minimumDate={new Date()}
                                style={styles.iosPicker}
                            />
                        </View>
                    </View>
                </Modal>
            )}

            {/* iOS Time Picker Modal */}
            {Platform.OS === 'ios' && (
                <Modal visible={showTimePicker} transparent animationType="slide">
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <TouchableOpacity onPress={() => setShowTimePicker(false)}>
                                    <Text style={styles.modalCancel}>{t.cancel}</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={handleConfirm}>
                                    <Text style={styles.modalDone}>OK</Text>
                                </TouchableOpacity>
                            </View>
                            <DateTimePicker
                                value={tempDate}
                                mode="time"
                                display="spinner"
                                onChange={handleTimeChange}
                                style={styles.iosPicker}
                            />
                        </View>
                    </View>
                </Modal>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 8,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#6B7280',
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dateButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 10,
        backgroundColor: '#F3F4F6',
        gap: 8,
    },
    timeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 10,
        backgroundColor: '#F3F4F6',
        gap: 6,
    },
    dateButtonActive: {
        backgroundColor: '#EEF2FF',
    },
    dateIcon: {
        fontSize: 16,
    },
    dateText: {
        fontSize: 14,
        color: '#9CA3AF',
    },
    dateTextActive: {
        color: '#4F46E5',
        fontWeight: '500',
    },
    clearButton: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: '#FEE2E2',
        justifyContent: 'center',
        alignItems: 'center',
    },
    clearText: {
        color: '#DC2626',
        fontSize: 14,
        fontWeight: '600',
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingBottom: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    modalCancel: {
        fontSize: 16,
        color: '#6B7280',
    },
    modalDone: {
        fontSize: 16,
        color: '#4F46E5',
        fontWeight: '600',
    },
    iosPicker: {
        height: 200,
    },
});
