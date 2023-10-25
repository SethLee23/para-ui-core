import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Slider from 'src/Slider';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSlider, tipFormatter, sliderEvt, sliderWithMarks, sliderVertical, draggableTrack} from './codeString';
import apiData from './api';
import './index.scss';

//slider
const ParaSlider: FunctionComponent = () => {

    const marks = {
        0: '0°C',
        26: '26°C',
        37: '37°C',
        100: {
            style: {
                color: '#f50',
            },
            label: <strong>100°C</strong>
        }
    };

    const style = {
        display: 'inline-block',
        height: 300,
        marginLeft: 70,
    };

    const onChange = (value: number | number[]) => {
        console.log('onChange: ', value);
    };

    const onAfterChange = (value: number | number[]) => {
        console.log('onAfterChange: ', value);
    };

    return (
        <div className={'paraui-slider-demo'}>
            <Title name={'滑动输入条'}>代码演示</Title>
            <CodeBox components={{Slider}} code={basicSlider} title={'基本'} description={'基本滑动条。当range为true时，渲染为双滑块。' +
            '当disabled为true时，滑块处于不可用状态'}>
                <Slider defaultValue={30} tooltipVisible disabled={false}/>
                <Slider range defaultValue={[20, 50]}/>
                <Slider defaultValue={60} disabled={true}/>
            </CodeBox>
            <CodeBox components={{Slider}} code={tipFormatter} title={'自定义提示'} description={'使用 tipFormatter 可以格式化 Tooltip 的内容，' +
            '设置 tipFormatter={null}，则隐藏 Tooltip'}>
                <Slider tipFormatter={(val?: number) => `${val}%`}/>
                <Slider tipFormatter={null}/>
            </CodeBox>
            <CodeBox components={{Slider}} code={sliderEvt} title={'事件'} description={'当 Slider 的值发生改变时，会触发 onChange 事件，并把改变后的值作为参数传入。' +
            '在 onmouseup 时，会触发 onAfterChange 事件，并把当前值作为参数传入。'}>
                <Slider defaultValue={30} onChange={onChange} onAfterChange={onAfterChange}/>
                <Slider
                    range
                    step={10}
                    defaultValue={[20, 50]}
                    onChange={onChange}
                    onAfterChange={onAfterChange}
                />
            </CodeBox>
            <CodeBox components={{Slider}} code={sliderWithMarks} title={'带标签的滑块'}
                     description={'使用 marks 属性标注分段式滑块，使用 value / defaultValue 指定滑块位置。当 included=false 时，表明不同标记间为并列关系。' +
                     '当 step=null 时，Slider 的可选值仅有 marks 标出来的部分。'}>
                <h4>included=true</h4>
                <Slider marks={marks} defaultValue={37}/>
                <h4>included=false</h4>
                <Slider marks={marks} included={false} defaultValue={37}/>
                <h4>marks & step</h4>
                <Slider marks={marks} step={10} defaultValue={37}/>
                <h4>step=null</h4>
                <Slider marks={marks} step={null} defaultValue={37}/>
            </CodeBox>
            {/*<CodeBox code={sliderVertical} title={'垂直'} description={'垂直方向的 Slider。'}>
                <div style={style}>
                    <Slider vertical defaultValue={30} tooltipVisible/>
                </div>
                <div style={style}>
                    <Slider vertical range step={10} defaultValue={[20, 50]}/>
                </div>
                <div style={style}>
                    <Slider vertical range marks={marks} defaultValue={[26, 37]}/>
                </div>
            </CodeBox>*/}
            <CodeBox components={{Slider}} code={draggableTrack} title={'范围可拖拽'} description={'可以设置 range.draggableTrack，使得范围刻度整体可拖拽。'}>
                <Slider range={{draggableTrack: true}} defaultValue={[20, 50]}/>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaSlider;
