/**
 * @author yaoxue
 * @date 2024/08/20
 * @description 表单项容器
 */
import React from 'react';
import classNames from 'classnames';
import type { FormItemProps } from './index';
import Label from '../../Label';

export interface ItemHolderProps extends FormItemProps {
    className?: string;
    children?: React.ReactNode;
    fieldId?: string;
    isRequired?: boolean;
}

function ItemHolder(props: ItemHolderProps) {
    const { children, layout = 'vertical', className } = props;

    return <div className={classNames(className, `is-${layout}`)}>{children}</div>;
}

export default ItemHolder;
