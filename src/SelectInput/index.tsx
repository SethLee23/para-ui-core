/**
 * @author linhd
 * @date 2022/3/10 4:40 PM
 * @description 选择输入
 */
import React, {FunctionComponent} from 'react';
import Select, {SelectProps} from '../Select'

export interface SelectInputProps extends SelectProps {

}

export const SelectInput: FunctionComponent<SelectInputProps> = (props: SelectInputProps) => {

    const handClass = () => {
        let str = 'paraui-select-input';
        if (props.className) str += ' ' + props.className;
        return str;
    }

    return (
        <Select
            {...props}
            className={handClass()}
            showSelect={props.showSelect}
            searchModel={props.showSelect === false ? 'outside' : props.searchModel}
            search={true}
            input={true}
        />
    )
}

export default SelectInput;
