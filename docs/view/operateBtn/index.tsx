import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import OperateBtn, {OperateBtnListProps} from 'src/OperateBtn';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicOperateBtn, clickOperateBtn, loadingOperateBtn} from './codeString';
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
        //danger: true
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
        //danger: true,
        icon: <Accelerate />
    }
]

const list1: OperateBtnListProps[] = [
    {
        key: 'edit',
        label: '编辑',
        icon: <EditOutline />,
        onClick: async (item: OperateBtnListProps) => {
            const reslut: boolean = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve(false);
                }, 2000)
            })
            return reslut;
        }
    },
    {
        key: 'view',
        label: '查看',
        icon: <BlacklistAudit />
    },
    {
        key: 'del',
        label: '删除',
        icon: <Delete />,
        //danger: true
    },
    {
        key: 'clean',
        label: '清理',
        icon: <Accelerate />
    }
]

const ParaOperateBtn: FunctionComponent = () => {
    const [loadingMapping, setLoadingMapping] = useState<any>({
        view: false
    });

    const clickBtn = (item: OperateBtnListProps) => {
        console.log(item, 'clickBtn')
    }

    const clickBtn1 = async (item: OperateBtnListProps) => {
        if (item.key === 'view') {
            setLoadingMapping({
                view: true
            })
            setTimeout(() => {
                setLoadingMapping({
                    view: false
                })
            }, 1000)
            return;
        }
        const reslut: boolean = await new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve(false);
            }, 2000)
        })
        return reslut;
    }

    return (
        <div className={'paraui-operate-btn-demo'}>
            <Title name={'表格操作按钮'}>代码演示</Title>
            <CodeBox
                code={basicOperateBtn}
                title={'基本'}
                description={'表格操作按钮。'}
                components={{OperateBtn,Delete,EditOutline,BlacklistAudit,Accelerate,useState}}
            >
                <OperateBtn list={list} onClick={clickBtn} />
            </CodeBox>
            <CodeBox
                code={clickOperateBtn}
                components={{OperateBtn,Delete,EditOutline,BlacklistAudit,Accelerate,useState}}
                title={'点击事件'}
                description={
                    <>
                        <p>1. list里面存在onClick事件,那么组件身上的onClick将会失效</p>
                    </>
                }
            >
                <OperateBtn list={list} onClick={clickBtn} />
            </CodeBox>
            <CodeBox
                code={loadingOperateBtn}
                components={{OperateBtn,Delete,EditOutline,BlacklistAudit,Accelerate,useState}}
                title={'loading'}
                description={
                    <>
                        <p>1. 通过loadingMapping来自定义loading什么时候显示</p>
                        <p>2. loadingMapping不存在的, 组件默认会有loading状态</p>
                    </>
                }
            >
                <OperateBtn
                    list={list1}
                    onClick={clickBtn1}
                    loadingMapping={loadingMapping}
                />
            </CodeBox>
            <APITable data={apiData} />
            <APITable data={apiDataItem} showApi={false} subTitle={'OperateBtnListProps'} />
        </div>
    );
};

export default ParaOperateBtn;
