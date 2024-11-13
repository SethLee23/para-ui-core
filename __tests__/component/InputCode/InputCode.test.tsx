import React, {useState} from 'react';
import {act, fireEvent, render, screen} from '@testing-library/react';
import InputCode from '../../../src/InputCode';
import {$prefixCls} from "../../../src/GlobalContext/constant";
import {sleep} from "../../utils";
import {Delay} from "@paraview/lib";

describe('InputCode Component', () => {
    it('InputCode card 6', async () => {
        let getCodeBol: boolean = false;
        let finishVal: string = '';
        let changeStr: string = '';
        const Test = () => {
            const [valueCom, setValueCom] = useState<string[]>(new Array(6).fill(''));

            const changeVal = (val: string[]) => {
                changeStr = val.join('');
                setValueCom(val);
            }

            const onFinish = (val: string) => {
                finishVal = val;
            }

            const onReset = async () => {
                getCodeBol = true;
                await Delay(300)
                return true;
            }

            return (
                <InputCode.Card
                    value={valueCom}
                    sendText={'验证码已发送至 +184****0000，'}
                    refreshCountdown={1}
                    countdown={1}
                    cardNumber={6}
                    onChange={changeVal}
                    onFinish={onFinish}
                    onReset={onReset}
                />
            );

        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-input-code`);
        expect(dom).toBeInTheDocument();
        await act(async () => {
            await sleep(1000);
            const codeBtn = container.querySelector('.reset-code');
            fireEvent.click(codeBtn!);
            expect(getCodeBol).toBe(true);
            await sleep(300);
            const codeBtn1 = container.querySelector('.reset-code');
            expect(codeBtn1).toBe(null);
            const inputDomArr = container.querySelectorAll('input')!;
            inputDomArr.forEach((inputDom, index: number) => {
                fireEvent.focus(inputDom);
                fireEvent.change(inputDom, {target: {value: index}});
            })
            expect(changeStr).toBe('012345');
            expect(finishVal).toBe('012345');
            const inputDom5 = container.querySelector('.card-input-5 input')!;
            fireEvent.focus(inputDom5);
            fireEvent.change(inputDom5, {target: {value: ''}});
            fireEvent.keyDown(inputDom5, {keyCode: 8});
            expect(changeStr).toBe('01234');
        })
    });
    it('InputCode card 4', async () => {
        let changeStr: string = '';
        const Test = () => {
            const [valueCom, setValueCom] = useState<string[]>(new Array(6).fill(''));

            const changeVal = (val: string[]) => {
                changeStr = val.join('');
                setValueCom(val);
            }

            const onFinish = (val: string) => {
                console.log(val);
            }

            const onReset = async () => {
                await Delay(300)
                return true;
            }

            return (
                <InputCode.Card
                    defaultValue={valueCom}
                    sendText={'验证码已发送至 +184****0000，'}
                    refreshCountdown={undefined}
                    cardNumber={4}
                    separator={''}
                    error={true}
                    helperText={'验证码错误'}
                    onChange={changeVal}
                    onFinish={onFinish}
                    onReset={onReset}
                    className={'demo'}
                    style={{}}
                    size={'medium'}
                    inputProps={() => ({})}
                />
            );
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-input-code-card`);
        expect(dom).toBeInTheDocument();
        const error = container.querySelector(`.${$prefixCls}-input-code-card-error`);
        expect(error).toBeInTheDocument();
        await act(async () => {
            const inputDom0 = container.querySelector('.card-input-0 input')!;
            fireEvent.change(inputDom0, {target: {value: '1'}});
            expect(changeStr).toBe('1');
        })
    });
    it('InputCode card underline', async () => {
        const Test = () => {
            const [valueCom, setValueCom] = useState<string[]>(new Array(6).fill(''));

            const changeVal = (val: string[]) => {
                console.log(val)
                setValueCom(val);
            }

            const onFinish = (val: string) => {
                console.log(val);
            }

            const onReset = async () => {
                await Delay(300)
                return true;
            }

            return (
                <InputCode.Card
                    value={valueCom}
                    sendText={'验证码已发送至 +184****0000，'}
                    refreshCountdown={1}
                    cardNumber={4}
                    separator={''}
                    type={"underline"}
                    onChange={changeVal}
                    onFinish={onFinish}
                    onReset={onReset}
                />
            );

        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-input-code`);
        expect(dom).toBeInTheDocument();
    });
    it('InputCode input btnIntegrated', async () => {
        let getCodeBol: boolean = false;
        let changeStr: string = '';
        const Test = () => {
            const [valueCom, setValueCom] = useState<string>('');

            const onGetCode = async () => {
                getCodeBol = true;
                await Delay(300)
                return true;
            }

            const onChange = (val: string) => {
                changeStr = val;
                setValueCom(val);
            }

            return (
                <InputCode.Input
                    label={'验证码'}
                    required={true}
                    placeholder={'请输入验证码'}
                    value={valueCom}
                    onGetCode={onGetCode}
                    onChange={onChange}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-input-code-input-btnIntegrated`);
        expect(dom).toBeInTheDocument();
        await act(async () => {
            const codeBtn = container.querySelector('.get-code-input')!;
            fireEvent.click(codeBtn!);
            expect(getCodeBol).toBe(true);
            await sleep(300);
            const inputDom = container.querySelector('input')!;
            fireEvent.change(inputDom, {target: {value: '123'}});
            expect(changeStr).toBe('123');
        })
    });
    it('InputCode input btnSplit', async () => {
        let getCodeBol: boolean = false;
        let changeStr: string = '';
        const Test = () => {
            const [valueCom, setValueCom] = useState<string>('');

            const onGetCode = async () => {
                getCodeBol = true;
                await Delay(300)
                return true;
            }

            const onChange = (val: string) => {
                changeStr = val;
                setValueCom(val);
            }

            return (
                <InputCode.Input
                    placeholder={'请输入验证码'}
                    defaultValue={valueCom}
                    error={true}
                    helperText={'验证码错误'}
                    type={"btnSplit"}
                    onGetCode={onGetCode}
                    onChange={onChange}
                    className={'demo'}
                    style={{}}
                    inputProps={{}}
                    size={"medium"}
                    countdown={1}
                />
            )

        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-input-code-input-btnSplit`);
        expect(dom).toBeInTheDocument();
        const error = container.querySelector(`.${$prefixCls}-input-code-input-error`);
        expect(error).toBeInTheDocument();
        await act(async () => {
            const codeBtn = container.querySelector('.get-code')!;
            fireEvent.click(codeBtn!);
            expect(getCodeBol).toBe(true);
            await sleep(3000);
            const inputDom = container.querySelector('input')!;
            fireEvent.change(inputDom, {target: {value: '123'}});
            expect(changeStr).toBe('123');
        })
    });
});
