import React, {FunctionComponent, useEffect, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Desktop from 'src/Desktop';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicDeskTop} from './codeString';
import apiData from './api';
import {ToObject} from "@paraview/lib";
import './index.scss';


const ParaDeskTop: FunctionComponent = () => {
    const [data, setData] = useState<any[]>([]);
    const [sort, setSort] = useState(ToObject(localStorage.getItem('testsort'), {}));

    useEffect(() => {
        const arr: any = [];
        for (let i = 0; i < 100; i++) {
            arr.push({key: 'app_' + i, name: 'test' + i});
        }
        arr[0].disable = true;
        arr[0].disabledTooltip = {title: '这是一个禁用提示'}
        setData(arr);
        console.log('arr', arr)
    }, [])

    const onSort = (sort: any) => {
        console.log('onSort', sort);
        localStorage.setItem('testsort', JSON.stringify(sort));
        setSort(sort);
    }

    return (
        <div className={'paraui-desk-top-demo'}>
            <Title name={'文件夹'}>代码演示</Title>
            <CodeBox
                components={{Desktop,useState,ToObject,useEffect}}
                code={basicDeskTop}
                title={'基本'}
                description={'基本。'}
            >
                <div style={{height: '600px', overflowY: 'auto', overflowX: 'hidden'}}>
                    <Desktop data={data} onSort={onSort} sort={sort} />
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaDeskTop;
