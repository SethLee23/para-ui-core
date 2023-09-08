import React, {useState} from 'react';
import {fireEvent, render, screen, act} from '@testing-library/react';
import PasswordRules, {PasswordRulesConfigProps} from '../../../src/PasswordRules';
import {$prefixCls} from '../../../src/GlobalContext/constant';
import {sleep} from "../../utils";
import TextField from "../../../src/TextField";
import box from "../../../src/Transfer/box";

describe('PasswordRules Component', () => {
    it('PasswordRules icon', async () => {
        let flag: boolean | undefined;
        const Test = () => {
            const [value, setValue] = useState<string>();
            const arr = ['，', '；', '：', '？', '。', '￥', '%'];

            const config: PasswordRulesConfigProps = {
                title: '您的密码必须同时包含',
                type: 'icon',
                list: [
                    {
                        label: '字符总数8-12',
                        reg: /^.{8,12}$/
                    },
                    {
                        label: '大写+小写字母',
                        reg: /(?=.*[A-Z])(?=.*[a-z])/
                    },
                    {
                        label: <span className="validator-label">
                        至少一位特殊字符，如
                            {
                                arr.map((item: string, index: number) => {
                                    return <span key={index}>{item}</span>
                                })
                            }
                    </span>,
                        reg: /(?=.*?[，；：？。￥%])/
                    }
                ]
            }

            const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
                setValue(event.target.value);
            }

            return (
                <>
                    <TextField
                        style={{marginBottom: '20px'}}
                        value={value}
                        onChange={changeValue}
                    />
                    <PasswordRules
                        style={{width: '310px'}}
                        boxShadow={true}
                        config={config}
                        value={value?.trim()}
                        onCheckAll={(bol: boolean | undefined) => {
                            flag = bol;
                        }}
                    />
                </>
            )
        }
        const {container} = render(<Test />);
        const inputDom = container.querySelector('input')!;
        fireEvent.change(inputDom, {target: {value: '123111，1Aa'}});
        expect(flag).toBe(true);
        fireEvent.change(inputDom, {target: {value: '1231'}});
        expect(flag).toBe(false);
        fireEvent.change(inputDom, {target: {value: '123111，'}});
        expect(flag).toBe(undefined);
    });
    it('PasswordRules order', async () => {
        let flag: boolean | undefined;
        const Test = () => {
            const [value, setValue] = useState<string>();
            const arr = ['，', '；', '：', '？', '。', '￥', '%'];

            const config: PasswordRulesConfigProps = {
                title: '您的密码必须同时包含',
                type: 'order',
                list: [
                    {
                        label: '字符总数8-12',
                        reg: /^.{8,12}$/
                    },
                    {
                        label: '大写+小写字母',
                        reg: /(?=.*[A-Z])(?=.*[a-z])/
                    },
                    {
                        label: <span className="validator-label">
                        至少一位特殊字符，如
                            {
                                arr.map((item: string, index: number) => {
                                    return <span key={index}>{item}</span>
                                })
                            }
                    </span>,
                        reg: /(?=.*?[，；：？。￥%])/
                    }
                ]
            }

            const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
                setValue(event.target.value);
            }

            return (
                <>
                    <TextField
                        style={{marginBottom: '20px'}}
                        value={value}
                        onChange={changeValue}
                    />
                    <PasswordRules
                        style={{width: '310px'}}
                        boxShadow={true}
                        config={config}
                        value={value?.trim()}
                        onCheckAll={(bol: boolean | undefined) => {
                            flag = bol;
                        }}
                    />
                </>
            )
        }
        const {container} = render(<Test />);
        const inputDom = container.querySelector('input')!;
        fireEvent.change(inputDom, {target: {value: '123111，1Aa'}});
        expect(flag).toBe(true);
        fireEvent.change(inputDom, {target: {value: '1231'}});
        expect(flag).toBe(false);
        fireEvent.change(inputDom, {target: {value: '123111，'}});
        expect(flag).toBe(undefined);
    });
    it('PasswordRules all', async () => {
        let flag: boolean | undefined;
        const Test = () => {
            const [value, setValue] = useState<string>();
            const arr = ['，', '；', '：', '？', '。', '￥', '%'];
            const arr1 = ['！', '&', '（', '）', '*', '+', '-', '@'];

            const config: PasswordRulesConfigProps[] = [
                {
                    title: '您的密码必须同时包含',
                    type: 'icon',
                    list: [
                        {
                            label: '字符总数8-12',
                            reg: /^.{8,12}$/
                        },
                        {
                            label: '大写+小写字母',
                            reg: /(?=.*[A-Z])(?=.*[a-z])/
                        },
                        {
                            label: <span className="validator-label">
                        至少一位特殊字符，如
                                {
                                    arr.map((item: string, index: number) => {
                                        return <span key={index}>{item}</span>
                                    })
                                }
                    </span>,
                            reg: /(?=.*?[，；：？。￥%])/
                        }
                    ]
                },
                {
                    title: '密码不允许包含：',
                    type: 'order',
                    list: [
                        {
                            label: '不允许包含用户名sysadmin',
                            validator: () => {
                                if (value && value.indexOf('sysadmin') !== -1) return false;
                                return true;
                            }
                        },
                        {
                            label: '不能包含弱密码',
                            validator: () => {
                                return true;
                            }
                        },
                        {
                            label: <span className="validator-label">
                        不允许使用特殊符号，如
                                {
                                    arr1.map((item: string, index: number) => {
                                        return <span key={index}>{item}</span>
                                    })
                                }
                    </span>,
                            validator: () => {
                                if (value === '') return true;
                                let bol = false;
                                for (let i = 0, l = arr1.length; i < l; i++) {
                                    const item = arr1[i];
                                    const pos = value && value.indexOf(item);
                                    if (pos !== -1) {
                                        bol = true;
                                    }
                                }
                                if (!bol) return true;
                                return (
                                    <span className="validator-label">
                                不允许使用特殊符号，如
                                        {
                                            arr1.map((item: string, index: number) => {
                                                const pos = value && value.indexOf(item);
                                                return <span
                                                    key={index}
                                                    className={pos !== -1 ? 'error-tips' : 'success-tips'}>{item}</span>
                                            })
                                        }
                            </span>
                                );
                            }
                        }
                    ]
                }
            ]

            const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
                setValue(event.target.value);
            }

            return (
                <>
                    <TextField
                        style={{marginBottom: '20px'}}
                        value={value}
                        onChange={changeValue}
                    />
                    <PasswordRules
                        style={{width: '310px'}}
                        boxShadow={true}
                        config={config}
                        value={value?.trim()}
                        onCheckAll={(bol: boolean | undefined) => {
                            flag = bol;
                        }}
                    />
                </>
            )
        }
        const {container} = render(<Test />);
        const inputDom = container.querySelector('input')!;
        fireEvent.change(inputDom, {target: {value: '123111，1Aa'}});
        expect(flag).toBe(true);
        fireEvent.change(inputDom, {target: {value: '1231'}});
        expect(flag).toBe(undefined);
    });
});
