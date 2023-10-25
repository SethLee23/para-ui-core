/**
 * @author Hanz
 * @date 2022/2/16 下午5:58
 * @description
 */
export const basicDatePicker = `
import DatePicker from '@para-ui/core/DatePicker';
import {Dayjs} from 'dayjs';

const onChange = (date: Dayjs | null, dateString: string) => {
    console.log(date, dateString);
};

return (
    <>
        <section className={'datePicker-code'}>
            <DatePicker onChange={onChange}/>
            <DatePicker onChange={onChange} showTime placeholder={'请选择日期时间'}/>
            <DatePicker onChange={onChange} picker="week"/>
            <DatePicker onChange={onChange} picker="month"/>
            <DatePicker onChange={onChange} picker="quarter"/>
            <DatePicker onChange={onChange} picker="year"/>
            <DatePicker label={'必填'}
                        required={true}
                        labelTooltip={{tooltip: '帮助提示'}}
                        error={true}
                        helperText={'请选择'}/>
            <DatePicker label={'必填'} labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}/>
        </section>
    </>
)
`;

export const rangeDatePicker = `
import DatePicker from '@para-ui/core/DatePicker';
const {RangePicker} = DatePicker;

return (
    <>
        <section className={'datePicker-code'}>
            <RangePicker/>
            <RangePicker showTime/>
            <RangePicker picker="week"/>
            <RangePicker picker="month"/>
            <RangePicker picker="year"/>
            <RangePicker label={'必填'} labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}/>
        </section>
    </>
)
`;

export const formatDatePicker = `
import DatePicker from '@para-ui/core/DatePicker';
import dayjs, {Dayjs} from 'dayjs';
const {RangePicker} = DatePicker;

const dateFormat = 'YYYY/MM/DD';
const weekFormat = 'MM/DD';
const monthFormat = 'YYYY/MM';
const dateFormatList = ['DD/MM/YYYY', 'DD/MM/YY'];

const customFormat = (value: Dayjs) => \`custom format: \${value.format(dateFormat)}\`;

const customWeekStartEndFormat = (value: Dayjs) =>
    \`\${dayjs(value).startOf('week').format(weekFormat)} ~ \${dayjs(value).endOf('week').format(weekFormat)}\`;

return(
    <>
        <section className={'datePicker-code'}>
            <DatePicker defaultValue={dayjs('2015/01/01', dateFormat)} format={dateFormat}/>
            <DatePicker defaultValue={dayjs('01/01/2015', dateFormatList[0])} format={dateFormatList}/>
            <DatePicker defaultValue={dayjs('2015/01', monthFormat)} format={monthFormat} picker="month"/>
            <DatePicker defaultValue={dayjs()} format={customWeekStartEndFormat} picker="week"/>
            <RangePicker
                defaultValue={[dayjs('2015/01/01', dateFormat), dayjs('2015/01/01', dateFormat)]}
                format={dateFormat}
            />
            <DatePicker defaultValue={dayjs('2015/01/01', dateFormat)} format={customFormat}/>
        </section>
    </>
)
`;

export const notSelectDatePicker = `
import DatePicker from '@para-ui/core/DatePicker';
import dayjs, {Dayjs} from 'dayjs';
const {RangePicker} = DatePicker;

const range = (start: number, end: number) => {
    const result = [];
    for (let i = start; i < end; i++) {
        result.push(i);
    }
    return result;
};

const disabledDate = (current: Dayjs) => {
    return current && current < dayjs().endOf('day');
};

const disabledDateTime = () => {
    return {
        disabledHours: () => range(0, 24).splice(4, 20),
        disabledMinutes: () => range(30, 60),
        disabledSeconds: () => [55, 56],
    };
};

const disabledRangeTime = (_: Dayjs | null, type: 'start' | 'end') => {
    if (type === 'start') {
        return {
            disabledHours: () => range(0, 60).splice(4, 20),
            disabledMinutes: () => range(30, 60),
            disabledSeconds: () => [55, 56],
        };
    }
    return {
        disabledHours: () => range(0, 60).splice(20, 4),
        disabledMinutes: () => range(0, 31),
        disabledSeconds: () => [55, 56],
    };
};

return(
    <>
        <section className={'datePicker-code'}>
            <DatePicker
            format="YYYY-MM-DD HH:mm:ss"
            disabledDate={disabledDate}
            disabledTime={disabledDateTime}
            showTime={{defaultValue: dayjs('00:00:00', 'HH:mm:ss')}}
            />
            <DatePicker picker="month" disabledDate={disabledDate}/>
            <RangePicker disabledDate={disabledDate}/>
            <RangePicker
                disabledDate={disabledDate}
                disabledTime={disabledRangeTime}
                showTime={{
                    hideDisabledOptions: true,
                    defaultValue: [dayjs('00:00:00', 'HH:mm:ss'), dayjs('11:59:59', 'HH:mm:ss')],
                }}
                format="YYYY-MM-DD HH:mm:ss"
            />
        </section>
    </>
)
`;

export const presetRangePicker = `
import DatePicker from '@para-ui/core/DatePicker';
import dayjs from 'dayjs';
const {RangePicker} = DatePicker;


return(
    <>
        <section className={'datePicker-code'}>
            <RangePicker
            shortcuts={[
                {
                    text: 'Today',
                    value: [dayjs(), dayjs()]
                },
                {
                    text: 'a week later',
                    value: [dayjs(), dayjs().add(1, 'week')],
                },
                {
                    text: 'This Month',
                    value: [dayjs().startOf('month'), dayjs().endOf('month')]
                }
            ]}
            />
            <RangePicker
                shortcuts={[
                    {
                        text: 'next 2 days',
                        value: () => [dayjs(), dayjs().add(2, 'day')],
                    },
                    {
                        text: 'next 7 days',
                        value: () => [dayjs(), dayjs().add(1, 'week')],
                    },
                    {
                        text: 'next 30 days',
                        value: () => [dayjs(), dayjs().add(1, 'month')],
                    },
                    {
                        text: 'next 6 months',
                        value: () => [dayjs(), dayjs().add(6, 'month')],
                    },
                    {
                        text: 'next 12 months',
                        value: () => [dayjs(), dayjs().add(1, 'year')],
                    },
                    {
                        text: 'next 10 years',
                        value: () => [dayjs(), dayjs().add(10, 'year')],
                    }
                ]}
                showTime
                format="YYYY/MM/DD HH:mm:ss"
            />
        </section>
    </>
)
`;

export const notOverSevenRangePicker = `
import DatePicker from '@para-ui/core/DatePicker';
import {Dayjs} from 'dayjs';
const {RangePicker} = DatePicker;

const [dates, setDates] = React.useState<any>([]);
const [value, setValue] = React.useState<any>();

const disabledDateNotOverSeven = (current: Dayjs) => {
    if (!dates || dates.length === 0) {
        return false;
    }
    const tooLate = dates[0] && current.diff(dates[0], 'days') > 7;
    const tooEarly = dates[1] && dates[1].diff(current, 'days') > 7;
    return tooEarly || tooLate;
};

const onOpenChange = (open: boolean) => {
    if (open) {
        setDates([]);
    }
};

return(
    <>
        <section className={'datePicker-code'}>
            <RangePicker
            value={value}
            disabledDate={disabledDateNotOverSeven}
            onCalendarChange={val => setDates(val)}
            onChange={val => setValue(val)}
            onOpenChange={onOpenChange}
        />
        </section>
    </>
)
`;

export const extraFooterDatePicker = `
import DatePicker from '@para-ui/core/DatePicker';
const {RangePicker} = DatePicker;

return(
    <>
        <DatePicker renderExtraFooter={() => 'extra footer'} />
        <DatePicker renderExtraFooter={() => 'extra footer'} showTime />
        <RangePicker renderExtraFooter={() => 'extra footer'} />
        <RangePicker renderExtraFooter={() => 'extra footer'} showTime />
        <DatePicker renderExtraFooter={() => 'extra footer'} picker="month" />
    </>
)
`;
