import {PickerMode} from 'rc-picker/lib/interface';
import {PickerLocale} from './generatePicker';
import {SharedTimeProps} from "rc-picker/lib/panels/TimePanel";
import moment from "moment";

export function getPlaceholder(
    picker: PickerMode | undefined,
    locale: PickerLocale,
    customizePlaceholder?: string,
): string {
    if (customizePlaceholder !== undefined) {
        return customizePlaceholder;
    }

    if (picker === 'year' && locale.lang.yearPlaceholder) {
        return locale.lang.yearPlaceholder;
    }
    if (picker === 'quarter' && locale.lang.quarterPlaceholder) {
        return locale.lang.quarterPlaceholder;
    }
    if (picker === 'month' && locale.lang.monthPlaceholder) {
        return locale.lang.monthPlaceholder;
    }
    if (picker === 'week' && locale.lang.weekPlaceholder) {
        return locale.lang.weekPlaceholder;
    }
    if (picker === 'time' && locale.timePickerLocale.placeholder) {
        return locale!.timePickerLocale.placeholder;
    }
    return locale.lang.placeholder!;
}

export function getRangePlaceholder(
    picker: PickerMode | undefined,
    locale: PickerLocale,
    customizePlaceholder?: [string, string],
) {
    if (customizePlaceholder !== undefined) {
        return customizePlaceholder;
    }

    if (picker === 'year' && locale.lang.yearPlaceholder) {
        return locale.lang.rangeYearPlaceholder;
    }
    if (picker === 'month' && locale.lang.monthPlaceholder) {
        return locale.lang.rangeMonthPlaceholder;
    }
    if (picker === 'week' && locale.lang.weekPlaceholder) {
        return locale.lang.rangeWeekPlaceholder;
    }
    if (picker === 'time' && locale.timePickerLocale.placeholder) {
        return locale!.timePickerLocale.rangePlaceholder;
    }
    return locale.lang.rangePlaceholder;
}

export function getPrefixCls(suffixCls?: string, customizePrefixCls?: string) {
    if (customizePrefixCls) return customizePrefixCls;
    return suffixCls ? `paraui-${suffixCls}` : 'paraui';
}

function toArray<T>(list: T | T[]): T[] {
    if (!list) {
        return [];
    }
    return Array.isArray(list) ? list : [list];
}

export function getTimeProps<DateType>(props: { format?: string; picker?: PickerMode } & SharedTimeProps<DateType>) {
    const {format, picker, showHour, showMinute, showSecond, use12Hours} = props;
    const firstFormat = toArray(format)[0];
    const showTimeObj: SharedTimeProps<DateType> = {...props};
    if (firstFormat && typeof firstFormat === 'string') {
        if (!firstFormat.includes('s') && showSecond === undefined) {
            showTimeObj.showSecond = false;
        }
        if (!firstFormat.includes('m') && showMinute === undefined) {
            showTimeObj.showMinute = false;
        }
        if (!firstFormat.includes('H') && !firstFormat.includes('h') && showHour === undefined) {
            showTimeObj.showHour = false;
        }

        if ((firstFormat.includes('a') || firstFormat.includes('A')) && use12Hours === undefined) {
            showTimeObj.use12Hours = true;
        }
    }

    if (picker === 'time') {
        return showTimeObj;
    }

    if (typeof firstFormat === 'function') {
        delete showTimeObj.format;
    }

    return {
        showTime: showTimeObj,
    };
}

export function formatPickerValue(value: unknown, format?: string) {
    if (typeof value === 'string') {
        if (value === '') return null;
        if (format) {
            if (moment(value, format).isValid())
                return moment(value, format);
        } else {
            if (moment(value).isValid())
                return moment(value);
        }
        return null;
    }
    return value;
}

export function mergedLocale(locale: { lang: any; timeLang: any }, defaultLocale: PickerLocale) {
    let lang = {...defaultLocale?.lang, ...locale?.lang};
    let timePickerLocale = {...defaultLocale?.timePickerLocale, ...locale?.timeLang};
    return {lang, timePickerLocale}
}
