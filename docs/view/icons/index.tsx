import React, {FunctionComponent, useState, useRef, useContext, useEffect} from "react";
import * as iconList from "@para-ui/icons";
import Search from 'src/Search';
import Tabs from 'src/Tabs';
import Global from '../../context/global';
import './index.scss';

//图标库
const ParaIcons: FunctionComponent = () => {
    const {Message} = useContext(Global);
    const [tab, setTab] = React.useState<number>(0);
    const [iconData, setIconData] = useState<any>(() => {
        return Object.keys(iconList).map((k: string) => {
            return {name: k, icon: (iconList as any)[k], hide: false};
        });
    });
    const inputDom = useRef<any>();
    const timerRef = useRef<any>(); //防抖timer
    const [val, setVal] = useState<string>('');

    const tabsData = [
        {
            label: '线性',
            value: 0
        },
        {
            label: '面性',
            value: 1 // 结尾F
        },
        {
            label: '特殊',
            value: 2 // 结尾S
        }
    ];

    useEffect(() => {
        searchIcon('');
    }, [])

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
        const tabCom = tabV !== undefined ? tabV : tab;
        iconData.forEach((item: any) => {
            let name = item.name?.toLowerCase();
            if (!val || val.trim() === '') {
                item.hide = false;
                // 不存在搜索
                if (tabCom === 0) {
                    item.hide = item.name.endsWith('F') || item.name.endsWith('S');
                }
                if (tabCom === 1) {
                    item.hide = !item.name.endsWith('F');
                }
                if (tabCom === 2) {
                    item.hide = !item.name.endsWith('S');
                }
            } else {
                item.hide = !name.includes(val.toLowerCase());
            }
        });
        setIconData([...iconData]);
    };

    //onchange
    const onchange = (val: string) => {
        setVal(val);
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
            timerRef.current = null;
            searchIcon(val);
        }, 300);
    };

    //点击清除
    const onClickRightIcon = () => {
        setVal('');
        searchIcon('');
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
