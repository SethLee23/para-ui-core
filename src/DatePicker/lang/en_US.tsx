import CalendarLocale from 'rc-picker/lib/locale/en_US';
import TimePickerLocale from '../../TimePicker/locale/en_US';
import {PickerLocale} from '../generatePicker';

// Merge into a locale object
const locale: PickerLocale = {
    lang: {
        placeholder: 'Select date',
        yearPlaceholder: 'Select year',
        quarterPlaceholder: 'Select quarter',
        monthPlaceholder: 'Select month',
        weekPlaceholder: 'Select week',
        rangePlaceholder: ['Start date', 'End date'],
        rangeYearPlaceholder: ['Start year', 'End year'],
        rangeMonthPlaceholder: ['Start month', 'End month'],
        rangeWeekPlaceholder: ['Start week', 'End week'],
        ...CalendarLocale,
        today: 'Today',
        now: 'Now',
        ok: 'Ok'
    },
    timePickerLocale: {
        ...TimePickerLocale,
    },
};

export default locale;
