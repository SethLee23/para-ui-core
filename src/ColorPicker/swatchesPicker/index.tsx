import React from 'react'
import { SwatchesPicker as RCPicker, SwatchesPickerProps } from 'react-color';
import clsx from 'clsx';
import { $prefixCls } from "../../GlobalContext/constant";

import './index.scss'

interface IProps extends SwatchesPickerProps {
    /** 类名 */
    className?: string

}
const SwatchesPicker = (props: IProps) => {
    const { className = '' } = props

    return (
        <div
            className={clsx(
                `${$prefixCls}-swatches-picker`,
                className
            )}
        >
            <RCPicker
                width={256}
                styles={{
                    default: {
                        body: { padding: '10px 0px 6px 10px' }
                    }
                }}
                {...props}
            />
        </div>
    )
}

export default SwatchesPicker