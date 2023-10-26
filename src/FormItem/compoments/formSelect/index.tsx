import React, { FC } from 'react';
import ParaSelect, { SelectProps } from '../../../Select';

export interface FormSelectProps extends SelectProps {
    /**
     * 默认值
     */
    defaultValue?: string;
    /**
     * 改变方法
     */
    change?: (value: any) => any;
    /**
     * 绑定值
     */
    value?: string;
}

const FormSelect: FC<FormSelectProps> = props => {
    const { defaultValue = '', change, value } = props;
    /**
     * 选中的值
     */
    const [selectValue, setSelectValue] = React.useState<any>(value !== undefined ? value : defaultValue);
    /**
     * 选中值改变
     */
    const changeValue = (value: any) => {
        setSelectValue(value);
        change && change(value);
    };
    React.useEffect(() => {
        setSelectValue(value);
    }, [value]);
    return (
        <ParaSelect
            labelMode="inside"
            onChange={changeValue}
            hideErrorDom={null}
            {...props}
            value={selectValue}
        />
    );
};

export default FormSelect;
