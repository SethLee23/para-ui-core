/**
 * @author linhd
 * @date 2021/11/26 11:07
 * @description 头部导航
 */
import React, {FunctionComponent, useState, useContext} from 'react';
import PageHeader from '@para-ui/core/PageHeader';
import ParaBreadcrumbs from "@para-ui/core/Breadcrumbs";
import LanguageChinese from "@para-ui/icons/Chinese";
import LanguageEnglish from "@para-ui/icons/English";
import Global from "../../../context/global";
import './index.scss';

interface Props {

}

const Header: FunctionComponent<Props> = (props: Props) => {
    const [userSelect, setUserSelect] = useState<string>('');
    const {
        locale,
        setLocale
    } = useContext(Global);


    /**
     * 切换语言
     * @param val 语音值
     */
    const onClickLang = (val: string) => {
        setLocale(val);
    }

    /**
     * 点击面包屑
     */
    const clickBreadcrumbs = () => {

    }

    return (
        <div className="para-header">
            <PageHeader
                leftRender={
                    <ParaBreadcrumbs
                        list={[]}
                        separator=">"
                        onClickItem={clickBreadcrumbs} />
                }
                footerProps={
                    {
                        languageProps: {
                            selectLang: locale,
                            language: [
                                {
                                    label: '中文',
                                    icon: <LanguageChinese />,
                                    value: 'zh'
                                },
                                {
                                    label: '英文',
                                    icon: <LanguageEnglish />,
                                    value: 'en'
                                }
                            ],
                            onClick: onClickLang
                        }
                    }
                }
            />
        </div>
    )
}

export default Header;
