/**
 * @author lisq
 * @date 2023/12/25 15:00
 * @description 预览图片组
 */
import * as React from 'react';
import clsx from 'classnames';
import RcImage from 'rc-image';
import type { GroupConsumerProps } from 'rc-image/lib/PreviewGroup';
import { $prefixCls } from '../GlobalContext/constant';
import Sort from "@para-ui/icons/Sort";
import Switch from "@para-ui/icons/Switch";
import TurnRight from "@para-ui/icons/TurnRight";
import TurnLeft from "@para-ui/icons/TurnLeft";
import MinusCircle from "@para-ui/icons/MinusCircle";
import PlusCircle from "@para-ui/icons/PlusCircle";
import LeftCircleF from "@para-ui/icons/LeftCircleF";
import RightCircleF from "@para-ui/icons/RightCircleF";
import CloseCircleF from "@para-ui/icons/CloseCircleF";

export const icons = {
    rotateLeft: <TurnLeft size='large'/>,
    rotateRight: <TurnRight size='large' />,
    zoomIn: <PlusCircle size='large'/>,
    zoomOut: <MinusCircle size='large'/>,
    close: <CloseCircleF  size='large'/>,
    left: <LeftCircleF  />,
    right: <RightCircleF />,
    flipX: <Switch size='large'/>,
    flipY: <Sort size='large' />
};

const InternalPreviewGroup: React.FC<GroupConsumerProps> = ({
    previewPrefixCls: customizePrefixCls,
    preview,
    children = null,
    ...props
}) => {
    const imagePrefixCls = `${$prefixCls}-image`;
    const previewPrefixCls = `${imagePrefixCls}-preview`;

    const mergedPreview = React.useMemo<GroupConsumerProps['preview']>(() => {
        if (preview === false) {
            return preview;
        }
        const _preview = typeof preview === 'object' ? preview : {};
        const mergedRootClassName = clsx(_preview.rootClassName ?? '');

        return {
            ..._preview,
            rootClassName: mergedRootClassName
        };
    }, [preview]);

    return (
        <RcImage.PreviewGroup
            preview={mergedPreview}
            previewPrefixCls={previewPrefixCls}
            icons={icons}
            {...props}
        >
            {children}
        </RcImage.PreviewGroup>
    );
};

export default InternalPreviewGroup;
