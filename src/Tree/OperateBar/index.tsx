import React, { FunctionComponent, useEffect, useImperativeHandle, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import EditOutlinedIcon from '@para-ui/icons/EditFile';
import AddOutlinedIcon from '@para-ui/icons/PlusCircle';
import DeleteIcon from '@para-ui/icons/Delete';
import DisabledIcon from '@para-ui/icons/Forbid';
import { DataNode } from 'rc-tree/lib/interface';
import Tooltip from '../../Tooltip';
import { UUID } from '@paraview/lib';
import { IActions, CustomActionItem, ActionType } from '../interface';
import clsx from 'clsx';
import useFormatMessage from '../../GlobalContext/useFormatMessage';
import localeJson from '../lang';
import './index.scss';

//默认扇形按钮图标
const getIconMap = (intl: Function) => ({
    add: {
        icon: <AddOutlinedIcon />,
        text: intl({ id: 'add' })
    },
    edit: {
        icon: <EditOutlinedIcon />,
        text: intl({ id: 'edit' })
    },
    enable: {
        icon: <DisabledIcon />,
        text: intl({ id: 'disabled' })
    },
    del: {
        icon: <DeleteIcon />,
        text: intl({ id: 'delete' })
    }
});
//图标类型
type IconType = { [key: string]: { icon: React.ReactNode; text: string } };

//action array
const toActionArr = (actions: IActions | undefined, nodeData: DataNode, IconMap: IconType) => {
    if (actions === undefined || actions === false) return [];
    if (actions === true) {
        return Object.keys(IconMap).map((k: string) => ({
            ...IconMap[k],
            action: k
        }));
    }
    const arr: any = [];
    Object.keys(actions).forEach((k: string) => {
        const aItem = (actions as any)[k];
        if (k !== 'customizeActions') {
            //非自定义
            if (typeof aItem === 'object') {
                if (typeof aItem.show === 'function') {
                    if (aItem.show(nodeData)) arr.push({ ...IconMap[k], ...aItem, action: k });
                } else {
                    arr.push({ ...IconMap[k], ...aItem, action: k });
                }
            } else if (typeof aItem === 'function') {
                if (aItem(nodeData)) {
                    arr.push({ ...IconMap[k], action: k });
                }
            } else if (aItem) {
                arr.push({ ...IconMap[k], action: k });
            }
        } else if (Array.isArray(aItem) && aItem.length) {
            //自定义按钮
            aItem.forEach((_: CustomActionItem) => {
                if (typeof _.show === 'function') {
                    if (_.show(nodeData)) {
                        arr.push(_);
                    }
                } else arr.push(_);
            });
        }
    });
    return arr;
};

//接口
interface OperateBarProps {
    opRef: any;
    mouseInRef: any;
    actionsCallback?: (nodeData: DataNode, type: ActionType, evt?: React.MouseEvent) => void; //操作回调
    showActions?: IActions;
    onRemove?: (anchorEl: HTMLElement) => void; //remove sector
}

//tree node 操作栏
const OperateBar: FunctionComponent<OperateBarProps> = (props: OperateBarProps) => {
    const { actionsCallback, opRef, mouseInRef, showActions, onRemove } = props;
    const portalRef = useRef<any>(null); //portal
    const uidRef = useRef<string>(UUID().replace(/-/g, '')); //portal uid
    const [nodeData, setNodeData] = useState<DataNode | {}>({}); //节点数据
    const [isRender, setIsRender] = useState<boolean>(false); //重新渲染
    const [hasPortal, setHasPortal] = useState<boolean>(false); //创建插槽portal
    const opRefCurrent = opRef.current;
    const intl = useFormatMessage('Tree', localeJson);

    //扇形位置
    const getPosition = (length: number, deg: number) => {
        const left = `${Math.round(Math.sin((Math.PI / 180) * deg) * length)}px`;
        const top = `${-Math.round(Math.cos((Math.PI / 180) * deg) * length + 12)}px`;
        return { left: left, top: top };
    };

    //计算扇形半径
    const calcRadius = (num: number) => {
        if (num <= 4) return 40;
        else if (num === 5) return 60;
        else if (num > 5 && num < 7) return 80;
        else return 100;
    };

    //更新外层容器样式
    const updateContainerStyles = (C: any, r: number) => {
        let { top, left, height } = opRef.current?.anchorEl?.getBoundingClientRect() || {};
        const w: number = r + 24 + 12;
        const h: number = r * 2 + 24 + 12;
        top = top - h / 2 + height / 2;
        C.style.cssText = `
                            position: fixed;
                            width:${w}px;
                            height: ${h}px;
                            top: ${top}px;
                            left: ${left}px;
                             `;
    };

    //计算角度
    const getActionsAngle = (num: number, i: number) => {
        let interval: number = 0;
        let deg: number = 0;
        if (num === 4) {
            interval = 60;
            deg = i * interval;
        } else if (num === 3) {
            interval = 30;
            deg = (2 * i + 1) * interval;
        } else if (num === 2) {
            interval = 60;
            deg = (i + 1) * interval;
        } else if (num === 1) {
            deg = 90;
        } else if (num === 5) {
            interval = 45;
            deg = i * interval;
        } else if (num > 5 && num <= 7) {
            interval = 30;
            deg = i * interval;
        } else if (num > 7) {
            interval = 20;
            deg = i * interval;
        }
        return deg;
    };

    //扇形展开
    const sectorAndRotate = () => {
        const portal: any = document.getElementById(uidRef.current);
        const container = portal?.getElementsByClassName('sector-item-container')?.[0];
        const items = container?.childNodes || [];
        const parentContainer = container?.parentNode;
        const r = calcRadius(items.length);
        if (parentContainer) {
            updateContainerStyles(parentContainer, r);
        }
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            item.style.transition = `.3s`;
            item.style.opacity = 1;
            //计算角度
            const deg: number = getActionsAngle(items.length, i);
            const { left, top } = getPosition(r, deg);
            item.style.transform = `translate(${left},${top})`;
        }
    };

    //扇形收缩
    const sectorAndRotateReverse = () => {
        const portal: any = document.getElementById(uidRef.current);
        const container = portal?.getElementsByClassName('sector-item-container')?.[0];
        const items = container?.childNodes || [];
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            item.style.transition = `.3s`;
            item.style.transform = `translate(0,0)`;
            item.style.opacity = 0;
        }
        portal?.parentNode?.removeChild(portal);
        setHasPortal(false);
    };

    //显示扇形
    const onShowSector = (nodeData: DataNode | {}, isShow: boolean) => {
        if (isShow) {
            setNodeData(nodeData);
            sectorAndRotate();
        } else {
            sectorAndRotateReverse();
        }
    };

    //鼠标进入扇形
    const onMouseInSector = () => {
        mouseInRef.current = true;
    };

    //鼠标离开扇形
    const onMouseLeaveSector = () => {
        onRemove?.(opRefCurrent.anchorEl);
    };

    //操作按钮点击回调
    const handleNodeActions = (nodeData: DataNode | {}, type: ActionType, evt: React.MouseEvent) => {
        evt.stopPropagation();
        actionsCallback?.(nodeData as DataNode, type, evt);
    };

    //渲染操作栏
    const renderOperateBar = () => {
        const actionArr = toActionArr(showActions, nodeData as DataNode, getIconMap(intl));
        if (actionArr.length > 1) {
            const temp = actionArr[0];
            actionArr[0] = actionArr[1];
            actionArr[1] = temp;
        }
        if (!actionArr?.length) return null;
        return actionArr.map((item: any, idx: number) => {
            const { action, text, icon } = item ?? {};
            return (
                <Tooltip
                    title={text}
                    key={idx}
                >
                    <li
                        className={clsx('sector-item', {
                            'sector-item--del': action === 'del'
                        })}
                        onClick={(evt: React.MouseEvent) => handleNodeActions(nodeData, action, evt)}
                    >
                        {icon}
                    </li>
                </Tooltip>
            );
        });
    };

    //透传mouse enter 事件
    useImperativeHandle(opRef, () => ({
        ...opRefCurrent,
        uid: uidRef.current,
        onShowSector
    }));

    useEffect(() => {
        //创建portal
        const createPortal = () => {
            let portal: any = document.getElementById(uidRef.current);
            if (!portal) {
                portal = document.createElement('div');
                portal.id = uidRef.current;
                portal.style.position = 'fixed';
                portal.style.top = '-9999px';
                portal.style.zIndex = 1500;
                document.body.appendChild(portal);
                setHasPortal(true);
            }
            setIsRender(true);
            portalRef.current = portal;
        };
        if (!hasPortal) createPortal();
    }, [hasPortal]);

    //销毁
    useEffect(() => {
        return () => {
            portalRef.current?.parentNode?.removeChild(portalRef.current);
            setHasPortal(false);
        };
    }, []);

    return (
        <>
            {isRender &&
                ReactDOM.createPortal(
                    <div
                        className={`sector-container`}
                        onMouseLeave={onMouseLeaveSector}
                        onMouseEnter={onMouseInSector}
                    >
                        <ul className="sector-item-container">{renderOperateBar()}</ul>
                    </div>,
                    portalRef.current
                )}
        </>
    );
};

export default OperateBar;
