import HelperText, { HelperTextProps } from '@para-ui/core/HelperText';
import React, { FC } from 'react';
/**
* 报错信息组件
* @description 为了解决，在主组件设置state，导致输入框中内容刷新，且失去焦点
*/
const ErrorTips: FC<{ getSetError?: Function, errorMessage?: string, helperTextProps?: HelperTextProps }> = (props) => {
    const { getSetError, errorMessage, helperTextProps } = props;
    /**
   * 报错信息
   * @type {string}
   */
    const [errorTips, setErrorTips] = React.useState<string>(errorMessage || '');
    /**
    * 初始化传出， 设置错误信息方法
    */
    React.useEffect(() => {
        setErrorTips(errorMessage || '');
    }, [errorMessage])
    React.useEffect(() => {
        getSetError && getSetError(setErrorTips);
    }, [getSetError])
    return (
        <HelperText
            className="para-error-tips"
            error={true}
            helperText={errorTips}
            {...helperTextProps}
        />
    )
}

export default ErrorTips;