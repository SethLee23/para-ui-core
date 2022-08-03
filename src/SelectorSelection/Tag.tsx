/**
 * @author Hanz
 * @date 2022/8/2 5:35 PM
 * @description tag
 */
import React from 'react';
import CloseIcon from "@para-ui/icons/Close";
import {SelectedOption} from '.';

//tag props
interface TagProps {
    prefixCls: string;
    item: SelectedOption;
    onTagRemove: (item: SelectedOption, event: React.MouseEvent) => void;

    [name: string]: any;
}

//selection tag
const Tag: React.FC<TagProps> = ({prefixCls, item, onTagRemove}) => {

    return (
        <div className={`${prefixCls}-overflow-item`}>
            <span className={`${prefixCls}-item`}>
                <span className={`${prefixCls}-item-content`}>
                    {item?.label}
                </span>
                <span className={`${prefixCls}-item-remove`}
                      onClick={(e: React.MouseEvent) => onTagRemove?.(item, e)}>
                    <CloseIcon/>
                </span>
            </span>
        </div>
    );
};
export default Tag;
