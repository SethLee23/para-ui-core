import React, { Component, useEffect, useState } from 'react'
import { CompactPicker as RCPicker, CompactPickerProps } from 'react-color';
import clsx from 'clsx';
import { $prefixCls } from "../../GlobalContext/constant";
import { colorCardList } from '../config';

import './index.scss'

interface IProps extends CompactPickerProps {
    /** 类名 */
    className?: string

}
const CompactPicker = (props: IProps) => {
    const { className = '' } = props

    return (
        <div
            className={clsx(
                `${$prefixCls}-compact-picker`,
                className
            )}
        >
            <RCPicker
                styles={{
                    default: {
                        compact: { paddingLeft: '4px', paddingTop: '4px' },
                    }
                }}
                colors={colorCardList}
                {...props}
            />
        </div>
    )
}

export default CompactPicker