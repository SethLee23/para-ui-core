/**
 * @author Hanz
 * @date 2022/5/27 上午10:30
 * @description dropdown
 */
import React, {FC} from 'react';
import RcDropdown from 'rc-dropdown';
import {$prefixCls, $rcPrefixCls} from '../GlobalContext/constant';
import clsx from "clsx";
import './index.scss';

export type Placement = "top" | "topLeft" | "topRight" | "bottom" | "bottomLeft" | "bottomRight";

export interface DropdownProps {
    /** 触发下拉的行为 */
    trigger?: ('click' | 'hover' | 'contextMenu')[];
    /** 菜单 */
    overlay?: React.ReactElement | (() => React.ReactElement);
    /** 菜单切换时回调 */
    onVisibleChange?: (visible: boolean) => void;
    /** 菜单是否显示 */
    visible?: boolean;
    /** 关闭时是否销毁Dropdown */
    destroyPopupOnHide?: boolean;
    /** 浮层渲染容器，默认body */
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    /** 菜单弹出位置 */
    placement?: Placement;
    /** 菜单classname */
    overlayClassName?: string;
    /** 菜单style */
    overlayStyle?: React.CSSProperties;
    /** 强制渲染 */
    forceRender?: boolean;
    /** 鼠标进入延迟时间 */
    mouseEnterDelay?: number;
    /** 鼠标移出延迟时间 */
    mouseLeaveDelay?: number;
    /** 子节点 */
    children: React.ReactElement;
}

//dropdown偏移量
const getDropdownOffset = (place: Placement) => {
    const offsetMap = {
        top: {
            offset: [0, -8]
        },
        topLeft: {
            offset: [0, -8]
        },
        topRight: {
            offset: [0, -8]
        },
        bottom: {
            offset: [0, 8]
        },
        bottomRight: {
            offset: [0, 8]
        },
        bottomLeft: {
            offset: [0, 8]
        }
    };
    return offsetMap[place]?.offset ?? [0, 0];
};

function isOverflowElement(element: HTMLElement): boolean {
    const {overflow, overflowX, overflowY} = window.getComputedStyle(element);
    return /auto|scroll|overlay/.test(overflow + overflowY + overflowX);
}

//最近祖先元素
function getNearestOverflowAncestor(node: Node): HTMLElement {
    const parentNode = node.parentNode || node.ownerDocument;
    const nodeName = parentNode?.nodeName?.toLowerCase() || '';

    if (['html', 'body', '#document'].includes(nodeName)) {
        return node?.ownerDocument?.body as HTMLElement;
    }
    if (parentNode instanceof window.HTMLElement && isOverflowElement(parentNode)) {
        return parentNode;
    }

    return getNearestOverflowAncestor(parentNode as HTMLElement);
}

//dropdown
export const Dropdown: FC<DropdownProps> = (props) => {
    const wrapRef = React.useRef<any>();
    const popupRef = React.useRef<any>();

    //浮层渲染容器
    const getPopupContainer = (triggerNode: HTMLElement) => {
        let container: HTMLElement;
        if (!props.getPopupContainer) {
            let rootNode = wrapRef.current?.getRootDomNode?.();
            if (rootNode) {
                container = getNearestOverflowAncestor(rootNode);
            } else {
                container = document.body;
            }
            if (!container.style.position) {
                container.style.position = 'relative';
            }
            popupRef.current = container;
        } else {
            container = props.getPopupContainer(triggerNode) || document.body;
        }

        return container;
    };

    React.useEffect(() => {
        return () => {
            if (popupRef.current)
                popupRef.current.style.position = '';
        }
    }, []);

    return (
        <RcDropdown {...props}
                    prefixCls={`${$rcPrefixCls}-dropdown`}
                    overlayClassName={clsx(`${$prefixCls}-dropdown`, props.overlayClassName)}
                    animation="slide-up"
                    align={{offset: getDropdownOffset(props.placement!)}}
                    getPopupContainer={getPopupContainer}
                    ref={wrapRef}
        >
            {props.children}
        </RcDropdown>
    );
};

Dropdown.defaultProps = {
    mouseEnterDelay: 0.15,
    mouseLeaveDelay: 0.1,
    trigger: ['hover'],
    placement: 'bottomRight'
};

export default Dropdown;
