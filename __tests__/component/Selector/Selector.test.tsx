import React, {useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import Selector from '../../../src/Selector';
import {sleep} from "../../utils";
import {$prefixCls} from "../../../src/GlobalContext/constant";
import {SelectorAnyJson} from "../../../src/Selector/interface";
import {Confirm} from '../../../src/Modal';
import {Delay} from "@paraview/lib";

describe('Selector Component', () => {
    it('Selector correctly', async () => {
        const data: any = [
            {
                label: '1-1',
                key: '1-1',
                info: '11',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-1',
                key: '1-1-1-1',
                info: '1111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-2',
                key: '1-1-1-2',
                info: '1112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1',
                key: '1-1-1',
                info: '111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-2',
                key: '1-1-2',
                info: '112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-3',
                key: '1-1-3',
                info: '113',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2',
                key: '1-2',
                info: '12',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-1',
                key: '1-2-1',
                info: '121',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-2',
                key: '1-2-2',
                info: '122',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-3',
                key: '1-2-3',
                info: '123',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3',
                key: '1-3',
                info: '13',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-1',
                key: '1-3-1',
                info: '131',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-2',
                key: '1-3-2',
                info: '132',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-3',
                key: '1-3-3',
                info: '133',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            }
        ];
        const Test = () => {
            const [val, setVal] = useState<any>([{
                key: '1-1',
                label: '1-1',
                subTitle: '副标题',
                tag: '标签'
            }]);

            /** 改变 */
            const onchange = (val: any, node: any, rawData: any) => {
                setVal(val);
            }

            /** 渲染详情 */
            const detailRender = async (item: SelectorAnyJson) => {
                await Delay(1000);
                return item.key;
            }

            return (
                <div style={{width: '100%', height: '500px'}}>
                    <Selector
                        disabled={['1-1']}
                        disabledChild={['1-1']}
                        nodeMode={'leaf'}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        value={val}
                        data={data}
                        detail={true}
                        detailRender={detailRender}
                        showbreadcrumbsHead={false}
                        selectMode={"check"}
                        onChange={onchange}
                        selectRenderItem={() => {
                            return '123'
                        }}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            const box = container.querySelector(`.${$prefixCls}-selector`);
            expect(box).toBeInTheDocument();
            await sleep(300);
            const detail = container.querySelector('.detail')!;
            fireEvent.mouseOver(detail);
            await sleep(2000);
            fireEvent.mouseLeave(detail);
            const allSelect = container.querySelector(`.selector-main-list > .${$prefixCls}-selector-node`)!;
            fireEvent.click(allSelect);
            await sleep(300);
            fireEvent.click(allSelect);
            await sleep(300);
        })
    });
    it('Selector pagination', async () => {
        const data: any = [
            {
                label: '1-1',
                key: '1-1',
                info: '11',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-1',
                key: '1-1-1-1',
                info: '1111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-2',
                key: '1-1-1-2',
                info: '1112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1',
                key: '1-1-1',
                info: '111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-2',
                key: '1-1-2',
                info: '112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-3',
                key: '1-1-3',
                info: '113',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2',
                key: '1-2',
                info: '12',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-1',
                key: '1-2-1',
                info: '121',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-2',
                key: '1-2-2',
                info: '122',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-3',
                key: '1-2-3',
                info: '123',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3',
                key: '1-3',
                info: '13',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-1',
                key: '1-3-1',
                info: '131',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-2',
                key: '1-3-2',
                info: '132',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-3',
                key: '1-3-3',
                info: '133',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            }
        ];
        const Test = () => {
            return (
                <div style={{width: '100%', height: '500px'}}>
                    <Selector
                        defaultValue={[]}
                        isAllCheck={false}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        layout={'list'}
                        data={data}
                        showbreadcrumbsHead={false}
                        pagination={true}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const more = container.querySelector('.selector-main-list-more')!;
            fireEvent.click(more)!;
            await sleep(300);
            const nodeItem = container.querySelectorAll(`.${$prefixCls}-selector-node`)!;
            expect(nodeItem.length).toBe(14);
        })
    });
    it('Selector level', async () => {
        const data: any = [
            {
                label: '1-1',
                key: '1-1',
                info: '11',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-1',
                parentId: '1-1-1',
                key: '1-1-1-1',
                info: '1111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-2',
                parentId: '1-1-1',
                key: '1-1-1-2',
                info: '1112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1',
                key: '1-1-1',
                parentId: '1-1',
                info: '111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-2',
                parentId: '1-1',
                key: '1-1-2',
                info: '112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-3',
                parentId: '1-1',
                key: '1-1-3',
                info: '113',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2',
                key: '1-2',
                info: '12',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-1',
                key: '1-2-1',
                parentId: '1-2',
                info: '121',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-2',
                key: '1-2-2',
                parentId: '1-2',
                info: '122',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-3',
                parentId: '1-2',
                key: '1-2-3',
                info: '123',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3',
                key: '1-3',
                info: '13',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-1',
                key: '1-3-1',
                parentId: '1-3',
                info: '131',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-2',
                key: '1-3-2',
                parentId: '1-3',
                info: '132',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-3',
                parentId: '1-3',
                key: '1-3-3',
                info: '133',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            }
        ];
        const Test = () => {
            const [val, setVal] = useState<any>([]);

            /** 改变 */
            const onchange = (val: any, node: any, rawData: any) => {
                setVal(val);
            }
            return (
                <div style={{width: '100%', height: '500px'}}>
                    <Selector
                        layout={"tb"}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        value={val}
                        selectMode={"check"}
                        data={data}
                        breadcrumbsHead={{
                            label: '上海派拉',
                            value: ''
                        }}
                        onChange={onchange}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const lowerChild = container.querySelector('.lower-child')!;
            fireEvent.click(lowerChild);
            await sleep(300);
            const lowerChild1 = container.querySelector('.lower-child')!;
            fireEvent.click(lowerChild1);
            const breadCrumbs = container.querySelector('.breadcrumbs-item')!;
            fireEvent.click(breadCrumbs);
            const nodeItem = container.querySelector(`.selector-main-list-content-box .${$prefixCls}-selector-node:nth-child(2)`)!;
            fireEvent.click(nodeItem);
            await sleep(300);
            const nodeItem1 = container.querySelector(`.selector-main-list-content-box .${$prefixCls}-selector-node:first-child`)!;
            fireEvent.click(nodeItem1);
            await sleep(300);
        })
    });
    it('Selector disabled', async () => {
        const data: any = [
            {
                label: '1-1',
                key: '1-1',
                info: '11',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-1',
                key: '1-1-1-1',
                info: '1111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-2',
                key: '1-1-1-2',
                info: '1112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1',
                key: '1-1-1',
                info: '111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-2',
                key: '1-1-2',
                info: '112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-3',
                key: '1-1-3',
                info: '113',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2',
                key: '1-2',
                info: '12',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-1',
                key: '1-2-1',
                info: '121',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-2',
                key: '1-2-2',
                info: '122',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-3',
                key: '1-2-3',
                info: '123',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3',
                key: '1-3',
                info: '13',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-1',
                key: '1-3-1',
                info: '131',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-2',
                key: '1-3-2',
                info: '132',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-3',
                key: '1-3-3',
                info: '133',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            }
        ];
        const Test = () => {
            return (
                <div style={{width: '100%', height: '500px'}}>
                    <Selector
                        disabled={true}
                        nodeMode={'leaf'}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        selectMode={"check"}
                        layout={'list'}
                        data={data}
                        showbreadcrumbsHead={false}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            const allSelect = container.querySelector(`.selector-main-list > .${$prefixCls}-selector-node`)!;
            fireEvent.click(allSelect);
            await sleep(300);
            const nodeItem = container.querySelector(`.selector-main-list-content-box .${$prefixCls}-selector-node:first-child`)!;
            fireEvent.click(nodeItem);
        })
    });
    it('Selector search', async () => {
        const data: any = [
            {
                label: '1-1',
                key: '1-1',
                info: '11',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-1',
                parentId: '1-1-1',
                key: '1-1-1-1',
                info: '1111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-2',
                parentId: '1-1-1',
                key: '1-1-1-2',
                info: '1112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1',
                key: '1-1-1',
                parentId: '1-1',
                info: '111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-2',
                parentId: '1-1',
                key: '1-1-2',
                info: '112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-3',
                parentId: '1-1',
                key: '1-1-3',
                info: '113',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2',
                key: '1-2',
                info: '12',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-1',
                key: '1-2-1',
                parentId: '1-2',
                info: '121',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-2',
                key: '1-2-2',
                parentId: '1-2',
                info: '122',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-3',
                parentId: '1-2',
                key: '1-2-3',
                info: '123',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3',
                key: '1-3',
                info: '13',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-1',
                key: '1-3-1',
                parentId: '1-3',
                info: '131',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-2',
                key: '1-3-2',
                parentId: '1-3',
                info: '132',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-3',
                parentId: '1-3',
                key: '1-3-3',
                info: '133',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            }
        ];

        const data1: any = [
            {
                label: '1-1',
                key: '1-1',
                info: '11',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-1',
                parentId: '1-1-1',
                key: '1-1-1-1',
                info: '1111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-2',
                parentId: '1-1-1',
                key: '1-1-1-2',
                info: '1112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-2',
                key: '1-2',
                info: '12',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-1',
                key: '1-2-1',
                parentId: '1-2',
                info: '121',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-2',
                key: '1-2-2',
                parentId: '1-2',
                info: '122',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            }
        ];

        const Test = () => {
            const [val, setVal] = useState<any>([]);

            /** 改变 */
            const onchange = (val: any, node: any, rawData: any) => {
                setVal(val);
            }

            /** 搜索事件 */
            const onSearch = async (val: string) => {
                await Delay(1000);
                return {data: {data: data1, isTree: true}};
            }

            const warnWithPromise = async () => {
                return await Confirm.warn({
                    title: '提示',
                    content: '是否选中当前数据',
                });
            }

            /** 选择事件 返回true不会触发onchange */
            const onSelect = async (item: SelectorAnyJson | SelectorAnyJson[]) => {
                const bol = await warnWithPromise();
                return !bol;
            }

            return (
                <div style={{width: '100%', height: '500px'}}>
                    <Selector
                        nodeMode={'leaf'}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        selectMode={"check"}
                        data={data}
                        value={val}
                        search={true}
                        onSearch={onSearch}
                        onSelect={onSelect}
                        onChange={onchange}
                        searchTrigger={"onEnter"}
                        onRefresh={() => {
                        }}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const inputDom = container.querySelector('input')!;
            fireEvent.change(inputDom, {target: {value: '1'}});
            fireEvent.keyDown(inputDom, {keyCode: 13});
            await sleep(1500);
            const nodeItem = container.querySelectorAll(`.selector-main-search-content .selector-main-list-content-box > .${$prefixCls}-selector-node`)!;
            expect(nodeItem.length).toBe(4);
            const lowerChild = container.querySelector('.selector-main-search-content .lower-child')!;
            fireEvent.click(lowerChild);
            await sleep(1000);
            fireEvent.change(inputDom, {target: {value: ''}});
            fireEvent.keyDown(inputDom, {keyCode: 13});
            await sleep(1000);
            const nodeItemFirst = container.querySelector(`.selector-main-list-content-box > .${$prefixCls}-selector-node:first-child`)!;
            fireEvent.click(nodeItemFirst);
            await sleep(1000);
        })
    });
    it('Selector groupRange', async () => {
        const data: any = [
            {
                label: '1-1',
                key: '1-1',
                info: '11',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-1',
                parentId: '1-1-1',
                key: '1-1-1-1',
                info: '1111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-2',
                parentId: '1-1-1',
                key: '1-1-1-2',
                info: '1112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1',
                key: '1-1-1',
                parentId: '1-1',
                info: '111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-2',
                parentId: '1-1',
                key: '1-1-2',
                info: '112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-3',
                parentId: '1-1',
                key: '1-1-3',
                info: '113',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2',
                key: '1-2',
                info: '12',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-1',
                key: '1-2-1',
                parentId: '1-2',
                info: '121',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-2',
                key: '1-2-2',
                parentId: '1-2',
                info: '122',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-3',
                parentId: '1-2',
                key: '1-2-3',
                info: '123',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3',
                key: '1-3',
                info: '13',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-1',
                key: '1-3-1',
                parentId: '1-3',
                info: '131',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-2',
                key: '1-3-2',
                parentId: '1-3',
                info: '132',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-3',
                parentId: '1-3',
                key: '1-3-3',
                info: '133',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            }
        ];

        const Test = () => {
            const [val, setVal] = useState<any>(undefined);

            /** 改变 */
            const onchange = (val: any, node: any, rawData: any) => {
                setVal(val);
            }

            return (
                <div style={{width: '100%', height: '500px'}}>
                    <Selector
                        nodeMode={'leaf'}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        selectMode={"check"}
                        data={data}
                        value={val}
                        search={true}
                        groupType={[
                            {
                                label: '组织',
                                value: 'org'
                            },
                            {
                                label: '用户',
                                value: 'user'
                            }
                        ]}
                        groupRange={"searchList"}
                        onChange={onchange}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const nodeItem = container.querySelector(`.selector-main-list-content-box .${$prefixCls}-selector-node`)!;
            fireEvent.click(nodeItem);
        })
    });
    it('Selector radio', async () => {
        const data: any = [
            {
                label: '1-1',
                key: '1-1',
                info: '11',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-1',
                key: '1-1-1-1',
                info: '1111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-2',
                key: '1-1-1-2',
                info: '1112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1',
                key: '1-1-1',
                info: '111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-2',
                key: '1-1-2',
                info: '112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-3',
                key: '1-1-3',
                info: '113',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2',
                key: '1-2',
                info: '12',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-1',
                key: '1-2-1',
                info: '121',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-2',
                key: '1-2-2',
                info: '122',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-3',
                key: '1-2-3',
                info: '123',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3',
                key: '1-3',
                info: '13',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-1',
                key: '1-3-1',
                info: '131',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-2',
                key: '1-3-2',
                info: '132',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-3',
                key: '1-3-3',
                info: '133',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            }
        ];
        let valCom: string;
        const Test = () => {
            const [val, setVal] = useState<any>([]);

            /** 改变 */
            const onchange = (val: any, node: any, rawData: any) => {
                setVal(val);
                if (val) valCom = val.key;
                else valCom = val;
            }
            return (
                <div style={{width: '100%', height: '500px'}}>
                    <Selector
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        selectMode={"radio"}
                        value={val}
                        data={data}
                        showbreadcrumbsHead={false}
                        onChange={onchange}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const nodeItem = container.querySelector(`.${$prefixCls}-selector-node:first-child`)!;
            fireEvent.click(nodeItem);
            expect(valCom).toBe('1-1');
            await sleep(300);
            const closeIcon = container.querySelector('.close')!;
            fireEvent.click(closeIcon);
            expect(valCom).toBe(null);
        })
    });
    it('Selector check', async () => {
        const data: any = [
            {
                label: '1-1',
                key: '1-1',
                info: '11',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-1',
                key: '1-1-1-1',
                info: '1111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1-2',
                key: '1-1-1-2',
                info: '1112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-1',
                key: '1-1-1',
                info: '111',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-2',
                key: '1-1-2',
                info: '112',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'org'
            },
            {
                label: '1-1-3',
                key: '1-1-3',
                info: '113',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2',
                key: '1-2',
                info: '12',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-1',
                key: '1-2-1',
                info: '121',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-2',
                key: '1-2-2',
                info: '122',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-2-3',
                key: '1-2-3',
                info: '123',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3',
                key: '1-3',
                info: '13',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-1',
                key: '1-3-1',
                info: '131',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-2',
                key: '1-3-2',
                info: '132',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            },
            {
                label: '1-3-3',
                key: '1-3-3',
                info: '133',
                img: './selector.png',
                subTitle: '副标题',
                tag: '标签',
                type: 'user'
            }
        ];
        let valCom: any[] = [];
        const Test = () => {
            const [val, setVal] = useState<any>([]);

            /** 改变 */
            const onchange = (val: any, node: any, rawData: any) => {
                setVal(val);
                valCom = val;
            }

            return (
                <div style={{width: '100%', height: '500px'}}>
                    <Selector
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        selectMode={"check"}
                        value={val}
                        data={data}
                        showbreadcrumbsHead={false}
                        onChange={onchange}
                    />
                </div>
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            await sleep(300);
            const nodeItem = container.querySelector(`.selector-main-list-content-box .${$prefixCls}-selector-node:first-child`)!;
            fireEvent.click(nodeItem);
            expect(valCom[0].key).toBe('1-1');
            await sleep(300);
            fireEvent.click(nodeItem);
            await sleep(300);
            expect(valCom.length).toBe(0);
            const allSelect = container.querySelector(`.selector-main-list > .${$prefixCls}-selector-node`)!;
            fireEvent.click(allSelect);
            expect(valCom.length).toBe(14);
            await sleep(300);
            const closeIcon = container.querySelector('.close')!;
            fireEvent.click(closeIcon);
            expect(valCom.length).toBe(13);
            await sleep(300);
            fireEvent.click(allSelect);
            await sleep(300);
            fireEvent.click(allSelect);
            expect(valCom.length).toBe(0);
        })
    });
});
