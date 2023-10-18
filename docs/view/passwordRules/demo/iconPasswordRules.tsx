/**
 * @author linhd
 * @date 2022/11/29 10:50 AM
 * @description 基本
 */
import React, {FunctionComponent, useState} from 'react';
import PasswordRules, {PasswordRulesConfigProps} from 'src/PasswordRules';
import TextField from 'src/TextField';
import CodeBox from '../../../components/codeBox';
import {iconPasswordRules} from '../codeString';

const IconPasswordRules: FunctionComponent = () => {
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
        <CodeBox
            code={iconPasswordRules}
            title={'图标'}
            components={{TextField,PasswordRules,useState}}
            description={
                <div>
                    <p>1. 图标</p>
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

export default IconPasswordRules;

