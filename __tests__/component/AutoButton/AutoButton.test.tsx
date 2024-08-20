import React from 'react';
import {act, fireEvent, render, screen} from '@testing-library/react';
import AutoButton, {AutoButtonItemProps} from '../../../src/AutoButton';
import {$prefixCls} from "../../../src/GlobalContext/constant";
import Plus from "@para-ui/icons/Plus";
import {sleep} from "../../utils";

describe('AutoButton Component', () => {
    it('AutoButton', async () => {
        let bol = false;
        const Test = () => {
            const list: AutoButtonItemProps[] = [
                {
                    variant: 'contained',
                    startIcon: <Plus />,
                    children: '按钮名称',
                    onClick: (option: any, evt: any) => {
                        bol = true;
                    }
                },
                {
                    variant: 'outlined',
                    startIcon: <Plus />,
                    children: '按钮名称',
                    disabled: true,
                    onClick: (option: any, evt: any) => {

                    }
                },
                {
                    variant: 'outlined',
                    startIcon: <Plus />,
                    children: '按钮名称',
                    onClick: (option: any, evt: any) => {

                    }
                },
                {
                    variant: 'outlined',
                    startIcon: <Plus />,
                    children: '按钮名称',
                    onClick: (option: any, evt: any) => {

                    }
                },
                {
                    variant: 'outlined',
                    startIcon: <Plus />,
                    children: '按钮名称',
                    onClick: (option: any, evt: any) => {

                    },
                    disabled: true,
                }
            ];

            return (
                <AutoButton
                    list={list}
                    className={'demo'}
                    style={{}}
                    moreMaxWidth={'500px'}
                    marginRight={'20px'}
                    morePlacement={'bottomLeft'}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-auto-button`);
        expect(dom).toBeInTheDocument();
        await act(async () => {
            const comDom = document.querySelector('.demo')
            jest.spyOn(comDom!, 'scrollWidth', 'get').mockReturnValue(200);
            jest.spyOn(comDom!, 'clientWidth', 'get').mockReturnValue(100);
            // 初始状态下，不应该显示 "more" 元素
            const moreDom = document.querySelector('.auto-button-more');
            expect(moreDom).toBeNull();
            window.dispatchEvent(new Event('resize'));
            await sleep(300);
            const moreDomShow = document.querySelector('.auto-button-more');
            expect(moreDomShow).toBeInTheDocument();
            fireEvent.mouseOver(moreDomShow!);
            await sleep(300);
            const btn = document.querySelector('.auto-button-dropdown-content .item-btn:first-child');
            fireEvent.click(btn!);
            expect(bol).toBe(true);
        })
    });
    it('AutoButton Bath', async () => {
        let bol = false;
        const Test = () => {
            const list: AutoButtonItemProps[] = [
                {
                    variant: 'contained',
                    startIcon: <Plus />,
                    children: '按钮名称',
                    onClick: (option: any, evt: any) => {

                    }
                },
                {
                    buttonType: 'icon',
                    variant: 'outlined',
                    children: '按钮名称',
                    disabled: true,
                    onClick: (option: any, evt: any) => {

                    }
                },
                {
                    variant: 'outlined',
                    startIcon: <Plus />,
                    children: '按钮名称',
                    onClick: (option: any, evt: any) => {

                    }
                },
                {
                    buttonType: 'split',
                    buttonText: '批量',
                    onClick: (option: any, evt: any) => {
                        bol = true;
                    },
                    options: [
                        {
                            value: "1",
                            label: "按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123",
                            type: "1"
                        },
                        {
                            value: "2",
                            label: "按钮二",
                            type: "2",
                            disabled: true,
                            disabledTooltip: {
                                title: '禁用提示'
                            }
                        },
                        {
                            value: "3",
                            label: "按钮三",
                            type: "3"
                        }
                    ]
                },
                {
                    variant: 'outlined',
                    startIcon: <Plus />,
                    children: '按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称',
                    onClick: (option: any, evt: any) => {

                    }
                }
            ];

            return (
                <AutoButton list={list} moreProps={{buttonType: 'icon'}} className={'demo'} />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-auto-button`);
        expect(dom).toBeInTheDocument();
        await act(async () => {
            const comDom = document.querySelector('.demo')
            jest.spyOn(comDom!, 'scrollWidth', 'get').mockReturnValue(200);
            jest.spyOn(comDom!, 'clientWidth', 'get').mockReturnValue(100);
            // 初始状态下，不应该显示 "more" 元素
            const moreDom = document.querySelector('.auto-button-more');
            expect(moreDom).toBeNull();
            window.dispatchEvent(new Event('resize'));
            await sleep(300);
            const moreDomShow = document.querySelector('.auto-button-more');
            expect(moreDomShow).toBeInTheDocument();
            fireEvent.mouseOver(moreDomShow!);
            await sleep(300);
            const btn = document.querySelector('.auto-button-dropdown-content .item-btn:nth-of-type(4)');
            fireEvent.click(btn!);
            expect(bol).toBe(true);
        })
    });
});
