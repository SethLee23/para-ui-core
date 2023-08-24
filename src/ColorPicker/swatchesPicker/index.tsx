import React from 'react'
import { SwatchesPicker as RCPicker, SwatchesPickerProps } from 'react-color';
import clsx from 'clsx';
import { $prefixCls } from "../../GlobalContext/constant";

import './index.scss'

interface IProps extends SwatchesPickerProps {

}
const SwatchesPicker = (props: IProps) => {

    return (
        <div
            className={clsx(
                `${$prefixCls}-swatches-picker`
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