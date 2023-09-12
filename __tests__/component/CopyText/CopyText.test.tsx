import React from 'react';
import {fireEvent, render, screen, act} from '@testing-library/react';
import CopyText from '../../../src/CopyText';
import {$prefixCls} from '../../../src/GlobalContext/constant';
import {sleep} from "../../utils";

describe('CopyText Component', () => {
    it('CopyText input', async () => {
        let valueCom: string = '';
        const Test = () => {
            return (
                <CopyText
                    className={'copy-text-demo'}
                    label={'复制文本'}
                    type={"input"}
                    value={'46831634616454'}
                    textFieldProps={{
                        onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
                            valueCom = event.target.value;
                        }
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        await act(async () => {
            const labelDom = screen.getByText('复制文本');
            expect(!!labelDom).toBe(true);
            const dom = container.querySelector(`.${$prefixCls}-text-field`);
            expect(dom).toBeInTheDocument();
            const inputDom = document.querySelector('input')!;
            fireEvent.change(inputDom, {target: {value: '123'}});
            expect(valueCom).toBe('123');
        })
    });
    it('CopyText text', () => {
        const Test = () => {
            return (
                <CopyText
                    label={'复制文本'}
                    value={'46831634616454'}
                />
            )
        }
        const {container} = render(<Test />);
        const labelDom = screen.getByText('复制文本');
        expect(!!labelDom).toBe(true);
        const copyText = container.querySelector('.copy-text-text');
        expect(copyText).toBeInTheDocument();
    });
    it('CopyText text label', () => {
        const Test = () => {
            return (
                <CopyText
                    value={'46831634616454'}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-label`);
        expect(dom).not.toBeInTheDocument();
    });
    it('CopyText icon', async () => {
        let copyValue: boolean = false;
        const Test = () => {
            return (
                <CopyText
                    copyValue={'123'}
                    onCopy={() => {
                        copyValue = true;
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        await act(async () => {
            const dom = container.querySelector(`.${$prefixCls}-label`);
            const content = container.querySelector(`.content`);
            expect(dom).not.toBeInTheDocument();
            expect(content).not.toBeInTheDocument();
            // 创建一个模拟函数来替代 document.execCommand
            const execCommandMock = jest.fn();
            // 替换 document.execCommand 为模拟函数
            document.execCommand = execCommandMock;
            const iconDom = container.querySelector('.copy-text-icon')!;
            fireEvent.click(iconDom);
            await sleep(500);
            expect(execCommandMock).toHaveBeenCalledWith('copy');
            expect(copyValue).toBe(true);
        })
    });
});
