import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from 'react-native';
import { CATEGORIES, PRIORITIES } from '../constants/categories';
import { useLanguage } from '../contexts/LanguageContext';

interface CategoryPickerProps {
    selectedCategoryId?: string;
    selectedPriorityId?: string;
    onCategoryChange: (categoryId: string | undefined) => void;
    onPriorityChange: (priorityId: string | undefined) => void;
}

export const CategoryPicker: React.FC<CategoryPickerProps> = ({
    selectedCategoryId,
    selectedPriorityId,
    onCategoryChange,
    onPriorityChange,
}) => {
    const { t } = useLanguage();

    // Get translated category names
    const getCategoryName = (id: string) => {
        const names: Record<string, string> = {
            personal: t.personal,
            work: t.work,
            home: t.home,
            shopping: t.shopping,
            health: t.health,
            study: t.study,
        };
        return names[id] || id;
    };

    // Get translated priority names
    const getPriorityName = (id: string) => {
        const names: Record<string, string> = {
            high: t.high,
            medium: t.medium,
            low: t.low,
        };
        return names[id] || id;
    };

    return (
        <View style={styles.container}>
            {/* Categories */}
            <Text style={styles.label}>{t.category}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollRow}>
                <View style={styles.row}>
                    {CATEGORIES.map((cat) => (
                        <TouchableOpacity
                            key={cat.id}
                            style={[
                                styles.chip,
                                selectedCategoryId === cat.id && { backgroundColor: cat.color },
                            ]}
                            onPress={() =>
                                onCategoryChange(selectedCategoryId === cat.id ? undefined : cat.id)
                            }
                        >
                            <Text style={styles.chipEmoji}>{cat.emoji}</Text>
                            <Text
                                style={[
                                    styles.chipText,
                                    selectedCategoryId === cat.id && styles.chipTextActive,
                                ]}
                            >
                                {getCategoryName(cat.id)}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            {/* Priorities */}
            <Text style={styles.label}>{t.priority}</Text>
            <View style={styles.row}>
                {PRIORITIES.map((pri) => (
                    <TouchableOpacity
                        key={pri.id}
                        style={[
                            styles.chip,
                            selectedPriorityId === pri.id && { backgroundColor: pri.color },
                        ]}
                        onPress={() =>
                            onPriorityChange(selectedPriorityId === pri.id ? undefined : pri.id)
                        }
                    >
                        <Text style={styles.chipEmoji}>{pri.emoji}</Text>
                        <Text
                            style={[
                                styles.chipText,
                                selectedPriorityId === pri.id && styles.chipTextActive,
                            ]}
                        >
                            {getPriorityName(pri.id)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {},
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#6B7280',
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    scrollRow: {
        marginBottom: 12,
    },
    row: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 4,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
        gap: 4,
    },
    chipEmoji: {
        fontSize: 14,
    },
    chipText: {
        fontSize: 13,
        color: '#374151',
        fontWeight: '500',
    },
    chipTextActive: {
        color: '#FFFFFF',
    },
});
