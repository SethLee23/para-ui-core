import React, {FunctionComponent, useState, useRef, useContext} from "react";
import * as iconList from "@para-ui/icons";
import Search from 'src/Search';
import Global from '../../context/global';
import './index.scss';

//图标库
const ParaIcons: FunctionComponent = () => {
    const {Message} = useContext(Global);
    const [iconData, setIconData] = useState<any>(() => {
        return Object.keys(iconList).map((k: string) => {
            return {name: k, icon: (iconList as any)[k], hide: false};
        });
    });
    const inputDom = useRef<any>();
    const timerRef = useRef<any>(); //防抖timer
    const [val, setVal] = useState<string>('');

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
    const searchIcon = (val: string) => {
        iconData.forEach((item: any) => {
            let name = item.name?.toLowerCase();
            item.hide = !name.includes(val.toLowerCase());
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

    return (
        <div className={"paraui-icon-list"}>
            <div className={'paraui-icon-list-search'}>
                <Search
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
                    if (hide) return null;
                    return (
                        <div onClick={clickIcon(name)} key={index} className={'paraui-icon-list-item'}>
                            <Icon/>
                            <div>{name}</div>
                        </div>
                    );
                })
            }
            <input type="text" className="paraui-icon-list-hide-input" ref={inputDom}/>
        </div>
    );
};

export default ParaIcons;
