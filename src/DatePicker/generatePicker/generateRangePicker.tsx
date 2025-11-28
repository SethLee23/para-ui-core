import React, { useImperativeHandle, forwardRef } from 'react';
import clsx from 'clsx';
import CloseCircleOutlined from '@para-ui/icons/CloseCircleF';
import PickerArrowIcon from '@para-ui/icons/SortRight';
import DateIcon from '@para-ui/icons/Calendar';
import TimeIcon from '@para-ui/icons/Time';
import { RangePicker as RCRangePicker } from 'rc-picker';
import { GenerateConfig } from 'rc-picker/lib/generate/index';
import {
    getRangePlaceholder,
    getTimeProps,
    formatPickerValue,
    mergedLocale,
    isolationPopupPollution,
    getPopupContainer
} from '../util';
import { RangePickerProps, Components, pickerFormatMap } from '.';
import ELocale from '../lang';
import GlobalContext from '../../GlobalContext';
import Label from '../../Label';
import HelperText from '../../HelperText';
import { $prefixCls } from '../../GlobalContext/constant';
import { UUID } from '@paraview/lib';
import { PresetDate, RangeValue } from 'rc-picker/lib/interface';
import PickerTag from '../PickerTag';
import type { CommonPickerMethods, PickerComponentClass } from './interface';
import Tooltip from '../../Tooltip';

//范围选择器

export default function generateRangePicker<DateType>(generateConfig: GenerateConfig<DateType>) {
    type InternalRangePickerProps = RangePickerProps<DateType> & {};
    type DateRangePickerProps = RangePickerProps<DateType> & {
        /**
         * @deprecated `dropdownClassName` is deprecated which will be removed in next major
         *   version.Please use `popupClassName` instead.
         */
        dropdownClassName?: string;
        popupClassName?: string;
    };

    const RangePicker = forwardRef<InternalRangePickerProps | CommonPickerMethods, DateRangePickerProps>(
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
                shortcuts,
                presets,
                ranges,
                shortcutsPlacement = 'left',
                getPopupContainer: customizeContainer,
                isolationPopupOnHide = false,
                disabled,
                disabledTooltip,
                ...restProps
            } = props;
            const { format, showTime, picker, use12Hours } = props as any;
            const innerRef = React.useRef<RCRangePicker<DateType>>(null);
            const wrapRef = React.useRef<any>();
            const uuidRef = React.useMemo(() => UUID(), []);
            const prefixCls = `${$prefixCls}-picker`;

            //国际化
            const { language, locale } = React.useContext(GlobalContext);
            let outerLocale: any = {};
            if (locale) {
                const t = locale[language || 'zh'];
                if (t) outerLocale = t['DatePicker'];
            }
            //默认locale
            const defaultLocale: any = (ELocale as any)[language || 'zh'] || ELocale['zh'];
            const newLocale = mergedLocale(outerLocale, defaultLocale);

            let additionalOverrideProps: any = {};

            additionalOverrideProps = {
                ...additionalOverrideProps,
                ...(showTime ? getTimeProps({ format, picker, ...showTime }) : {}),
                ...(picker === 'time' ? getTimeProps({ format, ...props, picker }) : {})
            };
            if (additionalOverrideProps.style) delete additionalOverrideProps.style;
            //格式化value
            const getValue = (value: unknown) => {
                if (!Array.isArray(value)) return value;
                const innerFormat = format ?? pickerFormatMap[picker as string];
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

            useImperativeHandle(ref, () => ({
                focus: () => innerRef.current?.focus(),
                blur: () => innerRef.current?.blur()
            }));

            // presets 兼容shortcuts
            const getPresets = () => {
                if (presets)
                    return presets.map(item => {
                        return {
                            label: typeof item.label === 'string' ? <PickerTag>{item.label}</PickerTag> : item.label,
                            value: item.value
                        };
                    });
                if (shortcuts)
                    return shortcuts.map(item => {
                        return {
                            label: typeof item.text === 'string' ? <PickerTag>{item.text}</PickerTag> : item.text,
                            value: (typeof item.value === 'function' ? item.value() : item.value) as Exclude<
                                RangeValue<DateType>,
                                null
                            >
                        };
                    });
                return [];
            };
            const presetsList: PresetDate<Exclude<RangeValue<DateType>, null>>[] = getPresets();

            const hasPresets: boolean = Boolean(presetsList?.length);
            //dropdown cls
            const dropdownCls = clsx(uuidRef, restProps.dropdownClassName, `${$prefixCls}-scrollbar-small`, {
                [`${prefixCls}-use12Hours`]: use12Hours,
                [`${prefixCls}-presets-${shortcutsPlacement}`]: hasPresets
            });

            //处理浮层渲染容器
            const handlePopupContainer = (triggerNode: HTMLElement) => {
                return getPopupContainer(triggerNode, customizeContainer, wrapRef);
            };
            //open change
            const handleOpenChange = (open: boolean) => {
                restProps.onOpenChange?.(open);
                if (isolationPopupOnHide) {
                    //关闭时隔离dom污染
                    isolationPopupPollution(open, uuidRef);
                }
                if(!open) {
                    innerRef.current?.blur()
                }
            };

            const renderPicker = () => {
                const component = (
                    <div
                        ref={wrapRef}
                        className={clsx(`${prefixCls}-wrapper`, className)}
                        style={style}
                    >
                        {renderLabel()}
                        <RCRangePicker<DateType>
                            separator={
                                <span
                                    aria-label="to"
                                    className={`${prefixCls}-separator`}
                                >
                                    <PickerArrowIcon />
                                </span>
                            }
                            ref={innerRef}
                            placeholder={getRangePlaceholder(picker, newLocale, placeholder)}
                            suffixIcon={picker === 'time' ? <TimeIcon /> : <DateIcon className="picker-icon" />}
                            clearIcon={<CloseCircleOutlined />}
                            allowClear
                            disabled={disabled}
                            {...restProps}
                            {...additionalOverrideProps}
                            defaultValue={getValue(defaultValue)}
                            value={getValue(value)}
                            // ranges={rangesObj}
                            presets={presetsList}
                            className={clsx({
                                [`${prefixCls}-borderless`]: !bordered,
                                [`${prefixCls}-error`]: error,
                                [`${prefixCls}-shortcuts-${shortcutsPlacement}`]: error
                            })}
                            locale={newLocale!.lang}
                            prefixCls={prefixCls}
                            generateConfig={generateConfig}
                            prevIcon={<span className={`${prefixCls}-prev-icon`} />}
                            nextIcon={<span className={`${prefixCls}-next-icon`} />}
                            superPrevIcon={<span className={`${prefixCls}-super-prev-icon`} />}
                            superNextIcon={<span className={`${prefixCls}-super-next-icon`} />}
                            components={Components}
                            direction={'ltr'}
                            dropdownClassName={dropdownCls}
                            // panelRender={customPanelRender}
                            getPopupContainer={handlePopupContainer}
                            onOpenChange={handleOpenChange}
                        />
                        <HelperText
                            error={error}
                            helperText={helperText}
                        />
                    </div>
                );

                if (disabled && disabledTooltip) {
                    return (
                        <Tooltip
                            disabled={true}
                            {...disabledTooltip}
                        >
                            {component}
                        </Tooltip>
                    );
                }
                return component;
            };

            return renderPicker();
        }
    );

    return RangePicker as unknown as PickerComponentClass<DateRangePickerProps>;
}
