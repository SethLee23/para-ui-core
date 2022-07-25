import React from 'react';
import clsx from 'clsx';
import RCPicker from 'rc-picker';
import {PickerMode} from 'rc-picker/lib/interface';
import {GenerateConfig} from 'rc-picker/lib/generate/index';
import CloseCircleOutlined from '@para-ui/icons/CloseCircle';
import DateIcon from '@para-ui/icons/Calendar';
import TimeIcon from '@para-ui/icons/Time';
import {getPlaceholder, getPrefixCls, getTimeProps, formatPickerValue, mergedLocale} from '../util';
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

//picker
export default function generatePicker<DateType>(generateConfig: GenerateConfig<DateType>) {
    type DatePickerProps = PickerProps<DateType>;

    //生成picker
    function getPicker<InnerPickerProps extends DatePickerProps>(picker?: PickerMode, displayName?: string) {
        class Picker extends React.Component<InnerPickerProps> {
            pickerRef = React.createRef<RCPicker<DateType>>();

            constructor(props: InnerPickerProps) {
                super(props);
            }

            static contextType = GlobalContext;

            focus = () => {
                if (this.pickerRef.current) {
                    this.pickerRef.current.focus();
                }
            };

            blur = () => {
                if (this.pickerRef.current) {
                    this.pickerRef.current.blur();
                }
            };

            //渲染
            renderPicker = (locale: PickerLocale) => {
                const {
                    prefixCls: customizePrefixCls,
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
                    getPopupContainer: customizePopupContainer,
                    ...restProps
                } = this.props;
                const {format, showTime, use12Hours} = this.props as any;
                const prefixCls = getPrefixCls('picker', customizePrefixCls);

                const additionalProps = {
                    showToday: true,
                };

                let additionalOverrideProps: any = {};
                if (picker) {
                    additionalOverrideProps.picker = picker;
                }
                const mergedPicker = picker || this.props.picker;
                additionalOverrideProps = {
                    ...additionalOverrideProps,
                    ...(showTime ? getTimeProps({format, picker: mergedPicker, ...showTime}) : {}),
                    ...(mergedPicker === 'time'
                        ? getTimeProps({format, ...this.props, picker: mergedPicker})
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
                //浮层渲染容器
                const getPopupContainer = (triggerNode: HTMLElement) => {
                    let container: HTMLElement;
                    if (!customizePopupContainer) {
                        container = document.querySelector('.para-container-right')!;
                        if (!container) container = document.body;
                    } else {
                        container = customizePopupContainer(triggerNode) || document.body;
                    }
                    return container;
                };

                return (
                    <div className={clsx('paraui-picker-wrapper', className)} style={style}>
                        {renderLabel()}
                        <RCPicker<DateType>
                            ref={this.pickerRef}
                            placeholder={getPlaceholder(mergedPicker, locale, placeholder)}
                            suffixIcon={mergedPicker === 'time' ? <TimeIcon/> :
                                <DateIcon/>
                            }
                            clearIcon={<CloseCircleOutlined/>}
                            allowClear
                            {...additionalProps}
                            {...restProps}
                            {...additionalOverrideProps}
                            defaultValue={getValue(defaultValue)}
                            value={getValue(value)}
                            locale={locale!.lang}
                            className={clsx(
                                {
                                    [`${prefixCls}-borderless`]: !bordered,
                                    'paraui-picker-error': error
                                }
                            )}
                            prefixCls={prefixCls}
                            generateConfig={generateConfig}
                            prevIcon={<span className={`${prefixCls}-prev-icon`}/>}
                            nextIcon={<span className={`${prefixCls}-next-icon`}/>}
                            superPrevIcon={<span className={`${prefixCls}-super-prev-icon`}/>}
                            superNextIcon={<span className={`${prefixCls}-super-next-icon`}/>}
                            components={Components}
                            direction={'ltr'}
                            getPopupContainer={getPopupContainer}
                            dropdownClassName={clsx(restProps.dropdownClassName, use12Hours && 'paraui-picker-use12Hours', 'paraui-scrollbar-small')}
                        />
                        <HelperText error={error} helperText={helperText}/>
                    </div>
                );
            };

            render() {
                //国际化
                let {language, locale} = this.context;
                let outerLocale: any = {};
                if (locale) {
                    let t = locale[language || 'zh'];
                    if (t) outerLocale = t['DatePicker'];
                }
                //默认locale
                let defaultLocale: any = (ELocale as any)[language || 'zh'];
                let newLocale = mergedLocale(outerLocale, defaultLocale);
                return (
                    <>
                        {this.renderPicker(newLocale)}
                    </>
                );
            }
        }

        return Picker as React.ComponentClass<InnerPickerProps>;
    }

    const DatePicker = getPicker<DatePickerProps>();
    const WeekPicker = getPicker<Omit<PickerDateProps<DateType>, 'picker'>>('week', 'WeekPicker');
    const MonthPicker = getPicker<Omit<PickerDateProps<DateType>, 'picker'>>('month', 'MonthPicker');
    const YearPicker = getPicker<Omit<PickerDateProps<DateType>, 'picker'>>('year', 'YearPicker');
    const TimePicker = getPicker<Omit<PickerTimeProps<DateType>, 'picker'>>('time', 'TimePicker');
    const QuarterPicker = getPicker<Omit<PickerTimeProps<DateType>, 'picker'>>('quarter', 'QuarterPicker');

    return {DatePicker, WeekPicker, MonthPicker, YearPicker, TimePicker, QuarterPicker};
}
