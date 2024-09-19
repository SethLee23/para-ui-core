import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import ToggleButton, { ToggleButtonGroup } from 'src/ToggleButton';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import Delete from '@para-ui/icons/Delete';
import SearchIcon from '@para-ui/icons/Search';
import Off from '@para-ui/icons/Off';
import User from "@para-ui/icons/User";
import {
    basicToggleBtn,
    disabledToggleBtn,
    selectedToggleBtn,
    toggleBtnGroup,
    exclusiveToggleBtnGroup,
    exclusiveTextBtnGroup
} from './codeString';
import apiData, { toggleButtonGroupApi } from './api';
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
            disabled: true,
            toolTipTitle: 'disabled'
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
        setSelected(!selected);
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
            <CodeBox
                components={{ ToggleButton, ToggleButtonGroup, Delete }}
                code={basicToggleBtn}
                title={'基本'}
                description={'基本用法'}
            >
                <ToggleButton
                    selected={selected}
                    value={'toggle button'}
                    onClick={handleClick}
                >
                    点击切换
                </ToggleButton>
            </CodeBox>
            <CodeBox
                components={{ ToggleButton, ToggleButtonGroup, Delete }}
                code={disabledToggleBtn}
                title={'禁用与选中禁用'}
                description={'添加 disabled 属性即可处于禁用状态。'}
            >
                <ToggleButton
                    disabled
                    toolTipTitle="禁用"
                >
                    disabled
                </ToggleButton>
            </CodeBox>
            <CodeBox
                components={{ ToggleButton, ToggleButtonGroup, Delete, User, SearchIcon, Off }}
                code={toggleBtnGroup}
                title={'切换按钮组（复选）'}
                description={'提供方便使用的切换按钮组'}
            >
                <ToggleButtonGroup
                    data={data}
                    value={value}
                    onChange={handleChange}
                />
            </CodeBox>
            <CodeBox
                components={{ ToggleButton, ToggleButtonGroup, Delete, User, SearchIcon, Off }}
                code={exclusiveToggleBtnGroup}
                title={'切换按钮组（单选）'}
                description={'互斥的切换按钮组'}
            >
                <ToggleButtonGroup
                    data={data}
                    value={valueE}
                    exclusive
                    onChange={handleExclusiveChange}
                />
            </CodeBox>
            <APITable data={apiData} />
            <APITable
                data={toggleButtonGroupApi}
                showApi={false}
                subTitle={'ToggleButtonGroup'}
            />
        </div>
    );
};

export default ParaToggleButton;
