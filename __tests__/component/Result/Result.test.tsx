import React from 'react';
import {act, fireEvent, render, screen} from '@testing-library/react';
import Result from '../../../src/Result';
import Button from '../../../src/Button';
import {$prefixCls} from "../../../src/GlobalContext/constant";

describe('Result Component', () => {
    it('Result success', async () => {
        const Test = () => {
            return (
                <Result
                    status="success"
                    title="标题文案"
                    subTitle="内容文案内容文案内容文案内容文案"
                    className={'demo'}
                    style={{}}
                    footer={
                        <div>
                            <Button variant="outlined" style={{marginRight: '16px'}}>次按钮</Button>
                            <Button>主按钮</Button>
                        </div>
                    }
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-result-success`);
        expect(dom).toBeInTheDocument();
    });
    it('Result error', async () => {
        const Test = () => {
            return (
                <Result
                    status="error"
                    subTitle="内容文案内容文案内容文案内容文案"
                    footer={
                        <div>
                            <Button variant="outlined" style={{marginRight: '16px'}}>次按钮</Button>
                            <Button>主按钮</Button>
                        </div>
                    }
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-result-error`);
        expect(dom).toBeInTheDocument();
        const titleDom = container.querySelector(`.${$prefixCls}-result .title`);
        expect(titleDom).toBe(null);
    });
    it('Result loading', async () => {
        const Test = () => {
            return (
                <Result
                    status="loading"
                    title="标题文案"
                    footer={
                        <div>
                            <Button variant="outlined" style={{marginRight: '16px'}}>次按钮</Button>
                            <Button>主按钮</Button>
                        </div>
                    }
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-result-loading`);
        expect(dom).toBeInTheDocument();
        const subTitleDom = container.querySelector(`.${$prefixCls}-result .sub-title`);
        expect(subTitleDom).toBe(null);
    });
    it('Result icon', async () => {
        const Test = () => {
            return (
                <Result
                    icon={
                        <div style={{width: '80%',height: '220px', backgroundColor: 'rgba(46,101,230,0.1)'}}></div>
                    }
                    title="标题文案"
                    subTitle="内容文案内容文案内容文案内容文案"
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-result`);
        expect(dom).toBeInTheDocument();
        const footer = container.querySelector(`.${$prefixCls}-result .footer`);
        expect(footer).toBe(null);
    });
});
