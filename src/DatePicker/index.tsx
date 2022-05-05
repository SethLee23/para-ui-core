import {Moment} from 'moment';
import momentGenerateConfig from 'rc-picker/lib/generate/moment';

export type {Value, RangeValue, NullableDateType} from './generatePicker';
import generatePicker, {
    PickerProps,
    PickerDateProps,
    RangePickerProps as BaseRangePickerProps,
} from './generatePicker';

export type DatePickerProps = PickerProps<Moment>;
export type MonthPickerProps = Omit<PickerDateProps<Moment>, 'picker'>;
export type WeekPickerProps = Omit<PickerDateProps<Moment>, 'picker'>;
export type RangePickerProps = BaseRangePickerProps<Moment>;
import './style/index.scss';

const DatePicker = generatePicker<Moment>(momentGenerateConfig);

export default DatePicker;
