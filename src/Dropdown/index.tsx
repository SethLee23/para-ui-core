/**
 * @author Hanz
 * @date 2022/5/27 上午10:30
 * @description dropdown
 */
import React, {FC} from 'react';
import RcDropdown from 'rc-dropdown';
import './index.scss';

export type Placement = "top" | "topLeft" | "topRight" | "bottom" | "bottomLeft" | "bottomRight";

export interface DropdownProps {
    trigger?: ('click' | 'hover' | 'contextMenu')[];
    overlay?: React.ReactElement | (() => React.ReactElement);
    onVisibleChange?: (visible: boolean) => void;
    visible?: boolean;
    destroyPopupOnHide?: boolean;
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    placement?: Placement;
    overlayClassName?: string;
    overlayStyle?: React.CSSProperties;
    forceRender?: boolean;
    mouseEnterDelay?: number;
    mouseLeaveDelay?: number;
    children: React.ReactElement
}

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

    const getPopupContainer = (triggerNode: HTMLElement) => {
        let container: HTMLElement;
        if (!props.getPopupContainer) {
            container = document.querySelector('.para-container-right')!;
            if (!container) container = document.body;
        } else {
            container = props.getPopupContainer(triggerNode) || document.body;
        }
        return container;
    };

    return (
        <RcDropdown {...props}
                    prefixCls={'paraui-dropdown'}
                    animation="slide-up"
                    align={{offset: getDropdownOffset(props.placement!)}}
                    getPopupContainer={getPopupContainer}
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
