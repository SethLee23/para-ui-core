/**
 * @author linhd
 * @date 2022/11/29 10:50 AM
 * @description 基本
 */
import React, {FunctionComponent, useState} from 'react';
import PasswordRules, {PasswordRulesConfigProps} from 'src/PasswordRules';
import TextField from 'src/TextField';
import CodeBox from '../../../components/codeBox';
import {orderPasswordRules} from '../codeString';

const OrderPasswordRules: FunctionComponent = () => {
    const [value, setValue] = useState<string>();
    const arr1 = ['！', '&', '（', '）', '*', '+', '-', '@'];

    const config: PasswordRulesConfigProps = {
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

    const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value);
    }

    return (
        <CodeBox
            code={orderPasswordRules}
            components={{TextField,PasswordRules,useState}}
            title={'序号'}
            description={
                <div>
                    <p>1. 序号</p>
                </div>
            }
        >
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
            />
        </CodeBox>
    )
}

export default OrderPasswordRules;

