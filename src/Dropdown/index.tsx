/**
 * @author Hanz
 * @date 2022/5/27 上午10:30
 * @description dropdown
 */
import React, {FC} from 'react';
import RcDropdown from 'rc-dropdown';
import './index.scss';

type Align = {
    points?: [string, string];
    offset?: [number, number];
    targetOffset?: [number, number];
    overflow?: {
        adjustX?: boolean;
        adjustY?: boolean;
    };
    useCssRight?: boolean;
    useCssBottom?: boolean;
    useCssTransform?: boolean;
};

export type Placement = "topLeft" | "topCenter" | "topRight" |
    "bottomLeft" | "bottomCenter" | "bottomRight" | "top" | "bottom";

export interface DropdownProps {
    arrow?: boolean;
    trigger?: ('click' | 'hover' | 'contextMenu')[];
    overlay?: (() => React.ReactElement) | React.ReactElement;
    onVisibleChange?: (visible: boolean) => void;
    visible?: boolean;
    disabled?: boolean;
    destroyPopupOnHide?: boolean;
    align?: Align;
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    prefixCls?: string;
    transitionName?: string;
    placement?: Placement;
    overlayClassName?: string;
    overlayStyle?: React.CSSProperties;
    forceRender?: boolean;
    mouseEnterDelay?: number;
    mouseLeaveDelay?: number;
    openClassName?: string;
    children: React.ReactElement
}

//dropdown
export const Dropdown: FC<DropdownProps> = (props) => {
    return (
        <RcDropdown {...props} prefixCls={'paraui-dropdown'} animation="slide-up">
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
