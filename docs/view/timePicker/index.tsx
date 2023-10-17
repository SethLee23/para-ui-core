import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import TimePicker from 'src/TimePicker';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicTimePicker,
    stepTimePicker,
    use12HoursTimePicker,
    formatTimePicker,
    extraTimePicker,
    rangeTimePicker
} from './codeString';
import apiData, {rangePickerExtraApi} from './api';
import dayjs, {Dayjs} from 'dayjs';
import {$prefixCls} from "../../../src/GlobalContext/constant";
import './index.scss';

//timePicker
const ParaTimePicker: FunctionComponent = () => {

    const onChange = (time: Dayjs | null, timeString: string) => {
        console.log(time, timeString);
    };
    const format = 'HH:mm';

    return (
        <div className={`paraui-timePicker-demo ${$prefixCls}-form`}>
            <Title name={'时间选择框'}>代码演示</Title>
            <CodeBox components={{TimePicker,dayjs,Dayjs}} code={basicTimePicker} title={'基本'} description={'点击 TimePicker，然后可以在浮层中选择或者输入某一时间。'}>
                <section className={'timePicker-code'}>
                    <TimePicker onChange={onChange} />
                    <TimePicker
                                label={'必填'}
                                required={true}
                                labelTooltip={{tooltip: '帮助提示'}}
                                error={true}
                                helperText={'请选择'}
                    />
                    <TimePicker
                                label={'必填'}
                                labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}
                    />
                </section>
            </CodeBox>
            <CodeBox components={{TimePicker,dayjs,Dayjs}} code={stepTimePicker} title={'步长选项'}
                     description={'可以使用 hourStep minuteStep secondStep 按步长展示可选的时分秒。'}>
                     <section className={'timePicker-code'}>
                        <TimePicker minuteStep={15} secondStep={10}/>
                     </section>
            </CodeBox>
            <CodeBox components={{TimePicker,dayjs,Dayjs}} code={use12HoursTimePicker} title={'12 小时制'} description={'12 小时制的时间选择器，默认的 format 为 h:mm:ss a。'}>
                <section className={'timePicker-code'}>
                    <TimePicker use12Hours onChange={onChange}/>
                    <TimePicker use12Hours format="h:mm:ss A" onChange={onChange}/>
                    <TimePicker use12Hours format="h:mm a" onChange={onChange}/>
                </section>
            </CodeBox>
            <CodeBox components={{TimePicker,dayjs,Dayjs}} code={formatTimePicker} title={'选择时分/分秒'}
                     description={'TimePicker 浮层中的列会随着 format 变化，当略去 format 中的某部分时，浮层中对应的列也会消失。'}>
                     <section className={'timePicker-code'}>
                        <TimePicker defaultValue={dayjs('12:08', format)} format={format} showNow={false}/>
                        <TimePicker defaultValue={dayjs('08:08', 'mm:ss')} format={'mm:ss'} showNow={false}/>
                     </section>
            </CodeBox>
            {/* <CodeBox code={extraTimePicker} title={'附加内容'} description={'在 TimePicker 选择框底部显示自定义的内容。'}>
                <TimePicker renderExtraFooter={() => 'extra footer'}/>
            </CodeBox> */}
            <CodeBox components={{TimePicker,dayjs,Dayjs}} code={rangeTimePicker} title={'范围选择器'} description={'通过 TimePicker.RangePicker 使用时间范围选择器。'}>
                <TimePicker.RangePicker/>
            </CodeBox>

            <APITable data={apiData}/>
            <APITable data={rangePickerExtraApi}
                      showApi={false}
                      subTitle={'RangePicker 属性与 DatePicker 的 RangePicker 相同。还包含以下属性'}/>
        </div>
    );
};

export default ParaTimePicker;
