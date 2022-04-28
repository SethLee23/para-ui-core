import React, {ReactNode} from 'react';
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
// import zh_CN from "../lang/zh_CN";
// import en_US from "../lang/en_US";
import {Moment} from "moment";
import {LabelTooltipProps} from "../../Label";

type SizeType = 'small' | 'medium' | 'large' | undefined;

export interface TimePickerLocale {
    placeholder?: string;
    rangePlaceholder?: [string, string];
}

export type NullableDateType<DateType> = DateType | null | undefined | string;
export type Value<DateType> = NullableDateType<DateType>;
export type RangeValue<DateType> = [NullableDateType<DateType>, NullableDateType<DateType>] | null;

export const Components = {button: PickerButton, rangeItem: PickerTag};
//默认属性
type InjectDefaultProps<Props, Type> = Omit<Props, | 'locale' | 'generateConfig' | 'prevIcon' |
    'nextIcon' | 'superPrevIcon' | 'superNextIcon'
    | 'hideHeader' | 'components' | 'value' | 'defaultValue'> & {
    locale?: 'zh' | 'en';
    // locale?: PickerLocale;
    size?: SizeType;
    bordered?: boolean;
    error?: boolean;
    helperText?: React.ReactNode;
    value?: Type extends 'range' ? RangeValue<Moment> : NullableDateType<Moment>;
    defaultValue?: Type extends 'range' ? RangeValue<Moment> : NullableDateType<Moment>;
    /** 标题 */
    label?: ReactNode;
    /** 帮助提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 是否必填 */
    required?: boolean;
};
//format map
export const pickerFormatMap: { [index: string]: string } = {
    'year': 'YYYY',
    'quarter': 'YYYY-QQ',
    'month': 'YYYY-MM',
    'week': 'YYYY-WW',
    'time': 'HH:mm:ss'
};
//国际化
// export const ELocale: { [index: string]: PickerLocale } = {
//     'zh': zh_CN,
//     'en': en_US
// };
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
export type PickerBaseProps<DateType> = InjectDefaultProps<RCPickerBaseProps<DateType>, ''>;
export type PickerDateProps<DateType> = InjectDefaultProps<RCPickerDateProps<DateType>, ''>;
export type PickerTimeProps<DateType> = InjectDefaultProps<RCPickerTimeProps<DateType>, ''>;

export type PickerProps<DateType> =
    | PickerBaseProps<DateType>
    | PickerDateProps<DateType>
    | PickerTimeProps<DateType>;

// Range Picker Props
export type RangePickerBaseProps<DateType> = InjectDefaultProps<RCRangePickerBaseProps<DateType>, 'range'>;
export type RangePickerDateProps<DateType> = InjectDefaultProps<RCRangePickerDateProps<DateType>, 'range'>;
export type RangePickerTimeProps<DateType> = InjectDefaultProps<RCRangePickerTimeProps<DateType>, 'range'>;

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
