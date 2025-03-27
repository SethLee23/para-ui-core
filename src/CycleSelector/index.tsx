/**
 * @author linhd
 * @date 2024/3/5 10:07
 * @description 周期选择器
 */
import React, {FunctionComponent, useEffect, useImperativeHandle, useRef, useState} from 'react';
import clsx from 'clsx';
import dayjs, {Dayjs} from 'dayjs';
import Close from "@para-ui/icons/Close";
import WarningCircleF from "@para-ui/icons/WarningCircleF";
import {$prefixCls} from '../GlobalContext/constant';
import DatePicker from '../DatePicker';
import Select from '../Select';
import TextField from '../TextField';
import Popover from '../Popover';
import Button from '../Button';
import GlobalContext from "../GlobalContext";
import useFormatMessage from "../GlobalContext/useFormatMessage";
import localeJson from "./lang";
import HelperText, {HelperTextDetailProps} from "../HelperText";
import {getDateYYYYMMddHHMM} from "../Utils";
import './index.scss';

export interface CycleSelectorValueProps {
    /** 开始时间 */
    startTime?: string | number;
    /** 周期类型:0：不重复，1：每天重复，2：每周重复，3：每月重复，4：每年重复，5：自定义 */
    cycleType?: number;
    /** 周期频率 */
    frequency?: number;
    /** 频率单位；day：天，week：周，month：月，year：年 */
    frequencyUnit?: string;
    /** 当选择月维度，是按照天还是周；day：天，week：周 */
    monthCycleType?: string;
    /** 当选择周维度，指定周几(国外)，用逗号分隔 */
    executionDay?: string;
    /** 结束重复方式；0：无线重复，1：截至时间，2：限定次数 */
    endType?: number;
    /** 当结束方式是限定次数，限定的重复执行次数 */
    limitNum?: number;
    /** 当结束方式是限定时间，结束执行的日期 */
    endTime?: string | number;
}

declare type DisabledTimes = {
    disabledHours?: () => number[];
    disabledMinutes?: (hour: number) => number[];
    disabledSeconds?: (hour: number, minute: number) => number[];
};

declare type DisabledTime<DateType> = (date: DateType | null) => DisabledTimes;

export interface CycleSelectorRefProps {
    getTipText: (val?: CycleSelectorValueProps) => React.ReactNode
}

export interface CycleSelectorProps extends HelperTextDetailProps {
    className?: string;
    style?: React.CSSProperties;
    value: CycleSelectorValueProps;
    /** 时间格式
     * undefined：YYYY-MM-DD HH:mm:ss
     * zone: YYYY-MM-DD[T]HH:mm:ss[Z]
     * stamp: 时间戳
     * */
    timeType?: 'zone' | 'stamp',
    /** 提示文本自定义渲染 */
    tipRender?: () => React.ReactNode;
    /** 获取组件内部方法 */
    cRef?: React.MutableRefObject<CycleSelectorRefProps>;
    /** 禁用 */
    disabled?: boolean;
    /** 禁用日期 */
    disabledDate?: (date: Dayjs) => boolean;
    /** 禁用时间 */
    disabledTime?: DisabledTime<Dayjs>;
    /** 禁用自定义选项*/
    disabledCustom?: boolean;
    /** 显示弹窗
     * 不传：组件里面控制
     * */
    showPopover?: boolean;
    onChange: (val: CycleSelectorValueProps) => void;
}

interface ListItemProps {
    label?: string;
    value?: number | string;
}

interface ConstDataProps {
    value?: CycleSelectorValueProps;
    valueCom: CycleSelectorValueProps
    timeDetail?: {
        month?: number;
        day?: number;
        week?: number;
        weekDay?: number;
        hm?: string;
        date?: string;
    }
    startTime?: string
    timerTip?: any
    endTypeMap?: {
        [name: number]: string
    }
    monthCycleTypeListMap?: {
        [name: string]: string
    }
}

const CycleSelector: FunctionComponent<CycleSelectorProps> = (props: CycleSelectorProps) => {
    const {
        className,
        style,
        value,
        disabled = false,
        error,
        hideErrorDom,
        helperText,
        disabledDate,
        disabledTime,
        timeType,
        tipRender,
        showPopover,
        cRef,
        onChange,
        disabledCustom = false
    } = props;
    const {language, locale} = React.useContext(GlobalContext);
    const intl = useFormatMessage('CycleSelector', localeJson);
    const [valueCom, setValueCom] = useState<CycleSelectorValueProps>({});
    const [list, setList] = useState<ListItemProps[]>([]);
    const [open, setOpen] = useState<boolean>(false);
    const [frequencyList, setFrequencyList] = useState<ListItemProps[]>([]);
    const [frequencyTypeList, setFrequencyTypeList] = useState<ListItemProps[]>([]);
    const [endType, setEndType] = useState<ListItemProps[]>([]);
    const [monthCycleTypeList, setMonthCycleTypeList] = useState<ListItemProps[]>([]);
    const [tipWeek, setTipWeek] = useState<boolean>(false);
    const constData = useRef<ConstDataProps>({
        valueCom,
        value
    })

    constData.current.valueCom = valueCom;
    constData.current.value = value;

    useEffect(() => {
        const arr: ListItemProps[] = [];
        for (let i = 1; i < 32; i++) {
            arr.push({
                label: intl('every') + i,
                value: i
            })
        }
        setFrequencyList(arr);
        setFrequencyTypeList([
            {
                label: intl('day'),
                value: 'day'
            },
            {
                label: intl('week'),
                value: 'week'
            },
            {
                label: intl('month'),
                value: 'month'
            },
            {
                label: intl('year'),
                value: 'year'
            }
        ])
        setEndType([
            {
                label: intl('infiniteRepetition'),
                value: 0
            },
            {
                label: intl('deadline'),
                value: 1
            },
            {
                label: intl('limitNum'),
                value: 2
            }
        ])
        constData.current.endTypeMap = {
            0: intl('infiniteRepetition'),
            1: intl('deadline'),
            2: intl('limitNum')
        }
        return () => {
            clearTimeout(constData.current.timerTip);
        }
    }, [language])

    useEffect(() => {
        const valC = value ? {...value} : {};
        if (!valC.startTime) valC.cycleType = 0;
        if (valC.startTime) valC.startTime = handleTimeEnter(valC.startTime, 'YYYY-MM-DD HH:mm');
        if (valC.endTime) valC.endTime = handleTimeEnter(valC.endTime, 'YYYY-MM-DD');
        setValueCom(valC);
        constData.current.valueCom = valC;
        handleSelectData();
    }, [value, language, disabledCustom])

    useEffect(() => {
        if (showPopover !== undefined) {
            if (showPopover) handlePopoverDefaultValue();
        }
    }, [showPopover])

    useImperativeHandle(cRef, () => {
        return {
            getTipText: (val?: CycleSelectorValueProps) => {
                return handleText(val, true);
            }
        }
    })

    // 出参
    const handleTimeOut = (val: string) => {
        if (!val) return '';
        if (timeType === 'zone') {
            // 时区
            return new Date(val).toISOString();
        }
        if (timeType === 'stamp') {
            // 时间戳
            return new Date(val).getTime();
        }
        return val;
    }

    // 入参
    const handleTimeEnter = (val?: string | number, format?: string) => {
        if (!val) return '';
        const timeVal = new Date(val).toLocaleString();
        return dayjs(timeVal).format(format);
    }

    // 处理下拉框选择
    const handleSelectData = () => {
        if (!constData.current.valueCom?.startTime) {
            setList([{
                label: intl('noRepetition'),
                value: 0
            }])
            return;
        }
        constData.current.timeDetail = getDateYYYYMMddHHMM(constData.current.valueCom?.startTime as string);
        const {
            month,
            day,
            weekDay,
            hm,
            week,
            date
        } = constData.current.timeDetail
        let selectList: ListItemProps[] = [
            {
                label: intl('noRepetition'),
                value: 0
            },
            {
                label: intl('repeatEveryDay') + ' ' + hm,
                value: 1
            },
            {
                label: intl('repeatEveryWeek') + ' ' + intl('week' + weekDay) + ' ' + hm,
                value: 2
            },
            {
                label: intl('repeatEveryMonth') + ' ' + day + intl('th') + ' ' + hm,
                value: 3
            },
            {
                label: intl('repeatEveryYear') + ' ' + month + intl('month') + day + intl('th') + ' ' + hm,
                value: 4
            },
            {
                label: intl('customRepetition'),
                value: 5
            }
        ];
        if (disabledCustom) {
            selectList = selectList.filter(item => item.value !== 5);
        }

        setList(selectList);
        setMonthCycleTypeList([
            {
                label: intl('day' + day),
                value: 'day'
            },
            {
                label: intl('the' + week) + intl('week' + weekDay),
                value: 'week'
            }
        ])
        constData.current.monthCycleTypeListMap = {
            'day': intl('day' + day),
            'week': intl('the' + week) + intl('week' + weekDay)
        }
    }

    // 改变开始时间
    const changeStartTime = (date: Dayjs | null, dateString: string) => {
        constData.current.valueCom.startTime = dateString;
        clearPopoverValue();
        changeCom();
    }

    // 判断是否存在值
    const isNotExist = (name: keyof CycleSelectorValueProps) => {
        const val = constData.current.valueCom[name];
        return val === undefined || val === '' || val === null;
    }

    // 处理弹窗里面的默认值
    const handlePopoverDefaultValue = () => {
        if (isNotExist('frequency')) constData.current.valueCom.frequency = 1;
        if (isNotExist('frequencyUnit')) constData.current.valueCom.frequencyUnit = 'day';
        if (isNotExist('endType')) constData.current.valueCom.endType = 0;
        if (isNotExist('monthCycleType')) constData.current.valueCom.monthCycleType = 'day';
        if (isNotExist('endTime')) constData.current.valueCom.endTime = constData.current.timeDetail?.date;
        if (isNotExist('limitNum')) constData.current.valueCom.limitNum = 1;
        if (isNotExist('executionDay')) {
            const index = handleWeekNum(Number(constData.current.timeDetail?.weekDay))
            constData.current.valueCom.executionDay = index + '';
        }
        setValueCom({...constData.current.valueCom})
    }

    // 清空弹窗里面的默认值
    const clearPopoverValue = () => {
        constData.current.valueCom = {
            startTime: constData.current.valueCom.startTime,
            cycleType: 0,
        }
    }

    // 选择下拉框
    const changeSelect = (val: number) => {
        constData.current.valueCom.cycleType = val;
        setValueCom({...constData.current.valueCom})
        if (val === 5) {
            setOpen(true);
            handlePopoverDefaultValue();
        } else {
            changeCom();
        }
    }

    // 向外抛值
    const changeCom = (cancel?: boolean) => {
        if (constData.current.valueCom.cycleType === 5) { // 自定义重复
            if (constData.current.valueCom.frequencyUnit === 'week') { // 周
                delete constData.current.valueCom.monthCycleType;
            } else if (constData.current.valueCom.frequencyUnit === 'month') { // 月
                delete constData.current.valueCom.executionDay;
            } else {
                // 天 年
                delete constData.current.valueCom.monthCycleType;
                delete constData.current.valueCom.executionDay;
            }
            if (constData.current.valueCom.endType === 0) { // 结束方式 无限重复
                delete constData.current.valueCom.endTime;
                delete constData.current.valueCom.limitNum;
            } else if (constData.current.valueCom.endType === 1) { // 结束方式 截止时间
                delete constData.current.valueCom.limitNum;
            } else { // 结束方式 限定次数
                delete constData.current.valueCom.endTime;
            }
        } else {
            delete constData.current.valueCom.frequency;
            delete constData.current.valueCom.frequencyUnit;
            delete constData.current.valueCom.endType;
            delete constData.current.valueCom.monthCycleType;
            delete constData.current.valueCom.endTime;
            delete constData.current.valueCom.limitNum;
            delete constData.current.valueCom.executionDay;
        }
        const val = cancel ? {...constData.current.value} : {...constData.current.valueCom};
        if (val.startTime) val.startTime = handleTimeOut(val.startTime as string);
        if (val.endTime) val.endTime = handleTimeOut(val.endTime as string);
        onChange(val);
    }

    const onVisibleChange = (bol?: boolean) => {
        if (!bol) cancelPopover();
    }

    const clickBtn = () => {
        setOpen(true);
        handlePopoverDefaultValue();
    }

    // 自定义周期文案提示
    const handleText = (val?: CycleSelectorValueProps, bol?: boolean) => {
        const handValue = val ? val : value;
        if (handValue?.cycleType !== 5 || error) return;
        const text: any[] = [];
        const everyText1 = intl('every') + handValue.frequency + intl(handValue.frequencyUnit)
        const timeText = constData.current.timeDetail?.hm
        if (tipRender) return tipRender();
        if (handValue.frequencyUnit === 'week') {
            const arr: string[] = [];
            let str;
            handValue.executionDay?.split(',').forEach((item) => {
                let index = Number(item) - 1;
                if (index === 0) {
                    index = 7
                    str = intl('week' + index);
                } else {
                    arr.push(intl('week' + index));
                }
            })
            if (str) arr.push(str);
            text.push(intl('text1', {
                every: everyText1 + arr.join('、'),
                time: timeText
            }))
        } else if (handValue.frequencyUnit === 'month') {
            text.push(intl('text1', {
                every: everyText1,
                time: constData.current.monthCycleTypeListMap!?.[handValue.monthCycleType!] + timeText
            }))
        } else if (handValue.frequencyUnit === 'day') {
            text.push(intl('text1', {
                every: everyText1,
                time: timeText
            }))
        } else {
            const str = intl('monthDay', {
                month: constData.current.timeDetail?.month,
                day: constData.current.timeDetail?.day
            })
            text.push(intl('text1', {
                every: everyText1,
                time: str.join('') + " " + timeText
            }))
        }
        if (handValue.endType === 2) {
            text.push(intl('text2', {limitNum: handValue.limitNum}));
        }
        if (handValue.endType === 1) {
            text.push(intl('text3', {date: handleTimeEnter(handValue.endTime, 'YYYY-MM-DD')}));
        }
        if (bol) return text;
        return (
            <p className={'text-tip'}>
                {text}
                {!disabled && <Button variant={"text"} onClick={clickBtn}>{intl('update')}</Button>}
            </p>
        )
    }

    // 改变结束时间
    const changeEndTypeTime = (date: Dayjs | null, dateString: string) => {
        valueCom.endTime = dateString;
        setValueCom({...valueCom});
    }

    // 改变结束次数
    const changeLimitNum = (event: React.ChangeEvent<HTMLInputElement>) => {
        const val = event.target.value !== '' ? parseInt(event.target.value.toString()) : '';
        valueCom.limitNum = event.target.value as any;
        setValueCom({...valueCom});
    }

    // 失焦次数
    const blurLimitNum = (event: React.ChangeEvent<HTMLInputElement>) => {
        const val = event.target.value !== '' ? parseInt(event.target.value.toString()) : 0;
        if (val <= 0) {
            valueCom.limitNum = 1;
            setValueCom({...valueCom});
        }
    }

    const changeSelectVal = (name: keyof CycleSelectorValueProps) => (val: any) => {
        valueCom[name] = val;
        setValueCom({...valueCom});
    }

    const handleWeekNum = (index: number) => {
        index += 1;
        if (index === 8) index = 1;
        return index;
    }

    // 点击周 按钮
    const clickWeekBtn = (index: number) => () => {
        if (constData.current.timeDetail?.weekDay === index) {
            setTipWeek(true);
            clearTimeout(constData.current.timerTip);
            constData.current.timerTip = setTimeout(() => {
                setTipWeek(false);
            }, 1300)
            return;
        }
        handleWeekValue(index);
    }

    const handleWeekValue = (index: number) => {
        index = handleWeekNum(index);
        const arr = valueCom.executionDay?.split(',') || [];
        const json: { [name: string]: true } = {};
        arr.forEach((item: string) => {
            json[item] = true;
        })
        if (json[index.toString()]) {
            delete json[index.toString()];
        } else {
            json[index.toString()] = true;
        }
        valueCom.executionDay = Object.keys(json).join(',');
        constData.current.valueCom = {...valueCom};
        setValueCom({...valueCom});
    }

    // 处理 天 周 月 年 展示不一样的周期
    const handleTypeContent = () => {
        return (
            <>
                <div className={'item frequency'}>
                    <div className={'label'}>{intl('repetitionFrequency')}</div>
                    <div className={'form-content'}>
                        <Select
                            value={valueCom.frequency}
                            list={frequencyList}
                            className={'frequency-select'}
                            onChange={changeSelectVal('frequency')}
                        />
                        <Select
                            value={valueCom.frequencyUnit}
                            list={frequencyTypeList}
                            onChange={changeSelectVal('frequencyUnit')}
                        />
                    </div>
                </div>
                {/* 周 */}
                {
                    valueCom.frequencyUnit === 'week' && (
                        <div className={'item execution-day'}>
                            <div className={'label'}></div>
                            <div className={'form-content'}>
                                <div className={'execution-day-select'}>
                                    {
                                        (new Array(7).fill(1)).map((item, index: number) => {
                                            const numMap: { [name: number]: string } = {
                                                1: 'one',
                                                2: 'two',
                                                3: 'three',
                                                4: 'four',
                                                5: 'five',
                                                6: 'six',
                                                7: 'seven',
                                            }
                                            const oreder = handleWeekNum(index + 1);
                                            const indexOfVal = valueCom.executionDay?.indexOf(oreder.toString());
                                            let selectBol = indexOfVal !== undefined && indexOfVal !== -1;
                                            if (constData.current.timeDetail?.weekDay === index + 1) {
                                                selectBol = true;
                                            }
                                            return (
                                                <div key={index}
                                                    className={selectBol ? 'select-item' : ''}
                                                    onClick={clickWeekBtn(index + 1)}
                                                >{intl(numMap[index + 1])}</div>
                                            )
                                        })
                                    }
                                </div>
                                <p className={tipWeek ? 'tip show-tip' : 'tip'}>
                                    <WarningCircleF />
                                    <span>{intl('weekTip', {week: intl('week' + constData.current.timeDetail?.weekDay)})}</span>
                                </p>
                            </div>
                        </div>
                    )
                }
                {/* 月 */}
                {
                    valueCom.frequencyUnit === 'month' && (
                        <div className={'item month-cycle-type-list'}>
                            <div className={'label'}></div>
                            <div className={'form-content'}>
                                <div></div>
                                <Select
                                    value={valueCom.monthCycleType}
                                    list={monthCycleTypeList}
                                    onChange={changeSelectVal('monthCycleType')}
                                />
                            </div>
                        </div>
                    )
                }
                <div className={'item end-type'}>
                    <div className={'label'}>{intl('endRepetition')}</div>
                    <div className={'form-content'}>
                        <Select
                            value={valueCom.endType}
                            list={endType}
                            className={'end-type-select'}
                            onChange={changeSelectVal('endType')}
                        />
                        <div className={'right-box'}>
                            {
                                valueCom.endType === 1 && (
                                    <DatePicker
                                        disabledDate={(current: Dayjs) => {
                                            return current && current < dayjs(new Date(valueCom.startTime!).getTime() - 24 * 60 * 60 * 1000);
                                        }}
                                        value={valueCom.endTime as string}
                                        format={'YYYY-MM-DD'}
                                        allowClear={false}
                                        onChange={changeEndTypeTime}
                                    />
                                )
                            }
                            {
                                valueCom.endType === 2 && (
                                    <TextField
                                        min={1}
                                        type={"number"}
                                        placeholder={intl('placeholder')}
                                        value={valueCom.limitNum}
                                        onChange={changeLimitNum}
                                        onBlur={blurLimitNum}
                                        rightIcon={intl('next')}
                                    />
                                )
                            }
                        </div>
                    </div>
                </div>
            </>
        )
    }

    const cancelPopover = () => {
        setOpen(false);
        changeCom(true);
    }

    const confirmPopover = () => {
        setOpen(false);
        changeCom();
    }

    // 浮层内容
    const handleContent = () => {
        return (
            <div className={'cycle-selector-popover-content'}>
                <div className={'title'}>
                    <span className={'label'}>{intl('customCycle')}</span>
                    <Close onClick={cancelPopover} />
                </div>
                <div className={'content'}>
                    {handleTypeContent()}
                </div>
                <div className={'footer'}>
                    <Button variant="outlined" onClick={cancelPopover}>{intl('cancel')}</Button>
                    <Button onClick={confirmPopover}>{intl('confirm')}</Button>
                </div>
            </div>
        )
    }

    const disabledDateHand = () => {
        if (disabledDate) return disabledDate;
        return (current: Dayjs) => {
            return current && current < dayjs(new Date().getTime() - 24 * 60 * 60 * 1000);
        }
    }

    const range = (start: number, end: number) => {
        const result: number[] = [];
        for (let i = start; i < end; i++) {
            result.push(i);
        }
        return result;
    };

    const disabledTimeHand = () => {
        if (disabledTime) return disabledTime;
        /*return () => {
            return {
                disabledHours: () => range(0, 24).splice(0, new Date().getHours()),
                disabledMinutes: () => range(0, new Date().getMinutes())
            }
        }*/
    }

    const handleOpen = () => {
        if (showPopover !== undefined) {
            return showPopover;
        }
        return open;
    }

    return (
        <div className={clsx(`${$prefixCls}-cycle-selector`, className)} style={style}>
            <Popover
                content={handleContent()}
                open={handleOpen()}
                placement="bottomRight"
                overlayClassName={`${$prefixCls}-cycle-selector-popover`}
                onVisibleChange={onVisibleChange}
            >
                <div className={'cycle-selector-content'}>
                    <DatePicker
                        disabled={disabled}
                        value={valueCom.startTime as string}
                        className={'time-select'}
                        showTime
                        format={'YYYY-MM-DD HH:mm'}
                        disabledDate={disabledDateHand()}
                        disabledTime={disabledTimeHand()}
                        placeholder={intl('pleaseSelect')}
                        onChange={changeStartTime}
                        error={error}
                    />
                    <Select
                        disabled={!valueCom.startTime || disabled}
                        list={list}
                        className={'select-type'}
                        placeholder={intl('pleaseSelect')}
                        value={valueCom.cycleType}
                        onChange={changeSelect}
                    />
                </div>
            </Popover>
            {handleText()}
            <HelperText error={error} hideErrorDom={hideErrorDom} helperText={helperText} />
        </div>
    )
}

export default CycleSelector;
