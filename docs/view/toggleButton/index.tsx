import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import ToggleButton, {ToggleButtonGroup} from 'src/ToggleButton';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicToggleBtn,
    disabledToggleBtn,
    selectedToggleBtn,
    toggleBtnGroup,
    exclusiveToggleBtnGroup,
    exclusiveTextBtnGroup
} from './codeString';
import apiData, {toggleButtonGroupApi} from './api';
import './index.scss';

//toggleButton
const ParaToggleButton: FunctionComponent = () => {
    const [selected, setSelected] = React.useState(false);
    const [value, setValue] = React.useState([]);
    const [valueE, setValueE] = React.useState([]);

    const data = [
        {
            value: '1',
            label: 'toggle1'
        },
        {
            value: '2',
            label: 'toggle2',
            disabled: true
        },
        {
            value: '3',
            label: 'toggle3'
        },
        {
            value: '4',
            label: 'toggle4'
        }
    ];

    const handleClick = (evt: React.MouseEvent, value: any) => {
        setSelected(!selected)
        console.log(':::', evt, value);
    };

    const handleChange = (evt: React.MouseEvent, value: any) => {
        setValue(value);
        console.log(':::handleChange', value);
    };

    const handleExclusiveChange = (evt: React.MouseEvent, value: any) => {
        setValueE(value);
        console.log(':::handleExclusiveChange', value);
    };

    return (
        <div className={'paraui-toggleButton-demo'}>
            <Title name={'切换按钮'}>代码演示</Title>
            <CodeBox components={{ToggleButton,ToggleButtonGroup}} code={basicToggleBtn} title={'基本'} description={'最简单的切换按钮。'}>
                <ToggleButton selected={selected}
                              value={'toggle button'}
                              onClick={handleClick}>
                    点击切换
                </ToggleButton>
            </CodeBox>
            <CodeBox components={{ToggleButton,ToggleButtonGroup}} code={selectedToggleBtn} title={'默认选中'} description={'添加 selected 属性即可选中。'}>
                <ToggleButton selected>
                    selected
                </ToggleButton>
            </CodeBox>
            <CodeBox components={{ToggleButton}} code={disabledToggleBtn} title={'不可用'} description={'添加 disabled 属性即可处于不可用状态。'}>
                <ToggleButton disabled>
                    disabled
                </ToggleButton>
            </CodeBox>
            <CodeBox components={{ToggleButton,ToggleButtonGroup}} code={toggleBtnGroup} title={'切换按钮组'} description={'提供方便使用的切换按钮组'}>
                <ToggleButtonGroup
                    data={data}
                    value={value}
                    onChange={handleChange}
                />
            </CodeBox>
            <CodeBox components={{ToggleButtonGroup}} code={exclusiveToggleBtnGroup} title={'切换按钮组（互斥）'} description={'互斥的切换按钮组'}>
                <ToggleButtonGroup
                    data={data}
                    value={valueE}
                    exclusive
                    onChange={handleExclusiveChange}
                />
            </CodeBox>
            <CodeBox components={{ToggleButtonGroup}} code={exclusiveTextBtnGroup} title={'文字类型（互斥）'} description={'文字类型切换按钮组，默认互斥且当前选中项不可切换'}>
                <ToggleButtonGroup
                    data={data}
                    value={valueE}
                    type={'text'}
                    toggleable={false}
                    onChange={handleExclusiveChange}
                />
            </CodeBox>
            <APITable data={apiData}/>
            <APITable data={toggleButtonGroupApi} showApi={false} subTitle={'ToggleButtonGroup'}/>
        </div>
    );
};

export default ParaToggleButton;
