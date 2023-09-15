import React, { ReactNode } from "react";
import { GenerateConfig } from "rc-picker/lib/generate/index";
import {
    PickerBaseProps as RCPickerBaseProps,
    PickerDateProps as RCPickerDateProps,
    PickerTimeProps as RCPickerTimeProps,
} from "rc-picker/lib/Picker";
import {
    RangePickerBaseProps as RCRangePickerBaseProps,
    RangePickerDateProps as RCRangePickerDateProps,
    RangePickerTimeProps as RCRangePickerTimeProps,
} from "rc-picker/lib/RangePicker";
import { Locale as RcPickerLocale } from "rc-picker/lib/interface";
import PickerButton from "../PickerButton";
import PickerTag from "../PickerTag";
import generateSinglePicker from "./generateSinglePicker";
import generateRangePicker from "./generateRangePicker";
import { Dayjs } from "dayjs";
import { LabelTooltipProps } from "../../Label";
import { TooltipProps } from "../../Tooltip";

//shortcut 类型
export type ShortcutType = {
    text: string;
    value: Dayjs[] | (() => Dayjs[]);
};

//大小
type SizeType = "small" | "medium" | "large" | undefined;

export interface TimePickerLocale {
    placeholder?: string;
    rangePlaceholder?: [string, string];
}

//非空value
export type NullableDateType<DateType> = DateType | null | undefined | string;
export type Value<DateType> = NullableDateType<DateType>;
export type RangeValue<DateType> =
    | [NullableDateType<DateType>, NullableDateType<DateType>]
    | null;
//内部自定义组件
export const Components = { button: PickerButton, rangeItem: PickerTag };
//默认属性
type InjectDefaultProps<Props, Type> = Omit<
    Props,
    | "locale"
    | "generateConfig"
    | "prevIcon"
    | "nextIcon"
    | "superPrevIcon"
    | "superNextIcon"
    | "hideHeader"
    | "components"
    | "value"
    | "defaultValue"
> & {
    /** 国际化 */
    locale?: "zh" | "en";
    /** 大小 */
    size?: SizeType;
    /** 显示边框 */
    bordered?: boolean;
    /** 显示错误 */
    error?: boolean;
    /** 帮助文本 */
    helperText?: ReactNode;
    /** value */
    value?: Type extends "range" ? RangeValue<Dayjs> : NullableDateType<Dayjs>;
    /** 默认值 */
    defaultValue?: Type extends "range"
        ? RangeValue<Dayjs>
        : NullableDateType<Dayjs>;
    /** 标题 */
    label?: ReactNode;
    /** 帮助提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 是否必填 */
    required?: boolean;
    /** 关闭时是否把弹框定位至屏幕之外，隔离dom污染，默认false */
    isolationPopupOnHide?: boolean;
    /**
     * 禁用提示
     */
    disabledTooltip?: Omit<TooltipProps, "title" | "children">;
};
//format map
export const pickerFormatMap: { [index: string]: string } = {
    year: "YYYY",
    quarter: "YYYY-QQ",
    month: "YYYY-MM",
    week: "YYYY-WW",
    time: "HH:mm:ss",
};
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
export type PickerBaseProps<DateType> = InjectDefaultProps<
    RCPickerBaseProps<DateType>,
    ""
>;
export type PickerDateProps<DateType> = InjectDefaultProps<
    RCPickerDateProps<DateType>,
    ""
>;
export type PickerTimeProps<DateType> = InjectDefaultProps<
    RCPickerTimeProps<DateType>,
    ""
>;
// picker 联合属性
export type PickerProps<DateType> =
    | PickerBaseProps<DateType>
    | PickerDateProps<DateType>
    | PickerTimeProps<DateType>;

// Range Picker Props
export type RangePickerBaseProps<DateType> = InjectDefaultProps<
    RCRangePickerBaseProps<DateType>,
    "range"
>;
export type RangePickerDateProps<DateType> = InjectDefaultProps<
    RCRangePickerDateProps<DateType>,
    "range"
>;
export type RangePickerTimeProps<DateType> = InjectDefaultProps<
    RCRangePickerTimeProps<DateType>,
    "range"
>;
// range picker 联合属性
export type RangePickerProps<DateType> = (
    | RangePickerBaseProps<DateType>
    | RangePickerDateProps<DateType>
    | RangePickerTimeProps<DateType>
) & {
    /** 预设时间范围快捷选择 */
    /** @deprecated Please use `presets` instead */
    shortcuts?: ShortcutType[];
    /** 预设范围选择面板位置 */
    shortcutsPlacement?: "left" | "right";
};

//picker 生成器
function generatePicker<DateType>(generateConfig: GenerateConfig<DateType>) {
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
    //merge picker type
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
