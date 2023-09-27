import React, {FunctionComponent, useState, useRef, useContext, useEffect} from "react";
import * as iconList from "@para-ui/icons";
import Search from 'src/Search';
import Tabs from 'src/Tabs';
import Global from '../../context/global';
import {getType} from "../../services/api";
import searchNameMapping from "./searchNameMapping";
import './index.scss';

interface TabsDataProps {
    label?: string;
    value?: number;
    rule?: string;
}

interface ConstDataProps {
    timerRef?: NodeJS.Timeout; //防抖timer
    tabsDataMap?: {
        [name: number]: TabsDataProps;
    },
    tab?: number
}

//图标库
const ParaIcons: FunctionComponent = () => {
    const {Message} = useContext(Global);
    const [tabsData, setTabsData] = useState<TabsDataProps[]>([]);
    const [tab, setTab] = React.useState<number>();
    const [val, setVal] = useState<string>('');
    const [iconData, setIconData] = useState<any>(() => {
        return Object.keys(iconList).map((k: string) => {
            return {name: k, icon: (iconList as any)[k], hide: false};
        });
    });
    const inputDom = useRef<HTMLInputElement>(null);
    const constData = useRef<ConstDataProps>({})
    constData.current.tab = tab;

    useEffect(() => {
        getIconTypeCom();
        return () => {
            clearTimeout(constData.current.timerRef);
        }
    }, [])

    // 获取iconType
    const getIconTypeCom = async () => {
        const {err, data} = await getType();
        if (err) return;
        const arr = data.data || [];
        setTabsData(arr);
        let obj: {
            [name: number]: TabsDataProps;
        } = {}
        arr.forEach((item: TabsDataProps) => {
            obj[item.value!] = item;
        })
        constData.current.tabsDataMap = obj;
        setTab(arr[0]?.value);
        searchIcon('');
    }

    //copy
    const copyToClip = (content: string) => {
        let aux: any = inputDom && inputDom.current;
        aux.setAttribute("value", content);
        aux.select();
        document.execCommand("copy");
    };

    //点击复制图标
    const clickIcon = (key: string) => () => {
        copyToClip(`import ${key} from "@para-ui/icons/${key}";`);
        Message.success({text: '复制成功'});
    };

    //搜索图标
    const searchIcon = (val: string, tabV?: number) => {
        const tabCom = tabV !== undefined ? tabV : constData.current.tab;
        iconData.forEach((item: any) => {
            if (!val || val.trim() === '') {
                item.hide = false;
                // 不存在搜索
                const tabsItem: TabsDataProps = constData.current.tabsDataMap?.[tabCom!] || {};
                const hideFunc = new Function('name', tabsItem.rule || '');
                item.hide = hideFunc(item.name);
            } else {
                const name = item.name;
                const handVal = val.toLowerCase();
                const searchNameArr: string[] = searchNameMapping[name] || [];
                searchNameArr.push(name);
                let bol = true;
                for (let i = 0, l = searchNameArr.length; i < l; i++) {
                    const searchName = searchNameArr[i] && searchNameArr[i].toLowerCase();
                    if ((searchName.toLowerCase()).indexOf(handVal) !== -1) { // 存在不隐藏
                        bol = false;
                        continue;
                    }
                }
                item.hide = !name.includes(val.toLowerCase());
                item.hide = bol;
            }
        });
        setIconData([...iconData]);
    };

    //点击清除
    const onClickRightIcon = () => {
        setVal('');
        searchIcon('');
    };

    //onchange
    const onchange = (val: string) => {
        setVal(val);
        clearTimeout(constData.current.timerRef);
        constData.current.timerRef = setTimeout(() => {
            searchIcon(val);
        }, 300);
    };

    const handleChange = (value: number): void => {
        setTab(value);
        searchIcon(val, value);
    };

    return (
        <div className={"paraui-icon-list"}>
            <div className={'paraui-icon-list-search'}>
                <Tabs style={{opacity: val.trim() !== '' ? 0 : 1}} mode={'track'} data={tabsData} value={tab}
                    onChange={handleChange} />
                <Search
                    style={{width: '400px'}}
                    placeholder="在此搜索图标，点击图标可复制代码"
                    btnText="搜索"
                    showBtn={false}
                    value={val}
                    onChange={onchange}
                    onClickRightIcon={onClickRightIcon}
                />
            </div>
            {
                iconData.map((item: any, index: number) => {
                    let {name, icon: Icon, hide} = item;
                    if (hide || name === 'SvgIcon') return null;
                    return (
                        <div onClick={clickIcon(name)} key={index} className={'paraui-icon-list-item'}>
                            <Icon />
                            <div>{name}</div>
                        </div>
                    );
                })
            }
            <input type="text" className="paraui-icon-list-hide-input" ref={inputDom} />
        </div>
    );
};

export default ParaIcons;
