import React, {useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import SortBox, {SortBoxListItemProps} from '../../../src/SortBox';
import {$prefixCls} from "../../../src/GlobalContext/constant";

describe('SortBox Component', () => {
    it('renders correctly fill', () => {
        let val: any = '';
        const Test = () => {
            const [list, setList] = useState<SortBoxListItemProps[]>([
                {
                    render: <div style={{paddingLeft: '20px'}}>1多行的文本示例。多行的文本示例，多行的文本示例</div>,
                    id: '1'
                },
                {
                    render: <div
                        style={{paddingLeft: '20px'}}>2多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例</div>,
                    id: '2'
                },
                {
                    render: <div
                        style={{paddingLeft: '20px'}}>3多行的文本示例，多行的文本示例，多行的文本示例，多行的文本示例</div>,
                    id: '3'
                }
            ])
            const onSort = (arr: any[]) => {
                val = `${arr[0].id}${arr[1].id}${arr[2].id}`;
                setList(arr);
            }
            return (
                <SortBox style={{width: '400px'}} list={list} onSort={onSort} className={'demo'} />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-sort-box-fill`);
        expect(dom).toBeInTheDocument();
        const btn = document.querySelector(`.${$prefixCls}-sort-box-fill > div > .sort-item:first-child > .opera-box .sort-icon`)!;
        fireEvent.mouseDown(btn!);
        //expect(val).toBe('123');
    });
    it('renders correctly border', () => {
        const Test = () => {
            const [list, setList] = useState<SortBoxListItemProps[]>([
                {
                    render: <div style={{paddingLeft: '20px'}}>1多行的文本示例。多行的文本示例，多行的文本示例</div>
                },
                {
                    render: <div
                        style={{paddingLeft: '20px'}}>2多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例</div>
                },
                {
                    render: <div
                        style={{paddingLeft: '20px'}}>3多行的文本示例，多行的文本示例，多行的文本示例，多行的文本示例</div>
                }
            ])
            const onSort = (arr: any[]) => {
                setList(arr);
            }
            return (
                <SortBox style={{width: '400px'}} type="border" list={list} onSort={onSort} />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-sort-box-border`);
        expect(dom).toBeInTheDocument();
    });
    it('renders correctly none', () => {
        const Test = () => {
            const [list, setList] = useState<SortBoxListItemProps[]>([
                {
                    render: <div style={{paddingLeft: '20px'}}>1多行的文本示例。多行的文本示例，多行的文本示例</div>
                },
                {
                    render: <div
                        style={{paddingLeft: '20px'}}>2多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例</div>
                },
                {
                    render: <div
                        style={{paddingLeft: '20px'}}>3多行的文本示例，多行的文本示例，多行的文本示例，多行的文本示例</div>
                }
            ])
            const onSort = (arr: any[]) => {
                setList(arr);
            }
            return (
                <SortBox style={{width: '400px'}} type="none" list={list} onSort={onSort} />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-sort-box-none`);
        expect(dom).toBeInTheDocument();
    });
});
