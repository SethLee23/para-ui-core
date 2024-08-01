/**
* @author linhd
* @date 2024/8/1 15:42
* @description 排序容器
*/
import React, { FunctionComponent } from 'react';
import './index.scss';

export interface AutoBoxProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
}

export const SortBox: FunctionComponent<AutoBoxProps> = (props: AutoBoxProps) => {
    const {
        className,
        style
    } = props;




    return (
        <div
        >

        </div>
    );
};

export default SortBox;
