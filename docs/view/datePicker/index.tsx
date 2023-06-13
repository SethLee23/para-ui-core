import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import DatePicker from 'src/DatePicker';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicDatePicker,
    rangeDatePicker,
    formatDatePicker,
    notSelectDatePicker,
    presetRangePicker,
    notOverSevenRangePicker,
    extraFooterDatePicker
} from './codeString';
import apiData, { datePickerApiData, rangePickerApiData } from './api';
import dayjs, { Dayjs } from 'dayjs';
import { $prefixCls } from "../../../src/GlobalContext/constant";
import './index.scss';

//datePicker
const ParaDatePicker: FunctionComponent = () => {
    const { RangePicker } = DatePicker;
    const onChange = (date: Dayjs | null, dateString: string) => {
        console.log(date, dateString);
    };
    const dateFormat = 'YYYY/MM/DD';
    const weekFormat = 'MM/DD';
    const monthFormat = 'YYYY/MM';
    const dateFormatList = ['DD/MM/YYYY', 'DD/MM/YY'];

    const customFormat = (value: Dayjs) => `custom format: ${value.format(dateFormat)}`;

    const customWeekStartEndFormat = (value: Dayjs) =>
        `${dayjs(value).startOf('week').format(weekFormat)} ~ ${dayjs(value)
            .endOf('week')
            .format(weekFormat)}`;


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

    return (
        <div className={`paraui-datePicker-demo ${$prefixCls}-form`}>
            <Title name={'日期选择框'}>代码演示</Title>
            <div>
                <DatePicker onChange={onChange}
                    presets={[
                        { label: 'Yesterday', value: dayjs().add(-1, 'd') },
                        { label: 'Last Week', value: dayjs().add(-7, 'd') },
                        { label: 'Last Month', value: dayjs().add(-1, 'month') },
                    ]} />
                <RangePicker shortcutsPlacement='right' presets={[
                    { label: 'Last 7 Days', value: [dayjs().add(-7, 'd'), dayjs()] },
                    { label: 'Last 14 Days', value: [dayjs().add(-14, 'd'), dayjs()] },
                    { label: 'Last 30 Days', value: [dayjs().add(-30, 'd'), dayjs()] },
                ]} />
                <RangePicker
                showTime={true} presets={[
                    { label: 'Last 7 Days', value: [dayjs().add(-7, 'd'), dayjs()] },
                    { label: 'Last 14 Days', value: [dayjs().add(-14, 'd'), dayjs()] },
                    { label: 'Last 30 Days', value: [dayjs().add(-30, 'd'), dayjs()] },
                ]} 
                    format="YYYY/MM/DD HH:mm:ss"/>
                <br />
                <RangePicker
                    showTime={true}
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
                    format="YYYY/MM/DD HH:mm:ss"
                />
                <br />

                <DatePicker onChange={onChange} />
                <RangePicker />
            </div>
            <CodeBox code={basicDatePicker} title={'基本'} description={'最简单的用法，在浮层中可以选择或者输入日期。'}>
                <section className={'datePicker-code'}>
                    <DatePicker onChange={onChange} />
                    <DatePicker onChange={onChange} showTime placeholder={'请选择日期时间'} />
                    <DatePicker onChange={onChange} picker="week" />
                    <DatePicker onChange={onChange} picker="month" />
                    <DatePicker onChange={onChange} picker="quarter" />
                    <DatePicker onChange={onChange} picker="year" />
                    <DatePicker label={'必填'}
                        required={true}
                        labelTooltip={{ tooltip: '帮助提示' }}
                        error={true}
                        helperText={'请选择'} />
                    <DatePicker label={'必填'} labelTooltip={{ tooltip: '帮助提示', tooltipType: 'line' }} />
                </section>
            </CodeBox>
            <CodeBox code={rangeDatePicker} title={'范围选择器'} description={'通过设置 picker 属性，指定范围选择器类型。'}>
                <section className={'datePicker-code'}>
                    <RangePicker />
                    <RangePicker showTime />
                    <RangePicker picker="week" />
                    <RangePicker picker="month" />
                    <RangePicker picker="year" />
                    <RangePicker
                        label={'必填'}
                        required={true}
                        labelTooltip={{ tooltip: '帮助提示' }}
                        error={true}
                        helperText={'请选择'} />
                    <RangePicker label={'必填'} labelTooltip={{ tooltip: '帮助提示', tooltipType: 'line' }} />
                </section>
            </CodeBox>
            <CodeBox code={formatDatePicker} title={'日期格式'} description={'使用 format 属性，可以自定义日期显示格式。'}>
                <section className={'datePicker-code'}>
                    <DatePicker defaultValue={dayjs('2015/01/01', dateFormat)} format={dateFormat} />
                    <DatePicker defaultValue={dayjs('01/01/2015', dateFormatList[0])} format={dateFormatList} />
                    <DatePicker defaultValue={dayjs('2015/01', monthFormat)} format={monthFormat} picker="month" />
                    <DatePicker defaultValue={dayjs()} format={customWeekStartEndFormat} picker="week" />
                    <RangePicker
                        defaultValue={[dayjs('2015/01/01', dateFormat), dayjs('2015/01/01', dateFormat)]}
                        format={dateFormat}
                    />
                    <DatePicker defaultValue={dayjs('2015/01/01', dateFormat)} format={customFormat} />
                </section>
            </CodeBox>
            <CodeBox code={notSelectDatePicker} title={'不可选择日期和时间'}
                description={'可用 disabledDate 和 disabledTime 分别禁止选择部分日期和时间，其中 disabledTime 需要和 showTime 一起使用。'}>
                <section className={'datePicker-code'}>
                    <DatePicker
                        format="YYYY-MM-DD HH:mm:ss"
                        disabledDate={disabledDate}
                        disabledTime={disabledDateTime}
                        showTime={{ defaultValue: dayjs('00:00:00', 'HH:mm:ss') }}
                    />
                    <DatePicker picker="month" disabledDate={disabledDate} />
                    <RangePicker disabledDate={disabledDate} />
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
            </CodeBox>
            <CodeBox code={presetRangePicker} title={'预设范围'}
                description={'可以预设常用的日期范围以提高用户体验。'}>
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
            </CodeBox>
            <CodeBox code={notOverSevenRangePicker} title={'选择不超过七天的范围'}
                description={'这里举例如何用 onCalendarChange 和 disabledDate 来限制动态的日期区间选择。'}>
                <section className={'datePicker-code'}>
                    <RangePicker
                        value={value}
                        disabledDate={disabledDateNotOverSeven}
                        onCalendarChange={val => setDates(val)}
                        onChange={val => setValue(val)}
                        onOpenChange={onOpenChange}
                    />
                </section>
            </CodeBox>
            <CodeBox code={extraFooterDatePicker} title={'额外的页脚'}
                description={'在浮层中加入额外的页脚，以满足某些定制信息的需求。'}>
                <section className={'datePicker-code'}>
                    <DatePicker renderExtraFooter={() => 'extra footer'} />
                    <DatePicker renderExtraFooter={() => 'extra footer'} showTime />
                    <RangePicker renderExtraFooter={() => 'extra footer'} />
                    <RangePicker renderExtraFooter={() => 'extra footer'} showTime />
                    <DatePicker renderExtraFooter={() => 'extra footer'} picker="month" />
                </section>
            </CodeBox>

            <APITable data={apiData} subTitle={'DatePicker、 RangePicker 共享的 API。'} />
            <APITable data={datePickerApiData} showApi={false} subTitle={'DatePicker'} />
            <APITable data={rangePickerApiData} showApi={false} subTitle={'RangePicker'} />
        </div>
    );
};

export default ParaDatePicker;
