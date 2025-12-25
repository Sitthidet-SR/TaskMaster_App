declare module '@react-native-community/datetimepicker' {
    import { Component } from 'react';
    import { ViewStyle } from 'react-native';

    export interface DateTimePickerEvent {
        type: 'set' | 'dismissed';
        nativeEvent: {
            timestamp?: number;
        };
    }

    export interface DateTimePickerProps {
        value: Date;
        mode?: 'date' | 'time' | 'datetime';
        display?: 'default' | 'spinner' | 'calendar' | 'clock';
        onChange?: (event: DateTimePickerEvent, date?: Date) => void;
        minimumDate?: Date;
        maximumDate?: Date;
        style?: ViewStyle;
        is24Hour?: boolean;
    }

    export default class DateTimePicker extends Component<DateTimePickerProps> { }
}
