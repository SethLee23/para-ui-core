/**
 * @author linhd
 * @date 2022/9/19 6:35 PM
 * @description 本地过滤搜索表格
 */
import React, {FunctionComponent, useEffect, useState} from 'react';
import Table from 'src/Table';
import TextField from "src/TextField";
import {HeadDataProps} from "src/Table/interface";
import CodeBox from '../../../components/codeBox';
import {localFilterSearchTable} from '../codeString';

const LocalFilterSearchTable: FunctionComponent = () => {
    const [dataSource, setDataSource] = useState<any[]>([]);
    const [searchKey, setSearchKey] = useState<any>('')

    useEffect(() => {
        const arr: any[] = [];
        for (let i = 0; i < 500; i += 1) {
            const obj: any = {
                key: i + 'key',
                name: '张三',
                age: 18,
                sex: i % 2,
                address: `上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号
                上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666
                号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666
                号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号
                上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上
                海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666
                号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号上海市浦东新区川沙新镇666号`
            }
            arr.push(obj);
        }
        setDataSource(arr);
    }, [])

    const headData: HeadDataProps[] = [
        {
            name: 'key',
            label: 'key',
            align: 'left',
            selected: true,
            sort: false
        },
        {
            name: 'name',
            label: '姓名',
            selected: true
        },
        {
            name: 'age',
            label: '年龄',
            selected: true,
            filter: true,
            enums: [
                {
                    displayName: '18',
                    value: 18
                },
                {
                    displayName: '20',
                    value: 20
                }
            ]
        },
        {
            name: 'sex',
            label: '性别',
            selected: true,
            filter: true,
            filterRadio: true,
            enums: [
                {
                    displayName: '男',
                    value: 1
                },
                {
                    displayName: '女',
                    value: 0
                }
            ]
        },
        {
            name: 'address',
            label: '地址地址地址地址地址地址地址地址地址地址地址地址',
            selected: true
        }
    ];

    return (
        <CodeBox
            code={localFilterSearchTable}
            components={{Table,useEffect,useState,TextField}}
            title={'本地过滤搜索'}
            description={<div>
                <p>1. searchKeyName 指定搜索条件匹配字段。</p>
                <p>2. filterSearchCallback 本地搜索过滤事件回调 true符合条件,false过滤数据, 用来自定义。</p>
            </div>}
        >
            <div style={{width: '100%', height: '600px'}}>
                <TextField value={searchKey} onChange={(e:any)=>setSearchKey(e.target.value)} style={{marginBottom: '20px'}}/>
                <Table
                    data={dataSource}
                    headData={headData}
                    sortTable={true}
                    filter={true}
                    searchKeyName={['key', 'name']}
                    search={{searchKey: searchKey}}
                />
            </div>
        </CodeBox>
    )
}

export default LocalFilterSearchTable;

