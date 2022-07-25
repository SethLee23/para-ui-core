import React from 'react';
import clsx from 'clsx';
import CloseCircleOutlined from '@para-ui/icons/CloseCircle';
import PickerArrowIcon from '@para-ui/icons/SortRight';
import DateIcon from '@para-ui/icons/Calendar';
import TimeIcon from '@para-ui/icons/Time';
import {RangePicker as RCRangePicker} from 'rc-picker';
import {GenerateConfig} from 'rc-picker/lib/generate/index';
import {getPrefixCls, getRangePlaceholder, getTimeProps, formatPickerValue, mergedLocale} from '../util';
import {RangePickerProps, PickerLocale, Components, pickerFormatMap} from '.';
import ELocale from '../lang';
import GlobalContext from "@para-ui/core/GlobalContext";
import Label from "../../Label";
import HelperText from "../../HelperText";

//范围选择器
export default function generateRangePicker<DateType>(generateConfig: GenerateConfig<DateType>): React.ComponentClass<RangePickerProps<DateType>> {
    class RangePicker extends React.Component<RangePickerProps<DateType>> {

        pickerRef = React.createRef<RCRangePicker<DateType>>();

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
            const {format, showTime, picker, use12Hours} = this.props as any;
            const prefixCls = getPrefixCls('picker', customizePrefixCls);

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
                        className={clsx(
                            {
                                [`${prefixCls}-borderless`]: !bordered,
                                'paraui-picker-error': error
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

    return RangePicker;
}
