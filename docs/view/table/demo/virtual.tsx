/**
 * @author linhd
 * @date 2024/12/16 16:02
 * @description 虚拟表格
 */
import React, {FunctionComponent} from 'react';
import Table from 'src/Table';
import CodeBox from '../../../components/codeBox';
import {virtualTable} from '../codeString';
import {HeadDataProps} from "../../../../src/Table/interface";

const VirtualTable: FunctionComponent = () => {
    const headData: HeadDataProps[] = [
        {
            name: 'key',
            label: 'key',
            align: 'left',
            selected: true,
            sort: false,
            width: 50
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
            filterRadioL: true,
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
            code={virtualTable}
            title={'虚拟表格'}
            components={{Table}}
            description={
                <div>
                    <p>1. 通过 virtual 参数来控制。</p>
                    <p>2. 显示页条数 必须大于 当前刚好排满显示条数 + 20，才会虚拟滚动。</p>
                </div>
            }
        >
            <div style={{width: '100%', height: '600px'}}>
                <Table
                    tableKey={'drag-table'}
                    ctx={'demo'}
                    url={'/list'}
                    headData={headData}
                    sizeArr={[50, 100, 1000, 10000]}
                    virtual={true}
                />
            </div>
        </CodeBox>
    )
}

export default VirtualTable;

