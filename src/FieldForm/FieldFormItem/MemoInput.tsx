/**
 * @author yaoxue
 * @date 2024/08/21
 * @description MemoInput
 */
import React, { memo } from 'react';

interface MemoInputProps {
    control: object;
    update: any;
    children: React.ReactNode;
    childProps: any[];
}

// getValueProps 可能会修改值属性名称，检查控件是否相似
function isSimilarControl(a: object, b: object) {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);

    return (
        keysA.length === keysB.length &&
        keysA.every(key => {
            const propValueA = (a as any)[key];
            const propValueB = (b as any)[key];

            return propValueA === propValueB || typeof propValueA === 'function' || typeof propValueB === 'function';
        })
    );
}

const MemoInput = ({ children }: MemoInputProps) => children as JSX.Element;

export default memo(
    MemoInput,
    (prev, next) =>
        isSimilarControl(prev.control, next.control) &&
        prev.update === next.update &&
        prev.childProps.length === next.childProps.length &&
        prev.childProps.every((value, index) => value === next.childProps[index])
);
