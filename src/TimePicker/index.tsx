import React from 'react';
import {Dayjs} from 'dayjs';
import DatePicker from '../DatePicker';
import {PickerTimeProps, RangePickerTimeProps} from '../DatePicker/generatePicker';

const {TimePicker: InternalTimePicker, RangePicker: InternalRangePicker} = DatePicker;
//placeholder
export interface TimePickerLocale {
    placeholder?: string;
    rangePlaceholder?: [string, string];
}
//time range props
export interface TimeRangePickerProps extends Omit<RangePickerTimeProps<Dayjs>, 'picker'> {
    popupClassName?: string;
}
//time range
const RangePicker = React.forwardRef<any, TimeRangePickerProps>((props, ref) => (
    <InternalRangePicker
        {...props}
        dropdownClassName={props.popupClassName}
        picker="time"
        mode={undefined}
        ref={ref}
    />
));
//time picker props
export interface TimePickerProps extends Omit<PickerTimeProps<Dayjs>, 'picker'> {
    addon?: () => React.ReactNode;
    popupClassName?: string;
}

const TimePicker = React.forwardRef<any, TimePickerProps>(
    ({addon, renderExtraFooter, popupClassName, ...restProps}, ref) => {
        const internalRenderExtraFooter = React.useMemo(() => {
            if (renderExtraFooter) {
                return renderExtraFooter;
            }
            if (addon) {
                return addon;
            }
            return undefined;
        }, [addon, renderExtraFooter]);

        return (
            <InternalTimePicker
                {...restProps}
                picker='time'
                dropdownClassName={popupClassName}
                mode={undefined}
                ref={ref}
                renderExtraFooter={internalRenderExtraFooter}
            />
        );
    },
);

TimePicker.displayName = 'TimePicker';
//merge type
type MergedTimePicker = typeof TimePicker & {
    TimeRangePicker: typeof RangePicker;
    RangePicker: typeof RangePicker;
};

(TimePicker as MergedTimePicker).TimeRangePicker = RangePicker;
(TimePicker as MergedTimePicker).RangePicker = RangePicker;

export default TimePicker as MergedTimePicker;
