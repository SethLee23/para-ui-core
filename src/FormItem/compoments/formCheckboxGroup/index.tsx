import React, { FC } from 'react';
import ParaCheckboxGroup, { CheckboxGroupProps } from '../../../CheckboxGroup';

export interface FormCheckboxGroupProps extends CheckboxGroupProps {
    defaultValue?: any[];
    change?: (value: any) => any;
}

const FormCheckboxGroup: FC<FormCheckboxGroupProps> = props => {
    const { defaultValue, change } = props;
    /**
     * 选中的值
     */
    const [selectValue, setSelectValue] = React.useState<any[]>(defaultValue || []);
    /**
     * 选中值改变
     */
    const changeValue = (value: any) => {
        setSelectValue(value);
        change && change(value);
    };
    return (
        <ParaCheckboxGroup
            value={selectValue}
            onChange={changeValue}
            hideErrorDom={null}
            {...props}
        />
    );
};

export default FormCheckboxGroup;
