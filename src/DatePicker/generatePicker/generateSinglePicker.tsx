import React from 'react';
import clsx from 'clsx';
import RCPicker from 'rc-picker';
import {PickerMode} from 'rc-picker/lib/interface';
import {GenerateConfig} from 'rc-picker/lib/generate/index';
import CloseCircleOutlined from '@para-ui/icons/CloseCircle';
import DateIcon from '@para-ui/icons/Calendar';
import TimeIcon from '@para-ui/icons/Time';
import {getPlaceholder, getTimeProps, formatPickerValue, mergedLocale, isolationPopupPollution} from '../util';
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
import {$prefixCls} from "../../GlobalContext/constant";
import {getNearestOverflowAncestor} from "../../GlobalContext/usePopupContainer";
import {UUID} from '@paraview/lib';

//picker
export default function generatePicker<DateType>(generateConfig: GenerateConfig<DateType>) {
    type DatePickerProps = PickerProps<DateType>;

    //生成picker
    function getPicker<InnerPickerProps extends DatePickerProps>(picker?: PickerMode, displayName?: string) {
        class Picker extends React.Component<InnerPickerProps> {
            pickerRef = React.createRef<RCPicker<DateType>>();
            wrapRef = React.createRef<any>();
            popupRecord: HTMLElement | null = null;
            uuidRef: string = '';

            constructor(props: InnerPickerProps) {
                super(props);
                this.uuidRef = UUID();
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

            componentWillUnmount() {
                if (this.popupRecord) this.popupRecord.style.position = '';
            };

            //渲染
            renderPicker = (locale: PickerLocale) => {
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
                    getPopupContainer: customizeContainer,
                    isolationPopupOnHide = false,
                    ...restProps
                } = this.props;
                const {format, showTime, use12Hours} = this.props as any;
                const prefixCls = `${$prefixCls}-picker`;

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
                    if (!customizeContainer) {
                        let rootNode = this.wrapRef.current;
                        if (rootNode) {
                            container = getNearestOverflowAncestor(rootNode);
                        } else {
                            container = document.body;
                        }
                        if (window.getComputedStyle(container)?.position === 'static') {
                            container.style.position = 'relative';
                        }
                        this.popupRecord = container;
                    } else {
                        container = customizeContainer(triggerNode) || document.body;
                    }
                    return container;
                };
                //open change
                const handleOpenChange = (open: boolean) => {
                    restProps.onOpenChange?.(open);
                    if (isolationPopupOnHide) { //关闭时隔离dom污染
                        isolationPopupPollution(open, this.uuidRef);
                    }
                };

                return (
                    <div ref={this.wrapRef} className={clsx(`${prefixCls}-wrapper`, className)} style={style}>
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
                                    [`${prefixCls}-error`]: error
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
                            dropdownClassName={clsx(this.uuidRef, restProps.dropdownClassName, use12Hours && `${prefixCls}-use12Hours`, `${$prefixCls}-scrollbar-small`)}
                            getPopupContainer={getPopupContainer}
                            onOpenChange={handleOpenChange}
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
