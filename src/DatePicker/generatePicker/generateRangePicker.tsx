import React from 'react';
import clsx from 'clsx';
import CloseCircleFilled from '@para-ui/icons/CloseCircleF';
import CloseCircleOutlined from '@para-ui/icons/CloseCircle';
import PickerArrowIcon from '@para-ui/icons/SortRight';
import DateIcon from '@para-ui/icons/Calendar';
import TimeIcon from '@para-ui/icons/Time';
import {RangePicker as RCRangePicker} from 'rc-picker';
import {GenerateConfig} from 'rc-picker/lib/generate/index';
import {getPrefixCls, getRangePlaceholder, getTimeProps, formatPickerValue} from '../util';
import {RangePickerProps, PickerLocale, Components, ELocale, pickerFormatMap} from '.';

//范围选择器
export default function generateRangePicker<DateType>(generateConfig: GenerateConfig<DateType>): React.ComponentClass<RangePickerProps<DateType>> {
    class RangePicker extends React.Component<RangePickerProps<DateType>> {

        pickerRef = React.createRef<RCRangePicker<DateType>>();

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

            const getValue = (value: unknown) => {
                if (!Array.isArray(value)) return value;
                let innerFormat = format ?? pickerFormatMap[picker as string];
                return value.map((v: unknown) => formatPickerValue(v, innerFormat));
            };

            return (
                <div className={clsx('paraui-picker-wrapper', className)} style={style}>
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
                        clearIcon={picker === 'time' ? <CloseCircleOutlined/> :
                            <CloseCircleFilled/>
                        }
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
                        dropdownClassName={clsx(restProps.dropdownClassName, use12Hours && 'paraui-picker-use12Hours')}
                    />
                    {!!helperText ? <p className={'paraui-picker-helperText'}>{helperText}</p> : null}
                </div>
            );
        };

        render() {
            let locale = ELocale[(this.props as any).locale || 'zh'];
            return (
                <>
                    {this.renderPicker(locale)}
                </>
            );
        }
    }

    return RangePicker;
}
