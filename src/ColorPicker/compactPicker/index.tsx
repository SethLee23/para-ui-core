import React, { Component, useEffect, useState } from 'react'
import { CompactPicker as RCPicker, CompactPickerProps } from 'react-color';
import clsx from 'clsx';
import { $prefixCls } from "../../GlobalContext/constant";
import { colorCardList } from '../config';

import './index.scss'

interface IProps extends CompactPickerProps {

}
const CompactPicker = (props: IProps) => {

    return (
        <div
            className={clsx(
                `${$prefixCls}-compact-picker`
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