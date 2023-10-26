import React, { isValidElement, cloneElement } from 'react';
import { CSSMotionProps, MotionEventHandler, MotionEndEventHandler } from 'rc-motion';
import clsx from 'clsx';
import LoadingOutlined from '@para-ui/icons/LoadingF';
import FileOutlined from '@para-ui/icons/Document';
import MinusSquareOutlined from '@para-ui/icons/DownTriangleF';
import PlusSquareOutlined from '@para-ui/icons/DownTriangleF';
import CaretDownFilled from '@para-ui/icons/DownTriangleF';
import Radio from '../../Radio';
import { TreeNodeProps } from '../interface';
import { $prefixCls } from '../../GlobalContext/constant';

const getCollapsedHeight: MotionEventHandler = () => ({ height: 0, opacity: 0 });
const getRealHeight: MotionEventHandler = node => ({ height: node.scrollHeight, opacity: 1 });
const getCurrentHeight: MotionEventHandler = node => ({ height: node.offsetHeight });
const skipOpacityTransition: MotionEndEventHandler = (_, event) => (event as TransitionEvent).propertyName === 'height';

export const collapseMotion: CSSMotionProps = {
    motionName: `${$prefixCls}-tree-motion-collapse`,
    onAppearStart: getCollapsedHeight,
    onEnterStart: getCollapsedHeight,
    onAppearActive: getRealHeight,
    onEnterActive: getRealHeight,
    onLeaveStart: getCurrentHeight,
    onLeaveActive: getCollapsedHeight,
    onAppearEnd: skipOpacityTransition,
    onEnterEnd: skipOpacityTransition,
    onLeaveEnd: skipOpacityTransition,
    motionDeadline: 500
};

export default function renderSwitcherIcon(
    prefixCls: string,
    switcherIcon: React.ReactNode | null | undefined,
    showLine: boolean | { showLeafIcon: boolean } | undefined,
    { isLeaf, expanded, loading, eventKey }: TreeNodeProps
) {
    if (loading) {
        return <LoadingOutlined className={`${prefixCls}-switcher-loading-icon`} />;
    }
    let showLeafIcon;
    if (showLine && typeof showLine === 'object') {
        showLeafIcon = showLine.showLeafIcon;
    }
    if (isLeaf) {
        if (showLine) {
            if (typeof showLine === 'object' && !showLeafIcon) {
                return <span className={`${prefixCls}-switcher-leaf-line`} />;
            }
            return <FileOutlined className={`${prefixCls}-switcher-line-icon`} />;
        }
        return null;
    }
    const switcherCls = `${prefixCls}-switcher-icon`;
    if (isValidElement(switcherIcon)) {
        return cloneElement<any>(switcherIcon, {
            className: clsx(switcherIcon.props.className || '', switcherCls)
        });
    }

    if (switcherIcon) {
        return switcherIcon;
    }

    if (showLine) {
        return expanded ? (
            <MinusSquareOutlined className={`${prefixCls}-switcher-line-icon`} />
        ) : (
            <PlusSquareOutlined className={`${prefixCls}-switcher-line-icon`} />
        );
    }
    return <CaretDownFilled className={switcherCls} />;
}

export function renderTreeNodeIcon(nodeProps: TreeNodeProps, radioable: boolean, checkedKey: any, replaceFields: any) {
    if (!radioable) return null;
    const key: any = replaceFields.key;
    const isChecked: boolean = nodeProps.data?.[key] === checkedKey;
    return (
        <Radio
            className={`${$prefixCls}-tree-node-radio`}
            checked={isChecked}
        />
    );
}
