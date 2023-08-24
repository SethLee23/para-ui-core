import React, { Component, useEffect, useState } from 'react'
import { ChromePicker as RCPicker, ChromePickerProps } from 'react-color';
import clsx from 'clsx';
import { $prefixCls } from "../../GlobalContext/constant";

import './index.scss'

interface IProps extends ChromePickerProps {

}
const ChromePicker = (props: IProps) => {

    return (
        <div
            className={clsx(
                `${$prefixCls}-chrome-picker`
            )}
        >
            <RCPicker
                styles={{
                    default: {
                        picker: { padding: '10px', boxShadow: '0px 2px 8px 0px #eaecf1' },
                        body: {padding: '5px 0 0 0 '}
                    }
                }}
                {...props}
            />
        </div>
    )
}

export default ChromePicker