import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import CollapseBox from 'src/CollapseBox';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicCollapseBox,
} from './codeString';
import apiData from './api';
import './index.scss';

const ParaCollapseBox: FunctionComponent = () => {
    const [open, setOpen] = useState<boolean>(false);

    const clickBtn = () => {
        setOpen(!open);
    }

    return (
        <div className={'paraui-collapse-box-demo'}>
            <Title name={'折叠容器'}>代码演示</Title>
            <CodeBox
                code={basicCollapseBox}
                components={{Button,CollapseBox,useState}}
                title={'折叠容器'}
                description={'折叠容器,具有下拉收起过度动画的容器'}
            >
                <Button onClick={clickBtn}>{open ? '收起' : '展开'}</Button>
                <CollapseBox in={open}>
                    <div>折叠面板折叠面板折叠面板</div>
                    <div>折叠面板折叠面板折叠面板</div>
                    <div>折叠面板折叠面板折叠面板</div>
                    <div>折叠面板折叠面板折叠面板</div>
                    <div>折叠面板折叠面板折叠面板</div>
                    <div>折叠面板折叠面板折叠面板</div>
                    <div>折叠面板折叠面板折叠面板</div>
                    <div>折叠面板折叠面板折叠面板</div>
                    <div>折叠面板折叠面板折叠面板</div>
                    <div>折叠面板折叠面板折叠面板</div>
                    <div>折叠面板折叠面板折叠面板</div>
                </CollapseBox>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaCollapseBox;
