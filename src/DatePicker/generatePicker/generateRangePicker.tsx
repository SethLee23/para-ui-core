import React, {ReactElement} from 'react';
import clsx from 'clsx';
import CloseCircleOutlined from '@para-ui/icons/CloseCircle';
import PickerArrowIcon from '@para-ui/icons/SortRight';
import DateIcon from '@para-ui/icons/Calendar';
import TimeIcon from '@para-ui/icons/Time';
import {RangePicker as RCRangePicker} from 'rc-picker';
import {GenerateConfig} from 'rc-picker/lib/generate/index';
import {
    getRangePlaceholder,
    getTimeProps,
    formatPickerValue,
    mergedLocale,
    isolationPopupPollution,
    getPopupContainer
} from '../util';
import {RangePickerProps, PickerLocale, Components, pickerFormatMap} from '.';
import ELocale from '../lang';
import GlobalContext from "@para-ui/core/GlobalContext";
import Label from "../../Label";
import HelperText from "../../HelperText";
import {$prefixCls} from "../../GlobalContext/constant";
import {UUID} from "@paraview/lib";
import { PresetDate, RangeValue } from 'rc-picker/lib/interface';
import PickerTag from '../PickerTag';

//范围选择器
export default function generateRangePicker<DateType>(generateConfig: GenerateConfig<DateType>): React.ComponentClass<RangePickerProps<DateType>> {
    class RangePicker extends React.Component<RangePickerProps<DateType>> {
        pickerRef = React.createRef<RCRangePicker<DateType>>();
        wrapRef = React.createRef<any>();
        popupRecord: HTMLElement | null = null;
        uuidRef: string = '';

        constructor(props: RangePickerProps<DateType>) {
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
                shortcuts,
                presets,
                ranges,
                shortcutsPlacement = 'left',
                getPopupContainer: customizeContainer,
                isolationPopupOnHide = false,
                ...restProps
            } = this.props;
            const {format, showTime, picker, use12Hours} = this.props as any;
            const prefixCls = `${$prefixCls}-picker`;

            let additionalOverrideProps: any = {};

            additionalOverrideProps = {
                ...additionalOverrideProps,
                ...(showTime ? getTimeProps({format, picker, ...showTime}) : {}),
                ...(picker === 'time' ? getTimeProps({format, ...this.props, picker}) : {}),
            };
            if (additionalOverrideProps.style) delete additionalOverrideProps.style;
            //格式化value
            const getValue = (value: unknown) => {
                if (!Array.isArray(value)) return value;
                let innerFormat = format ?? pickerFormatMap[picker as string];
                return value.map((v: unknown) => formatPickerValue(v, innerFormat));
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

            // presets 兼容shortcuts
            const getPresets = () => {
                if (presets) return presets.map((item) => {
                    return {
                        label: typeof item.label === 'string' ? <PickerTag>{item.label}</PickerTag> : item.label,
                        value: item.value
                    }
                });
                if (shortcuts) return shortcuts.map((item) => {
                    return {
                        label: typeof item.text === 'string' ? <PickerTag>{item.text}</PickerTag> : item.text,
                        value: (typeof item.value === 'function' ? item.value() : item.value ) as Exclude<RangeValue<DateType>, null>
                    }
                });
                return [];
            }
            let presetsList: PresetDate<Exclude<RangeValue<DateType>, null>>[] = getPresets();

            //预设时间快捷选择
            // const rangesObj: Record<string, any> = {...ranges};
            // if (shortcuts) {
            //     shortcuts.forEach(({text, value}) => {
            //         rangesObj[text] = value;
            //     });
            // }

            const hasPresets: boolean = Boolean(presetsList?.length);
            //dropdown cls
            const dropdownCls = clsx(this.uuidRef, restProps.dropdownClassName,
                `${$prefixCls}-scrollbar-small`,
                {
                    [`${prefixCls}-use12Hours`]: use12Hours,
                    [`${prefixCls}-presets-${shortcutsPlacement}`]: hasPresets
                }
            );
            //自定义面板渲染
            // const customPanelRender = (originPanel: ReactElement) => {
            //     if (!hasShortcuts || shortcutsPlacement === 'bottom' || !showTime) return originPanel;
            //     return React.Children.map(originPanel, (panel: ReactElement) => {
            //         return React.Children.map(panel.props.children, (child: ReactElement, idx: number) => {
            //             const [, c2] = panel.props.children;
            //             if (idx === 0) { //picker-panels
            //                 return <div className={'range-picker-panels-wrap'}>
            //                     {child}
            //                     {c2}
            //                 </div>
            //             }
            //             return child;
            //         })
            //     });
            // };
            //处理浮层渲染容器
            const handlePopupContainer = (triggerNode: HTMLElement) => {
                return getPopupContainer(triggerNode, customizeContainer, this);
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
                    <RCRangePicker<DateType>
                        separator={
                            <span aria-label="to" className={`${prefixCls}-separator`}>
                                <PickerArrowIcon/>
                            </span>
                        }
                        ref={this.pickerRef}
                        placeholder={getRangePlaceholder(picker, locale, placeholder)}
                        suffixIcon={picker === 'time' ? <TimeIcon/> :
                            <DateIcon className='picker-icon'/>}
                        clearIcon={<CloseCircleOutlined/>}
                        allowClear
                        {...restProps}
                        {...additionalOverrideProps}
                        defaultValue={getValue(defaultValue)}
                        value={getValue(value)}
                        // ranges={rangesObj}
                        presets={presetsList}
                        className={clsx(
                            {
                                [`${prefixCls}-borderless`]: !bordered,
                                [`${prefixCls}-error`]: error,
                                [`${prefixCls}-shortcuts-${shortcutsPlacement}`]: error,
                            }
                        )}
                        locale={locale!.lang}
                        prefixCls={prefixCls}
                        generateConfig={generateConfig}
                        prevIcon={<span className={`${prefixCls}-prev-icon`}/>}
                        nextIcon={<span className={`${prefixCls}-next-icon`}/>}
                        superPrevIcon={<span className={`${prefixCls}-super-prev-icon`}/>}
                        superNextIcon={<span className={`${prefixCls}-super-next-icon`}/>}
                        components={Components}
                        direction={'ltr'}
                        dropdownClassName={dropdownCls}
                        // panelRender={customPanelRender}
                        getPopupContainer={handlePopupContainer}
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
            let defaultLocale: any = (ELocale as any)[language || 'zh'] || ELocale['zh'];
            let newLocale = mergedLocale(outerLocale, defaultLocale);
            return (
                <>
                    {this.renderPicker(newLocale)}
                </>
            );
        }
    }

    return RangePicker;
}
