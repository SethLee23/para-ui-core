import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import OperateBtn, {OperateBtnListProps} from 'src/OperateBtn';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicOperateBtn,clickOperateBtn} from './codeString';
import apiData, {apiDataItem} from './api';
import Delete from "@para-ui/icons/Delete";
import EditOutline from "@para-ui/icons/EditOutline";
import BlacklistAudit from "@para-ui/icons/BlacklistAudit";
import Accelerate from "@para-ui/icons/Accelerate";
import './index.scss';

const list: OperateBtnListProps[] = [
    {
        label: '编辑',
        icon: <EditOutline />,
        onClick: (item: OperateBtnListProps) => {
            console.log(item)
        }
    },
    {
        label: '查看',
        disabled: true,
        icon: <BlacklistAudit />
    },
    {
        label: '删除',
        icon: <Delete />,
        danger: true
    },
    {
        label: '清理',
        icon: <Accelerate />
    },
    {
        label: '清理清理清理清理清理',
        icon: <Accelerate />
    },
    {
        label: '清理禁用',
        disabled: true,
        icon: <Accelerate />
    },
    {
        label: '清理',
        danger: true,
        icon: <Accelerate />
    }
]

const ParaOperateBtn: FunctionComponent = () => {

    const clickBtn = (item: OperateBtnListProps) => {
        console.log(item, 'clickBtn')
    }

    return (
        <div className={'paraui-operate-btn-demo'}>
            <Title name={'表格操作按钮'}>代码演示</Title>
            <CodeBox
                code={basicOperateBtn}
                title={'基本'}
                description={'表格操作按钮。'}
            >
                <OperateBtn size={"small"} list={list} onClick={clickBtn} />
                <br />
                <OperateBtn size={"medium"} list={list} />
                <br />
                <OperateBtn size={"large"} list={list} />
            </CodeBox>
            <CodeBox
                code={clickOperateBtn}
                title={'点击事件'}
                description={
                    <>
                        <p>1. list里面存在onClick事件,那么组件身上的onClick将会失效</p>
                    </>
                }
            >
                <OperateBtn list={list} onClick={clickBtn} />
            </CodeBox>
            <APITable data={apiData} />
            <APITable data={apiDataItem} showApi={false} subTitle={'OperateBtnListProps'}/>
        </div>
    );
};

export default ParaOperateBtn;
