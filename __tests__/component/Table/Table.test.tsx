import React, {useEffect, useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import Table from '../../../src/Table';
import Checkbox from '../../../src/Checkbox';
import {HeadDataProps, OrderType} from "../../../src/Table/interface";
import {sleep} from "../../utils";
import {$prefixCls} from "../../../src/GlobalContext/constant";
import {OperateBtnListProps} from "../../../src";
import EditOutline from "@para-ui/icons/EditOutline";
import BlacklistAudit from "@para-ui/icons/BlacklistAudit";
import Delete from "@para-ui/icons/Delete";

describe('Table Component', () => {
    it('Table correctly', async () => {
        const Test = () => {
            const [dataSource, setDataSource] = useState<any[]>([]);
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
                },
                {
                    name: 'name',
                    label: '姓名',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'age',
                    label: '年龄',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'sex',
                    label: '性别',
                    selected: true
                },
                {
                    name: 'address',
                    label: '地址地址地址地址地址地址地址地址地址地址地址地址',
                    selected: true
                }
            ];
            const handBtnList = (row: any): OperateBtnListProps[] => {
                return [
                    {
                        label: '编辑',
                        icon: <EditOutline />,
                    },
                    {
                        key: 'view',
                        label: '查看',
                        icon: <BlacklistAudit />,
                    },
                    {
                        label: '删除',
                        icon: <Delete />
                    },
                    {
                        label: '清理'
                    },
                    {
                        label: '清理清理'
                    }
                ]
            }
            return (
                <div style={{width: '100%', height: '600px'}}>
                    <Table
                        data={dataSource}
                        headData={headData}
                        dragColumn={false}
                        fixedColumn={false}
                        operate={{
                            label: '操作',
                            operateBtnRender: (row: any) => {
                                return {
                                    list: handBtnList(row)
                                };
                            }
                        }}
                        refreshInside={true}
                        rowClassMapping={{'0key': '0key'}}
                        onClickColumns={() => {
                        }}
                        onClickRow={() => {
                        }}
                        tableKey={'demo'}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            const tableDom = container.querySelector(`.${$prefixCls}-table`);
            expect(tableDom).toBeInTheDocument();
            await sleep(300);
            const paginationItemCom = container.querySelector('.component-pagination > .component-pagination-item-2')!;
            fireEvent.click(paginationItemCom);
            await sleep(300);
            const itemContent = screen.getByText('10key');
            expect(!!itemContent).toBe(true);
            const selectClick = container.querySelector('.select-content')!;
            fireEvent.click(selectClick);
            const selectItem = document.querySelector('.select-popover-list-item:nth-of-type(2)')!;
            fireEvent.click(selectItem);
            await sleep(300);
            const selectFlag = screen.getByText('19key');
            expect(!!selectFlag).toBe(true);
            const inputDom = container.querySelector('.skip-page-memo input')!;
            fireEvent.change(inputDom, {target: {value: 2}});
            fireEvent.keyUp(inputDom, {keyCode: 13});
            await sleep(300);
            const skipFlag = screen.getByText('39key');
            expect(!!skipFlag).toBe(true);
            const showColums = container.querySelector('.show-colums')!;
            fireEvent.click(showColums);
            await sleep(300);
            const columsItem = document.querySelector('.show-colums-select-item:first-child')!;
            fireEvent.click(columsItem);
            const th = container.querySelectorAll('thead tr th');
            expect(th.length).toBe(6);
            fireEvent.click(columsItem);
            const th1 = container.querySelectorAll('thead tr th');
            expect(th1.length).toBe(7);
            const defaultColums = document.querySelector('.show-colums-select-footer button')!;
            fireEvent.click(defaultColums);
            expect(th1.length).toBe(7);
            const tr = container.querySelector('tbody tr')!;
            fireEvent.click(tr);
            const refreshBtn = container.querySelector('.refresh-btn')!;
            fireEvent.click(refreshBtn);
        })
    });
    it('Table pagination false', async () => {
        const Test = () => {
            const [dataSource, setDataSource] = useState<any[]>([]);
            useEffect(() => {
                const arr: any[] = [];
                for (let i = 0; i < 20; i += 1) {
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
                },
                {
                    name: 'name',
                    label: '姓名',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'age',
                    label: '年龄',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'sex',
                    label: '性别',
                    selected: true
                },
                {
                    name: 'address',
                    label: '地址地址地址地址地址地址地址地址地址地址地址地址',
                    selected: true
                }
            ];
            return (
                <div style={{width: '100%', height: '600px'}}>
                    <Table
                        data={dataSource}
                        headData={headData}
                        pagination={false}
                        autoSize={false}
                        showColumns={false}
                        rememberColumns={false}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const tableDom = container.querySelector(`.${$prefixCls}-table-pagination`);
            expect(tableDom).not.toBeInTheDocument();
        })
    });
    it('Table radio', async () => {
        let radioVal: string = '';
        const Test = () => {
            const [dataSource, setDataSource] = useState<any[]>([]);
            const [radioValue, setRadioValue] = useState<string>();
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
                    selected: false,
                },
                {
                    name: 'name',
                    label: '姓名',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'age',
                    label: '年龄',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'sex',
                    label: '性别',
                    selected: true
                },
                {
                    name: 'address',
                    label: '地址地址地址地址地址地址地址地址地址地址地址地址',
                    selected: true
                }
            ];
            const operate: HeadDataProps = {
                label: '操作栏',
                render: (row: any) => {
                    return <div style={{overflow: 'hidden'}}>操作栏内容</div>
                }
            }
            const changeRadio = (a: string) => {
                radioVal = a;
                setRadioValue(a);
            }
            return (
                <div style={{width: '100%', height: '600px'}}>
                    <Table
                        data={dataSource}
                        headData={headData}
                        operate={operate}
                        radio={true}
                        radioDefaultValue={radioValue}
                        setRadio={changeRadio}
                        disabledArr={['1key']}
                        autoPagination={false}
                        paginationType={"simple"}
                        rememberColumns={false}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            const tableDom = container.querySelector(`.${$prefixCls}-table-radio`);
            expect(tableDom).toBeInTheDocument();
            await sleep(300);
            const radioDom = container.querySelector(`tbody > tr:first-child > td:first-child > .${$prefixCls}-radio`)!;
            fireEvent.click(radioDom);
            expect(radioVal).toBe('0key');
        })
    });
    it('Table check', async () => {
        let checkVal: string[] = [];
        const Test = () => {
            const [dataSource, setDataSource] = useState<any[]>([]);
            const [checkValue, setCheckValue] = useState<string[]>([]);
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
                },
                {
                    name: 'name',
                    label: '姓名',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'age',
                    label: '年龄',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'sex',
                    label: '性别',
                    selected: true
                },
                {
                    name: 'address',
                    label: '地址地址地址地址地址地址地址地址地址地址地址地址',
                    selected: true
                }
            ];
            const operate: HeadDataProps = {
                label: '操作栏',
                render: (row: any) => {
                    return <div style={{overflow: 'hidden'}}>操作栏内容</div>
                }
            }
            const changeCheck = (a: string[]) => {
                checkVal = a;
                setCheckValue(a);
            }
            return (
                <div style={{width: '100%', height: '600px'}}>
                    <Table
                        data={dataSource}
                        headData={headData}
                        operate={operate}
                        check={true}
                        checkDefaultValue={checkValue}
                        setCheck={changeCheck}
                        disabledArr={['1key']}
                        checkRememberPage={true}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            const tableDom = container.querySelector(`.${$prefixCls}-table-check`);
            expect(tableDom).toBeInTheDocument();
            await sleep(300);
            const clickDom = container.querySelector(`tbody > tr:first-child > td:first-child > .${$prefixCls}-checkbox`)!;
            fireEvent.click(clickDom);
            expect(JSON.stringify(checkVal)).toBe(JSON.stringify(['0key']));
            const headClickDom = container.querySelector(`thead > tr > th:first-child > .table-header-box > .${$prefixCls}-checkbox`)!;
            fireEvent.click(headClickDom);
            expect(checkVal.length).toBe(9);
            await sleep(300);
            fireEvent.click(headClickDom);
            expect(checkVal.length).toBe(0);
            await sleep(300);
            const allFooterSelect = container.querySelector(`.table-pagination-right .${$prefixCls}-checkbox`)!;
            fireEvent.click(allFooterSelect);
            expect(checkVal.length).toBe(9);
            await sleep(300);
            fireEvent.click(allFooterSelect);
            expect(checkVal.length).toBe(0);
        })
    });
    it('Table expandable', async () => {
        let expandVal: string = '';
        const Test = () => {
            const [dataSource, setDataSource] = useState<any[]>([]);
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
                },
                {
                    name: 'name',
                    label: '姓名',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'age',
                    label: '年龄',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'sex',
                    label: '性别',
                    selected: true
                },
                {
                    name: 'address',
                    label: '地址地址地址地址地址地址地址地址地址地址地址地址',
                    selected: true
                }
            ];
            const operate: HeadDataProps = {
                label: '操作栏',
                render: (row: any) => {
                    return <div style={{overflow: 'hidden'}}>操作栏内容</div>
                }
            }
            const expandable = (row: any) => {
                return (
                    <div>{row.key}---嵌套内容</div>
                )
            }
            return (
                <div style={{width: '100%', height: '600px'}}>
                    <Table
                        data={dataSource}
                        headData={headData}
                        operate={operate}
                        expandable={expandable}
                        defaultExpandAllRows={true}
                        disabledExpand={['1key']}
                        expandValue={['2key']}
                        onExpand={(row: any) => {
                            expandVal = row.key;
                        }}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            const tableDom = container.querySelector(`.${$prefixCls}-table-expandable`);
            expect(tableDom).toBeInTheDocument();
            await sleep(300);
            const clickDom = container.querySelector(`tbody > tr:first-child > td:first-child > svg`)!;
            fireEvent.click(clickDom);
            expect(expandVal).toBe('0key');
        })
    });
    it('Table sort', async () => {
        let sortData: any = {}
        const Test = () => {
            const [dataSource, setDataSource] = useState<any[]>([]);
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
                    selected: true
                },
                {
                    name: 'name',
                    label: '姓名',
                    selected: true,
                    sort: false
                },
                {
                    name: 'age',
                    label: '年龄',
                    selected: true,
                    width: '400px'
                },
                {
                    name: 'sex',
                    label: '性别',
                    selected: true
                },
                {
                    name: 'address',
                    label: '地址地址地址地址地址地址地址地址地址地址地址地址',
                    selected: true
                }
            ];
            const operate: HeadDataProps = {
                label: '操作栏',
                render: (row: any) => {
                    return <div style={{overflow: 'hidden'}}>操作栏内容</div>
                }
            }
            const expandable = (row: any) => {
                return (
                    <div>{row.key}---嵌套内容</div>
                )
            }
            return (
                <div style={{width: '100%', height: '600px'}}>
                    <Table
                        data={dataSource}
                        headData={headData}
                        operate={operate}
                        sortTable={true}
                        sortTableRadio={true}
                        expandable={expandable}
                        radio={true}
                        onSort={(data: { orderField?: string[], orderType: OrderType[] }) => {
                            sortData = data;
                        }}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const svgSort = container.querySelector('.table-sort-svg')!;
            expect(svgSort).toBeInTheDocument();
            const clickSvg = svgSort.querySelector('span')!;
            fireEvent.click(clickSvg);
            expect(sortData.orderField[0]).toBe('key')
            await sleep(300);
            fireEvent.click(clickSvg);
            await sleep(300);
            fireEvent.click(clickSvg);
            await sleep(300);
            expect(!!sortData.orderField[0]).toBe(false);
        })
    });
    it('Table filter', async () => {
        const Test = () => {
            const [dataSource, setDataSource] = useState<any[]>([]);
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
                    selected: true
                },
                {
                    name: 'name',
                    label: '姓名',
                    selected: true,
                    sort: false
                },
                {
                    name: 'age',
                    label: '年龄',
                    selected: true,
                    width: '400px'
                },
                {
                    name: 'sex',
                    label: '性别',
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
                    name: 'address',
                    label: '地址地址地址地址地址地址地址地址地址地址地址地址',
                    selected: true
                }
            ];
            const operate: HeadDataProps = {
                label: '操作栏',
                render: (row: any) => {
                    return <div style={{overflow: 'hidden'}}>操作栏内容</div>
                }
            }
            return (
                <div style={{width: '100%', height: '600px'}}>
                    <Table
                        data={dataSource}
                        headData={headData}
                        operate={operate}
                        filter={true}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const clickDom = container.querySelector('.table-header-filter span')!;
            fireEvent.click(clickDom);
            await sleep(300);
            const filterClickDom = document.querySelector('.filter-select-box .filter-select-item:first-child')!;
            fireEvent.click(filterClickDom);
            const confirmBtn = document.querySelector('.filter-select-footer button:last-child')!;
            fireEvent.click(confirmBtn);
            await sleep(300);
            const selectFilterDom = container.querySelector('.table-header-filter-select');
            expect(selectFilterDom).toBeInTheDocument();
            fireEvent.click(clickDom);
            await sleep(300);
            const cancelBtn = document.querySelector('.filter-select-footer button:first-child')!;
            fireEvent.click(cancelBtn);
            const selectFilterDom1 = container.querySelector('.table-header-filter-select');
            expect(selectFilterDom1).not.toBeInTheDocument();
        })
    });
    it('Table drag', async () => {
        const Test = () => {
            const [dataSource, setDataSource] = useState<any[]>([]);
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
                    width: 100,
                    fixed: 'left'
                },
                {
                    name: 'name',
                    label: '姓名',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'age',
                    label: '年龄',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'sex',
                    label: '性别',
                    selected: true
                },
                {
                    name: 'address',
                    label: '地址地址地址地址地址地址地址地址地址地址地址地址',
                    selected: true,
                    fixed: 'right'
                }
            ];
            const operate: HeadDataProps = {
                label: '操作栏',
                render: (row: any) => {
                    return <div style={{overflow: 'hidden'}}>操作栏内容</div>
                }
            }
            return (
                <div style={{width: '100%', height: '600px'}}>
                    <Table
                        data={dataSource}
                        headData={headData}
                        operate={operate}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const dragDom = container.querySelector('.th-element-draggable-box')!;
            const event = new MouseEvent('mousedown', {
                bubbles: true,
                cancelable: true,
            });
            Object.defineProperty(event, 'clientX', {value: 100});
            fireEvent(dragDom, event);
            const eventMove = new MouseEvent('mousemove', {
                bubbles: true,
                cancelable: true,
            });
            Object.defineProperty(eventMove, 'clientX', {value: 120});
            fireEvent(dragDom, eventMove);
            const eventUp = new MouseEvent('mouseup', {
                bubbles: true,
                cancelable: true,
            });
            Object.defineProperty(eventUp, 'clientX', {value: 120});
            fireEvent(dragDom, eventUp);
            await sleep(300);
            const tableContainer = container.querySelector('.table-contain')!;
            jest.spyOn(tableContainer, 'scrollLeft', 'get').mockReturnValue(0);
            jest.spyOn(tableContainer, 'scrollWidth', 'get').mockReturnValue(200);
            jest.spyOn(tableContainer, 'clientWidth', 'get').mockReturnValue(100);
            window.dispatchEvent(new Event('resize'));
            await sleep(300)
            jest.spyOn(tableContainer, 'scrollLeft', 'get').mockReturnValue(100);
            window.dispatchEvent(new Event('resize'));
            await sleep(300)
            jest.spyOn(tableContainer, 'scrollLeft', 'get').mockReturnValue(120);
            window.dispatchEvent(new Event('resize'));
        })
    });
    it('Table null', async () => {
        const Test = () => {
            const headData: HeadDataProps[] = [
                {
                    name: 'key',
                    label: 'key',
                    align: 'left',
                    selected: true,
                },
                {
                    name: 'name',
                    label: '姓名',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'age',
                    label: '年龄',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'sex',
                    label: '性别',
                    selected: true
                },
                {
                    name: 'address',
                    label: '地址地址地址地址地址地址地址地址地址地址地址地址',
                    selected: true
                }
            ];
            return (
                <div style={{width: '100%', height: '600px'}}>
                    <Table
                        data={[]}
                        headData={headData}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const noData = container.querySelector('.table-no-data')!;
            expect(noData).toBeInTheDocument();
        })
    });
    /*it('Table url', async () => {
        const Test = () => {
            const headData: HeadDataProps[] = [
                {
                    name: 'key',
                    label: 'key',
                    align: 'left',
                    selected: true,
                },
                {
                    name: 'name',
                    label: '姓名',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'age',
                    label: '年龄',
                    selected: true,
                    //width: '400px'
                },
                {
                    name: 'sex',
                    label: '性别',
                    selected: true
                },
                {
                    name: 'address',
                    label: '地址地址地址地址地址地址地址地址地址地址地址地址',
                    selected: true
                }
            ];
            return (
                <div style={{width: '100%', height: '600px'}}>
                    <Table
                        ctx={'demo'}
                        url={'/list'}
                        headData={headData}
                    />
                </div>
            )
        }
    });*/
    it('Table drag row', async () => {
        let bol = false;
        const Test = () => {
            const [dataSource, setDataSource] = useState<any[]>([]);
            const [loadingMapping, setLoadingMapping] = useState<any>({});
            const [checked, setChecked] = useState<any>(true);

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
                    };
                    arr.push(obj);
                }
                setDataSource(arr);
            }, []);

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
                            console.log(row, item);
                            const reslut: boolean = await new Promise((resolve, reject) => {
                                setTimeout(() => {
                                    resolve(false);
                                }, 2000);
                            });
                            return reslut;
                        }
                    },
                    {
                        key: 'view',
                        label: '查看',
                        icon: <BlacklistAudit />,
                        onClick: (item: OperateBtnListProps) => {
                            console.log(row, item);
                            const loadingJson = loadingMapping[row.key] || {};
                            loadingJson.view = true;
                            loadingMapping[row.key] = loadingJson;
                            setLoadingMapping({...loadingMapping});
                            setTimeout(() => {
                                loadingJson.view = false;
                                loadingMapping[row.key] = loadingJson;
                                setLoadingMapping({...loadingMapping});
                            }, 1000);
                        }
                    },
                    {
                        label: '删除',
                        icon: <Delete />,
                        //danger: true
                    },
                    {
                        label: '清理'
                    },
                    {
                        label: '清理清理'
                    }
                ];
            }

            const changeCheck = (event: React.ChangeEvent<HTMLInputElement>, bol: boolean) => {
                setChecked(bol);
            };

            const onDragRow = (list: any[], evt: any) => {

            }

            return (
                <>
                    <Checkbox label={'存在操作列'} checked={checked} onChange={changeCheck} />
                    <div style={{width: '100%', height: '600px', marginTop: '20px'}}>
                        <Table
                            data={dataSource}
                            headData={headData}
                            dragRow={true}
                            pagination={false}
                            operate={checked ? {
                                label: '操作',
                                //width: '200px',
                                operateBtnRender: (row: any) => {
                                    return {
                                        list: handBtnList(row),
                                        loadingMapping: loadingMapping[row.key]
                                    };
                                }
                            } : undefined}
                            onDragRow={onDragRow}
                        />
                    </div>
                </>
            );
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const btn = container.querySelector('.drag-row-btn')!;
            fireEvent.mouseDown(btn!);
        })
    });
});
