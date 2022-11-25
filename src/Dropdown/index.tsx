/**
 * @author Hanz
 * @date 2022/5/27 上午10:30
 * @description dropdown
 */
import React, {FC} from 'react';
import RcDropdown from 'rc-dropdown';
import {$prefixCls, $rcPrefixCls} from '../GlobalContext/constant';
import usePopupContainer from '../GlobalContext/usePopupContainer';
import clsx from "clsx";
import {isolationPopupPollution} from "../DatePicker/util";
import {UUID} from '@paraview/lib';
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
    /** 关闭时是否把弹框定位至屏幕之外，隔离dom污染，默认false */
    isolationPopupOnHide?: boolean;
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

//dropdown
export const Dropdown: FC<DropdownProps> = (props) => {
    const wrapRef = React.useRef<any>();
    const getPopupContainer = usePopupContainer(wrapRef, props.getPopupContainer);
    const uuidRef = React.useRef(UUID());

    //visible change
    const handleVisibleChange = (visible: boolean) => {
        props.onVisibleChange?.(visible);
        if (props.isolationPopupOnHide) { //关闭时隔离dom污染
            isolationPopupPollution(visible, uuidRef.current);
        }
    };

    return (
        <RcDropdown {...props}
                    prefixCls={`${$rcPrefixCls}-dropdown`}
                    overlayClassName={clsx(`${$prefixCls}-dropdown`, props.overlayClassName, uuidRef.current)}
                    animation="slide-up"
                    align={{offset: getDropdownOffset(props.placement!)}}
                    getPopupContainer={getPopupContainer}
                    ref={wrapRef}
                    onVisibleChange={handleVisibleChange}
        >
            {props.children}
        </RcDropdown>
    );
};

Dropdown.defaultProps = {
    mouseEnterDelay: 0.15,
    mouseLeaveDelay: 0.1,
    trigger: ['hover'],
    placement: 'bottomRight',
    isolationPopupOnHide: false
};

export default Dropdown;
