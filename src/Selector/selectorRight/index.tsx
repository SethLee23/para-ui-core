/**
 * @author linhd
 * @date 2022/7/22 3:32 PM
 * @description 选择器右侧
 */
import React, {FunctionComponent, ReactNode} from 'react';
import BranchNode from "../branchNode";
import LeafNode from "../leafNode";
import './index.scss';

export interface SelectorRightProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;

    [name: string]: any;
}


const SelectorRight: FunctionComponent<SelectorRightProps> = (props: SelectorRightProps) => {
    const {
        className,
        style,
    } = props

    const handClass = () => {
        let str: string = 'paraui-selector-right';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div className={handClass()} style={style}>

        </div>
    )
}

export default SelectorRight;

