import React, { FC } from 'react';
import * as paraUi from '@para-ui/core';

interface DefaultCompomentsProps {
    type: string;
    error: boolean,
    placeholder: string,
    defaultValue: any,
    disabled?: boolean,
    onChange: (e: any) => void,
    inputProps?: { [name: string]: any },
}

/**
* @module src\FormItem\compoments\defaultCompoments\index.tsx
* @author zhanzl
* @date 2022/06/02
*/
const DefaultCompoments: FC<DefaultCompomentsProps> = (props) => {
    const { type, error, placeholder, defaultValue, disabled, onChange, inputProps } = props;
    const [dValue, setDvalue] = React.useState<any>(defaultValue);
    const moudle = React.useMemo(() => {
        const moduleName = type[0].toUpperCase() + type.substring(1);
        return (paraUi as any)[moduleName] || (paraUi as any)[type]
    }, [type])
    // 监听defaultValue改变
    React.useEffect(() => {
        setDvalue(defaultValue);
    }, [defaultValue]);

    return moudle({
        error: error,
        placeholder: placeholder,
        value: dValue,
        disabled: disabled,
        ...inputProps,
        onChange: (e: any) => {
            const tVal = e?.target?.value || e;
            setDvalue(tVal);
            onChange(tVal)
        },
    });
}

export default DefaultCompoments;