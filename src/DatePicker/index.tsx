import { Dayjs } from 'dayjs';
import dayjsGenerateConfig from 'rc-picker/es/generate/dayjs';

export type { Value, RangeValue, NullableDateType } from './generatePicker';
import generatePicker, {
    PickerProps,
    PickerDateProps,
    RangePickerProps as BaseRangePickerProps,
} from './generatePicker';

export type DatePickerProps = PickerProps<Dayjs>;
export type MonthPickerProps = Omit<PickerDateProps<Dayjs>, 'picker'>;
export type WeekPickerProps = Omit<PickerDateProps<Dayjs>, 'picker'>;
export type RangePickerProps = BaseRangePickerProps<Dayjs>;
import './style/index.scss';

const DatePicker = generatePicker<Dayjs>(dayjsGenerateConfig);


export type DatePickerType = typeof DatePicker & {
    generatePicker: typeof generatePicker;
};
(DatePicker as DatePickerType).generatePicker = generatePicker;

export default DatePicker as DatePickerType;
