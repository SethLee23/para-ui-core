import React, { forwardRef, useImperativeHandle } from 'react';
import clsx from 'clsx';
import RCPicker from 'rc-picker';
import { PickerMode, PresetDate } from 'rc-picker/lib/interface';
import { GenerateConfig } from 'rc-picker/lib/generate/index';
import CloseCircleOutlined from "@para-ui/icons/CloseCircleF";
import DateIcon from '@para-ui/icons/Calendar';
import TimeIcon from '@para-ui/icons/Time';
import {
    getPlaceholder,
    getTimeProps,
    formatPickerValue,
    mergedLocale,
    isolationPopupPollution,
    getPopupContainer
} from '../util';
import {
    PickerProps,
    PickerLocale,
    PickerDateProps,
    PickerTimeProps,
    Components,
    pickerFormatMap
} from '.';
import ELocale from '../lang';
import GlobalContext from "@para-ui/core/GlobalContext";
import Label from "../../Label";
import HelperText from "../../HelperText";
import { $prefixCls } from "../../GlobalContext/constant";
import { UUID } from '@paraview/lib';
import PickerTag from '../PickerTag';
import type { CommonPickerMethods, DatePickRef, PickerComponentClass } from './interface';
import Tooltip from "../../Tooltip";


export default function generatePicker<DateType>(generateConfig: GenerateConfig<DateType>) {

    type DatePickerProps = PickerProps<DateType>;
    type TimePickerProps = PickerTimeProps<DateType>;

    // 
    function getPicker<InnerPickerProps extends DatePickerProps>(
        picker?: PickerMode,
        displayName?: string,
    ) {
        const consumerName = displayName === 'TimePicker' ? 'timePicker' : 'datePicker';
        const Picker = forwardRef<DatePickRef<DateType> | CommonPickerMethods, InnerPickerProps>(
            (props, ref) => {
                const {
                    className,
                    size: customizeSize,
                    bordered = true,
                    placeholder,
                    error = false,
                    helperText,
                    style,
                    value,
                    defaultValue,
                    label = '',
                    labelTooltip,
                    required = false,
                    presets,
                    getPopupContainer: customizeContainer,
                    isolationPopupOnHide = false,
                    disabled,
                    disabledTooltip,
                    ...restProps
                } = props;

                const innerRef = React.useRef<RCPicker<DateType>>(null);
                const wrapRef = React.useRef<any>();

                const { format, showTime, use12Hours } = props as any;
                const prefixCls = `${$prefixCls}-picker`;

                const uuidRef = React.useMemo(() => UUID(), []);

                //国际化
                const { language, locale } = React.useContext(GlobalContext);
                let outerLocale: any = {};
                if (locale) {
                    let t = locale[language || 'zh'];
                    if (t) outerLocale = t['DatePicker'];
                }
                //默认locale
                let defaultLocale: any = (ELocale as any)[language || 'zh'] || ELocale['zh'];
                let newLocale = mergedLocale(outerLocale, defaultLocale);

                

                const additionalProps = {
                    showToday: true,
                };

                let additionalOverrideProps: any = {};
                if (picker) {
                    additionalOverrideProps.picker = picker;
                }
                const mergedPicker = picker || props.picker;
                additionalOverrideProps = {
                    ...additionalOverrideProps,
                    ...(showTime ? getTimeProps({ format, picker: mergedPicker, ...showTime }) : {}),
                    ...(mergedPicker === 'time'
                        ? getTimeProps({ format, ...props, picker: mergedPicker })
                        : {}),
                };
                if (additionalOverrideProps.style) delete additionalOverrideProps.style;
                //格式化value
                const getValue = (value: unknown) => {
                    let innerFormat = format ?? pickerFormatMap[mergedPicker as string];
                    return formatPickerValue(value, innerFormat);
                };
                //渲染label
                const renderLabel = () => {
                    if (label || required) {
                        return (
                            <Label
                                label={label}
                                required={required}
                                {...labelTooltip}
                            />
                        );
                    }
                    return null;
                };


                useImperativeHandle(ref, () => ({
                    focus: () => innerRef.current?.focus(),
                    blur: () => innerRef.current?.blur(),
                }));


                // presets 兼容shortcuts
                const getPresets = () => {
                    if (presets) return presets.map((item) => {
                        return {
                            label: typeof item.label === 'string' ? <PickerTag>{item.label}</PickerTag> : item.label,
                            value: item.value
                        }
                    });
                    return [];
                }
                let presetsList: PresetDate<DateType>[] = getPresets();

                //处理浮层渲染容器
                const handlePopupContainer = (triggerNode: HTMLElement) => {
                    return getPopupContainer(triggerNode, customizeContainer, wrapRef);
                };
                //open change
                const handleOpenChange = (open: boolean) => {
                    restProps.onOpenChange?.(open);
                    if (isolationPopupOnHide) { //关闭时隔离dom污染
                        isolationPopupPollution(open, uuidRef);
                    }
                };

                const renderPicker = () => {
                    const component =  (
                        <div ref={wrapRef} className={clsx(`${prefixCls}-wrapper`, className)} style={style}>
                            {renderLabel()}
                            <RCPicker<DateType>
                                ref={innerRef}
                                placeholder={getPlaceholder(mergedPicker, newLocale, placeholder)}
                                suffixIcon={mergedPicker === 'time' ? <TimeIcon /> :
                                    <DateIcon />
                                }
                                clearIcon={<CloseCircleOutlined />}
                                allowClear
                                disabled={disabled}
                                {...additionalProps}
                                {...restProps}
                                {...additionalOverrideProps}
                                defaultValue={getValue(defaultValue)}
                                value={getValue(value)}
                                locale={newLocale!.lang}
                                className={clsx(
                                    {
                                        [`${prefixCls}-borderless`]: !bordered,
                                        [`${prefixCls}-error`]: error
                                    }
                                )}
                                prefixCls={prefixCls}
                                presets={presetsList}
                                generateConfig={generateConfig}
                                prevIcon={<span className={`${prefixCls}-prev-icon`} />}
                                nextIcon={<span className={`${prefixCls}-next-icon`} />}
                                superPrevIcon={<span className={`${prefixCls}-super-prev-icon`} />}
                                superNextIcon={<span className={`${prefixCls}-super-next-icon`} />}
                                components={Components}
                                direction={'ltr'}
                                dropdownClassName={clsx(uuidRef, restProps.dropdownClassName, use12Hours && `${prefixCls}-use12Hours`, `${$prefixCls}-scrollbar-small`)}
                                getPopupContainer={handlePopupContainer}
                                onOpenChange={handleOpenChange}
                            />
                            <HelperText error={error} helperText={helperText} />
                        </div>
                    )
                    if(disabled && disabledTooltip) {
                        return (
                            <Tooltip
                                disabled={true}
                                {...disabledTooltip}
                            >
                                {component}
                            </Tooltip>
                        )
                    }
                    return component;
                }

                return renderPicker();


            }
        );
        return Picker as unknown as PickerComponentClass<InnerPickerProps>;
    }

    const DatePicker = getPicker<DatePickerProps>();
    const WeekPicker = getPicker<Omit<DatePickerProps, 'picker'>>('week', 'WeekPicker');
    const MonthPicker = getPicker<Omit<DatePickerProps, 'picker'>>('month', 'MonthPicker');
    const YearPicker = getPicker<Omit<DatePickerProps, 'picker'>>('year', 'YearPicker');
    const TimePicker = getPicker<TimePickerProps>('time', 'TimePicker');
    const QuarterPicker = getPicker<TimePickerProps>('quarter', 'QuarterPicker');

    return { DatePicker, WeekPicker, MonthPicker, YearPicker, TimePicker, QuarterPicker };
}
