/**
 * @author Hanz
 * @date 2021/11/15 下午7:07
 * @description
 */
import React, {FunctionComponent} from "react";
import Forbid from "@para-ui/icons/Forbid";
import clsx from "clsx";
import './index.scss';

interface ErrorTipProps {
    message: string;
    className?: string;
}

//error tip
const ErrorTip: FunctionComponent<ErrorTipProps> = (props) => {
    return (
        <div className={clsx('paraui-upload-error', props.className)}>
            <Forbid/>
            {props.message}
        </div>
    );
};
export default ErrorTip;
