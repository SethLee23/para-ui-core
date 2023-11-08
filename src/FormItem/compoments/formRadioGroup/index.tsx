import React, { FC } from 'react';
import ParaRadioGroup, { RadioGroupProps } from '../../../RadioGroup';

export interface FormRadioGroupProps extends RadioGroupProps {
    defaultValue?: string;
    change?: (value: any) => any;
}

const FormRadioGroup: FC<FormRadioGroupProps> = props => {
    const { defaultValue, change } = props;
    /**
     * 选中的值
     */
    const [selectValue, setSelectValue] = React.useState<string>(defaultValue === undefined ? "" : defaultValue);
    /**
     * 选中值改变
     */
    const changeValue = (value: any) => {
        setSelectValue(value);
        change && change(value);
    };
    return (
        <ParaRadioGroup
            value={selectValue}
            onChange={changeValue}
            hideErrorDom={null}
            {...props}
        />
    );
};

export default FormRadioGroup;
