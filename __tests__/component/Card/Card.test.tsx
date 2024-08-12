import React, {useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import Card, {CardItemProps, CardLineNumProps} from '../../../src/Card';
import {$prefixCls} from "../../../src/GlobalContext/constant";
import {Delay} from "@paraview/lib";
import {sleep} from "../../utils";

describe('Card Component', () => {
    it('Fixed Width', () => {
        const Test = () => {
            const [list, setList] = useState<CardItemProps[]>([
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
                }
            ]);

            return (
                <Card
                    className={'demo'}
                    style={{}}
                    list={list}
                    backgroundImage={'url(./cardBg.png)'}
                    boxShadow={'1px 1px 10px 0px rgba(212,218,227,0.40)'}
                    border={'1px solid #d4dae3'}
                    loadingMoreRender={'数据正在加载中'}
                    moreRender={'鼠标滚动'}
                />
            );
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-card`);
        expect(dom).toBeInTheDocument();
    });
    it('Fixed number', () => {
        const Test = () => {
            const [list, setList] = useState<CardItemProps[]>([
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
                }
            ]);

            return (
                <Card
                    list={list}
                    border
                    lineNum={4}
                />
            );
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-card`)!;
        expect(dom).toBeInTheDocument();
        Object.defineProperty(dom, 'getBoundingClientRect', {
            value: () => {
                return {
                    width: 400
                }
            }
        });
        Object.defineProperty(dom.querySelector('.card-list'), 'getBoundingClientRect', {
            value: () => {
                return {
                    width: 394
                }
            }
        });
        window.dispatchEvent(new Event('resize'));
    });
    it('Adaptive number', async () => {
        const Test = () => {
            const [list, setList] = useState<CardItemProps[]>([
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
                }
            ]);

            const lineNum = [
                {
                    width: 200,
                    size: 1
                },
                {
                    width: 400,
                    size: 2
                },
                {
                    width: 600,
                    size: 3
                },
                {
                    width: 800,
                    size: 4
                }
            ];

            return (
                <Card list={list} lineNum={lineNum} boxShadow />
            );
        }
        const {container} = render(<Test />);
        await act(async ()=>{
            const dom = document.querySelector(`.${$prefixCls}-card`);
            expect(dom).toBeInTheDocument();
            Object.defineProperty(dom, 'getBoundingClientRect', {
                value: () => {
                    return {
                        width: 900
                    }
                }
            });
            window.dispatchEvent(new Event('resize'));
        })
    });
    it('Rolling Load', async () => {
        let bol: boolean = false;
        const Test = () => {
            const [list, setList] = useState<CardItemProps[]>([
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
                }
            ]);

            const lineNum = [
                {
                    width: 200,
                    size: 1
                },
                {
                    width: 400,
                    size: 2
                },
                {
                    width: 600,
                    size: 3
                },
                {
                    width: 800,
                    size: 4
                }
            ];

            const onMore = async () => {
                bol = true;
                await Delay(300);
                const listD = [...list, ...[
                    {
                        render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
                    },
                    {
                        render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
                    },
                    {
                        render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
                    },
                    {
                        render: <div style={{padding: '10px'}}>卡片</div>
                    },
                    {
                        render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
                    },
                    {
                        render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
                    }
                ]]
                setList(listD);
            };

            return (
                <div style={{height: '500px', width: '100%'}}>
                    <Card list={list} border boxShadow lineNum={lineNum} onMore={onMore} showMore={true} />
                </div>
            );
        }
        const {container} = render(<Test />);
        await act(async ()=>{
            const dom = document.querySelector(`.${$prefixCls}-card`);
            expect(dom).toBeInTheDocument();
            const scrollDom = container.querySelector(`.${$prefixCls}-card`)!;
            fireEvent.scroll(scrollDom, {deltaY: 1000});
            await sleep(500);
            expect(bol).toBe(true);
            fireEvent.scroll(scrollDom, {deltaY: 1000});
            await sleep(500);
        })
    });
});
