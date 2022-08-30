/**
 * @author linhd
 * @date 2022/3/15 4:03 PM
 * @description 国际化钩子
 */
import React from 'react';
import GlobalContext from '@para-ui/core/GlobalContext';
import {I18nData} from "./intl";

const useFormatMessage = (comName: string, defI18nData: I18nData) => {
    const {
        intlFormat
    } = React.useContext(GlobalContext);

    defI18nData.zh_CN = defI18nData.zh;
    defI18nData['zh-CN'] = defI18nData.zh;
    defI18nData.en_US = defI18nData.en;
    defI18nData['en-US'] = defI18nData.en;

    const intl = intlFormat && intlFormat(comName, defI18nData)

    return intl;
}

export default useFormatMessage;
