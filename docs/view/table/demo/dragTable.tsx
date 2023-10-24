/**
 * @author linhd
 * @date 2022/9/19 6:35 PM
 * @description 表格拖动列
 */
import React, {FunctionComponent} from 'react';
import Table from 'src/Table';
import CodeBox from '../../../components/codeBox';
import {dragTable} from '../codeString';
import {HeadDataProps} from "../../../../src/Table/interface";

const DragTable: FunctionComponent = () => {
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
            code={dragTable}
            title={'拖动列'}
            components={{Table}}
            description={
                <div>
                    <p>1. 通过 dragColumn 参数来控制是否有拖动列,默认是true,可拖动。</p>
                    <p>2. 单选框,复选框,操作列序列化,嵌套标志,这几列不可拖动。</p>
                    <p>3. lineWidth 可以设置拖动的最小宽度,默认80。</p>
                    <p>4. 可以设置在headData里面设置width,如果比lineWidth小,那最小宽就会去headData里面设置width。</p>
                    <p>5. 默认会存储本地, 可通过 rememberColumns 来修改是否记录。</p>
                </div>
            }
        >
            <div style={{width: '100%', height: '600px'}}>
                <Table
                    tableKey={'drag-table'}
                    ctx={'demo'}
                    url={'/list'}
                    headData={headData}
                    sortTable={true}
                    filter={true}
                />
            </div>
        </CodeBox>
    )
}

export default DragTable;

