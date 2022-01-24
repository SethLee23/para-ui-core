import React from 'react';
import {GenerateConfig} from 'rc-picker/lib/generate/index';
import {
    PickerBaseProps as RCPickerBaseProps,
    PickerDateProps as RCPickerDateProps,
    PickerTimeProps as RCPickerTimeProps
} from 'rc-picker/lib/Picker';
import {
    RangePickerBaseProps as RCRangePickerBaseProps,
    RangePickerDateProps as RCRangePickerDateProps,
    RangePickerTimeProps as RCRangePickerTimeProps
} from 'rc-picker/lib/RangePicker';
import {Locale as RcPickerLocale} from 'rc-picker/lib/interface';
import PickerButton from '../PickerButton';
import PickerTag from '../PickerTag';
import generateSinglePicker from './generateSinglePicker';
import generateRangePicker from './generateRangePicker';
import zh_CN from "../locale/zh_CN";
import en_US from "../locale/en_US";

type SizeType = 'small' | 'middle' | 'large' | undefined;

export interface TimePickerLocale {
    placeholder?: string;
    rangePlaceholder?: [string, string];
}

export const Components = {button: PickerButton, rangeItem: PickerTag};
//默认属性
type InjectDefaultProps<Props> =
    Omit<Props, | 'locale' | 'generateConfig' | 'prevIcon' | 'nextIcon' | 'superPrevIcon' | 'superNextIcon' | 'hideHeader' | 'components'>
    & {
    locale?: 'zh' | 'en';
    // locale?: PickerLocale;
    size?: SizeType;
    bordered?: boolean;
    error?: boolean;
    helperText?: React.ReactNode;

};
//国际化
export const ELocale: { [index: string]: PickerLocale } = {
    'zh': zh_CN,
    'en': en_US
}
//国际化接口
export type PickerLocale = {
    lang: RcPickerLocale & AdditionalPickerLocaleLangProps;
    timePickerLocale: TimePickerLocale;
} & AdditionalPickerLocaleProps;
//额外国际化接口
export type AdditionalPickerLocaleProps = {
    dateFormat?: string;
    dateTimeFormat?: string;
    weekFormat?: string;
    monthFormat?: string;
};
//额外语言接口
export type AdditionalPickerLocaleLangProps = {
    placeholder?: string;
    yearPlaceholder?: string;
    quarterPlaceholder?: string;
    monthPlaceholder?: string;
    weekPlaceholder?: string;
    rangeYearPlaceholder?: [string, string];
    rangeMonthPlaceholder?: [string, string];
    rangeWeekPlaceholder?: [string, string];
    rangePlaceholder?: [string, string];
};

// Picker Props
export type PickerBaseProps<DateType> = InjectDefaultProps<RCPickerBaseProps<DateType>>;
export type PickerDateProps<DateType> = InjectDefaultProps<RCPickerDateProps<DateType>>;
export type PickerTimeProps<DateType> = InjectDefaultProps<RCPickerTimeProps<DateType>>;

export type PickerProps<DateType> =
    | PickerBaseProps<DateType>
    | PickerDateProps<DateType>
    | PickerTimeProps<DateType>;

// Range Picker Props
export type RangePickerBaseProps<DateType> = InjectDefaultProps<RCRangePickerBaseProps<DateType>>;
export type RangePickerDateProps<DateType> = InjectDefaultProps<RCRangePickerDateProps<DateType>>;
export type RangePickerTimeProps<DateType> = InjectDefaultProps<RCRangePickerTimeProps<DateType>>;

export type RangePickerProps<DateType> =
    | RangePickerBaseProps<DateType>
    | RangePickerDateProps<DateType>
    | RangePickerTimeProps<DateType>;

//picker 生成器
function generatePicker<DateType>(generateConfig: GenerateConfig<DateType>) {
    // =========================== Picker ===========================
    const {
        DatePicker,
        WeekPicker,
        MonthPicker,
        YearPicker,
        TimePicker,
        QuarterPicker,
    } = generateSinglePicker(generateConfig);

    //Range Picker
    const RangePicker = generateRangePicker(generateConfig);
    type MergedDatePickerType = typeof DatePicker & {
        WeekPicker: typeof WeekPicker;
        MonthPicker: typeof MonthPicker;
        YearPicker: typeof YearPicker;
        RangePicker: React.ComponentClass<RangePickerProps<DateType>>;
        TimePicker: typeof TimePicker;
        QuarterPicker: typeof QuarterPicker;
    };
    //合并类型
    const MergedDatePicker = DatePicker as MergedDatePickerType;
    MergedDatePicker.WeekPicker = WeekPicker;
    MergedDatePicker.MonthPicker = MonthPicker;
    MergedDatePicker.YearPicker = YearPicker;
    MergedDatePicker.RangePicker = RangePicker;
    MergedDatePicker.TimePicker = TimePicker;
    MergedDatePicker.QuarterPicker = QuarterPicker;

    return MergedDatePicker;
}

export default generatePicker;
