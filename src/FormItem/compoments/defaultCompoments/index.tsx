import React, { FC, ReactNode } from 'react';
// import * as paraUi from '@para-ui/core';

interface DefaultCompomentsProps {
    moudle: any;
    error: boolean;
    placeholder: string;
    defaultValue: any;
    disabled?: boolean;
    onChange: (e: any) => void;
    inputProps?: { [name: string]: any };
}

/**
 * @module src\FormItem\compoments\defaultCompoments\index.tsx
 * @author zhanzl
 * @date 2022/06/02
 */
const DefaultCompoments: FC<DefaultCompomentsProps> = props => {
    const { error, placeholder, defaultValue, disabled, onChange, inputProps, moudle } = props;
    const [dValue, setDvalue] = React.useState<any>(defaultValue);
    // 监听defaultValue改变
    React.useEffect(() => {
        setDvalue(defaultValue);
    }, [defaultValue]);

    return moudle({
        error: error,
        placeholder: placeholder,
        value: dValue,
        disabled: disabled,
        hideErrorDom: null,
        ...inputProps,
        onChange: (e: any) => {
            const tVal = e?.target?.value || e;
            setDvalue(tVal);
            onChange(tVal);
        }
    });
};

export default DefaultCompoments;
