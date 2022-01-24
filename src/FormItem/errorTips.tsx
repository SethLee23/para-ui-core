import React, { FC } from 'react';
import AutoTips from '../AutoTips';
/**
* 报错信息组件
* @description 为了解决，在主组件设置state，导致输入框中内容刷新，且失去焦点
*/
const ErrorTips: FC<{ getSetError?: Function, errorMessage?: string }> = (props) => {
    const { getSetError, errorMessage } = props;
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
    return <AutoTips>
        {errorTips &&
            <span className="para-error-tips">
                {errorTips}
            </span>
        }
        &nbsp;
    </AutoTips>
}

export default ErrorTips;