/**
* @author linhd
* @date 2022/11/23 11:10 AM
* @description 默认排序,过滤
*/
import React, {FunctionComponent} from 'react';
import Table from 'src/Table';
import {HeadDataProps} from "src/Table/interface";
import CodeBox from '../../../components/codeBox';
import {defaultFilterSortTable} from '../codeString';

const LocalFilterSearchTable: FunctionComponent = () => {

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
            code={defaultFilterSortTable}
            components={{Table}}
            title={'默认排序,过滤'}
            description={<div>
                <p>1. defaultSortValue 默认排序</p>
                <p>2. defaultFilterValue 默认过滤</p>
            </div>}
        >
            <div style={{width: '100%', height: '600px'}}>
                <Table
                    ctx={'demo'}
                    url={'/list'}
                    headData={headData}
                    sortTable={true}
                    filter={true}
                    defaultSortValue={{
                        age: 'desc',
                        sex: 'asc'
                    }}
                    defaultFilterValue={{
                        age: [18],
                        sex: [0]
                    }}
                />
            </div>
        </CodeBox>
    )
}

export default LocalFilterSearchTable;

