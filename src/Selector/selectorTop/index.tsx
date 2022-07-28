/**
 * @author linhd
 * @date 2022/7/22 3:32 PM
 * @description 选择器上方
 */
import React, {FunctionComponent, ReactNode} from 'react';
import BranchNode from "../branchNode";
import LeafNode from "../leafNode";
import './index.scss';

export interface SelectorTopProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;

    [name: string]: any;
}


const SelectorTop: FunctionComponent<SelectorTopProps> = (props: SelectorTopProps) => {
    const {
        className,
        style,
    } = props

    const handClass = () => {
        let str: string = 'paraui-selector-top';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div className={handClass()} style={style}>

        </div>
    )
}

export default SelectorTop;

