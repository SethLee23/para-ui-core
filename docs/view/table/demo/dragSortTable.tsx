/**
 * @author linhd
 * @date 2022/9/19 6:35 PM
 * @description 表格拖动列
 */
import React, {FunctionComponent, useEffect, useState} from 'react';
import Table from 'src/Table';
import CodeBox from '../../../components/codeBox';
import {dragSortTable} from '../codeString';
import {HeadDataProps} from "../../../../src/Table/interface";
import {OperateBtnListProps} from "../../../../src";
import EditOutline from "@para-ui/icons/EditOutline";
import BlacklistAudit from "@para-ui/icons/BlacklistAudit";
import Delete from "@para-ui/icons/Delete";

const DragSortTable: FunctionComponent = () => {
    const [dataSource, setDataSource] = useState<any[]>([]);
    const [loadingMapping, setLoadingMapping] = useState<any>({});
    const [radioValue, setRadioValue] = useState<any>();
    const [checkValue, setCheckValue] = useState<any>([]);

    useEffect(() => {
        const arr: any[] = [];
        for (let i = 0; i < 5; i += 1) {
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
            sort: false,
            width: 80,
            fixed: "left"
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
            selected: true,
            fixed: "right",
            width: '200px'
        }
    ];

    const handBtnList = (row: any): OperateBtnListProps[] => {
        return [
            {
                label: '编辑',
                icon: <EditOutline />,
                onClick: async (item: OperateBtnListProps) => {
                    console.log(row, item)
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
                icon: <BlacklistAudit />,
                onClick: (item: OperateBtnListProps) => {
                    console.log(row, item)
                    const loadingJson = loadingMapping[row.key] || {};
                    loadingJson.view = true;
                    loadingMapping[row.key] = loadingJson;
                    setLoadingMapping({...loadingMapping});
                    setTimeout(() => {
                        loadingJson.view = false;
                        loadingMapping[row.key] = loadingJson;
                        setLoadingMapping({...loadingMapping});
                    }, 1000)
                }
            },
            {
                label: '删除',
                icon: <Delete />,
                danger: true
            },
            {
                label: '清理'
            },
            {
                label: '清理清理'
            }
        ]
    }

    const changeCheck = (a: any, b: any) => {
        console.log('多选', a, b);
        setCheckValue(a);
    }

    const changeRadio = (a: any, b: any) => {
        console.log('单选', a, b);
        setRadioValue(a);
    }

    return (
        <CodeBox
            code={dragSortTable}
            title={'拖拽表格行'}
            components={{Table, useState, useEffect, EditOutline, BlacklistAudit, Delete}}
            description={
                <div>
                    <p>1. 通过 dragColumn 参数来控制是否有拖动列,默认是true,可拖动。</p>
                </div>
            }
        >
            <div style={{width: '100%', height: '600px'}}>
                <Table
                    data={dataSource}
                    headData={headData}
                    sortTable={true}
                    filter={true}
                    rememberColumns={false}
                    dragRow={true}
                    //showColumns={false}
                    //check={true}
                    //radio={true}
                    checkDefaultValue={checkValue}
                    radioDefaultValue={radioValue}
                    setCheck={changeCheck}
                    setRadio={changeRadio}
                    pagination={false}
                    operate={{
                        label: '操作',
                        //width: '200px',
                        operateBtnRender: (row: any) => {
                            return {
                                list: handBtnList(row),
                                loadingMapping: loadingMapping[row.key]
                            };
                        }
                    }}
                />
            </div>
        </CodeBox>
    )
}

export default DragSortTable;

