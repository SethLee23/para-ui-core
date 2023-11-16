import React, {FunctionComponent} from "react";
import Global from "../../../context/global";
import ParaMenu from "src/Menu";
import Tag from "src/Tag";
import TextField from "src/TextField";
import Logo from '../../../assets/P.svg';
import Version from "../../version";

import "./index.scss";

interface Props {

}

// 默认跳转地址
const defaultUrl: string = '/home';

const Menu: FunctionComponent<Props> = (props: Props) => {
    const {menu, router, setRouter} = React.useContext(Global);
    // 菜单渲染数据
    const [menuList, setMenuList] = React.useState<any[]>([]);
    // 菜单是否展开
    const [expansion, setExpansion] = React.useState<boolean>(true);
    const [searchValue, setSearchValue] = React.useState<string>('');

    React.useEffect(() => {
        const menuListFilter = menu.filter((item: any) => item.type !== 'redirect');
        let menuList = JSON.parse(JSON.stringify(menuListFilter));
        let arr = [];
        if (searchValue) {
            for (let i = 0, l = menuList.length; i < l; i++) {
                const item = menuList[i];
                const labelBol: boolean = (item.label.toUpperCase()).indexOf(searchValue.toUpperCase()) !== -1;
                /*let pathBol: boolean = false;
                const path = item.path;
                if (path) {
                    const pathArr = path.split('/');
                    const name = pathArr[pathArr.length - 1].toLowerCase();
                    pathBol = name.indexOf(searchValue.toLowerCase()) !== -1;
                }*/
                if (item.newCom) {
                    item.label = (
                        <div style={{display: 'flex', alignItems: 'center'}}>
                            <span style={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap'
                            }}>{item.label}</span>
                            <Tag color={"green"}
                                style={{
                                    marginLeft: '8px',
                                    backgroundColor: 'rgb(96 196 19)',
                                    color: 'white',
                                    margin: '0 0 0 8px'
                                }}
                                size="small">New</Tag>
                        </div>
                    )
                }
                if (item.type !== 'level' && labelBol) {
                    arr.push(item)
                }
            }
        } else {
            arr = formatMapToTree(menuList)
        }
        setMenuList(arr);
    }, [menu, searchValue]);

    /**
     * 处理路由,自动监听地址栏变化,设置选中菜单的值
     */
    React.useEffect(() => {
        if (router === '/') setRouter(defaultUrl);
        window.location.hash = router === '/' ? defaultUrl : router;
        window.onhashchange = function () {
            if (('#' + router) === window.location.hash) return;
            if (router === '/') setRouter(defaultUrl);
            const routerHand: string = window.location.hash.split('#')[1];
            setRouter(routerHand);
        }
    }, [router, setRouter]);

    // 路由跳转
    const clickMenu = (item: any) => {
        setRouter(item.path);
    }

    // 展开折叠
    const clickExpansion = (bol: boolean) => {
        setExpansion(bol);
    }

    //版本
    const version = () => {
        return (
            <>
                <span style={{verticalAlign: 'middle', marginRight: '15px'}}>{window.ParaWeb.version}</span>
                <Version />
            </>
        );
    }

    // 改变输入框
    const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(event.target.value);
    }

    return (
        <div className={expansion ? 'para-menu para-menu-expansion' : 'para-menu'}>
            <ParaMenu
                logoProps={{
                    render: <>
                        <div className="logo-render">
                            <img src={Logo} alt="P" />
                            <span>ParaUI Docs</span>
                        </div>
                        <div className="search-menu-box">
                            <TextField hideErrorDom={true} placeholder={'搜索菜单'} value={searchValue}
                                onChange={changeValue} className="search-menu-text-field" />
                        </div>
                    </>
                }}
                menuListProps={{
                    list: menuList
                }}
                footerExpansionProps={{version: version()}}
                expansion={expansion}
                onClickExpansion={clickExpansion}
                selectMenu={router}
                onClickMenu={clickMenu}
            />
        </div>
    );
};

export default Menu;

const formatMapToTree = (data: any) => {
    data = JSON.parse(JSON.stringify(data))
    let nMap: any = {}; // 新的循环关系mapping
    let nMapList: any = []; // data处理好之后的数组
    // 第一次循环得到当前的parent关系，为下一次循环建立依据
    for (let i = 0; i < data.length; i++) {
        let pathList = data[i].path.split("/");
        pathList.shift();
        if (data[i].newCom) {
            data[i].label = (
                <div style={{display: 'flex', alignItems: 'center'}}>
                    <span style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                    }}>{data[i].label}</span>
                    <Tag color={"green"} style={{
                        marginLeft: '8px',
                        backgroundColor: 'rgb(96 196 19)',
                        color: 'white',
                        margin: '0 0 0 8px'
                    }}
                        size="small">New</Tag>
                </div>
            )
        }
        if (pathList.length === 1) { // 父级根
            if (pathList[0] === "") pathList[0] = "/"; // 空字符设置成root路径
            data[i]["parent"] = null;
            nMap[data[i].path] = data[i];
        } else {
            pathList.pop(); // 弹出最后一个
            data[i]["parent"] = "/" + pathList.join("/");
            nMap[data[i].path] = data[i];
        }
    }
    // 循环这个对象，因为对象引用关系，所以嵌套层级在这里处理
    for (let nMapKey in nMap) {
        if (nMap.hasOwnProperty(nMapKey) && nMap[nMapKey].parent && nMap[nMap[nMapKey].parent]) { // 父级存在 object
            if (nMap[nMap[nMapKey].parent]["children"] && nMap[nMap[nMapKey].parent]["children"].length) {
                nMap[nMap[nMapKey].parent]["children"].push(nMap[nMapKey]);
            } else {
                nMap[nMap[nMapKey].parent]["children"] = [nMap[nMapKey]];
            }
        } else {
            nMapList.push(nMap[nMapKey]);
        }
    }
    return nMapList;
};
