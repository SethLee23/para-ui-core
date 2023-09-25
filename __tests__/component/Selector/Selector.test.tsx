import React, {useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import Selector from '../../../src/Selector';
import {sleep} from "../../utils";
import {$prefixCls} from "../../../src/GlobalContext/constant";
import {SelectorAnyJson} from "../../../src/Selector/interface";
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
            const [val, setVal] = useState<any>([]);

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
                        nodeMode={'leaf'}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        layout={'list'}
                        value={val}
                        data={data}
                        detail={true}
                        detailRender={detailRender}
                        showbreadcrumbsHead={false}
                        onChange={onchange}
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
            const nodeItem = container.querySelector(`.selector-main-list-content-box .${$prefixCls}-selector-node:first-child`)!;
            fireEvent.click(nodeItem);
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
            const allSelect = container.querySelector(`.selector-main-list > .${$prefixCls}-selector-node`)!;
            fireEvent.click(allSelect);
            expect(valCom.length).toBe(14);
            await sleep(300);
            fireEvent.click(allSelect);
            expect(valCom.length).toBe(0);
            await sleep(300);
            const nodeItem = container.querySelector(`.selector-main-list-content-box .${$prefixCls}-selector-node:first-child`)!;
            fireEvent.click(nodeItem);
            expect(valCom[0].key).toBe('1-1');
            await sleep(300);
            fireEvent.click(nodeItem);
            await sleep(300);
            expect(valCom.length).toBe(0);
            await sleep(300);
            fireEvent.click(nodeItem);
            await sleep(300);
            const closeIcon = container.querySelector('.close')!;
            fireEvent.click(closeIcon);
            expect(valCom.length).toBe(0);
        })
    });
});
