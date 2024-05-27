import * as React from 'react';
import clsx from 'classnames';
import RcImage from 'rc-image';
import type { ImageProps } from 'rc-image';
import PreviewGroup from './PreviewGroup';
import { $prefixCls } from '../GlobalContext/constant';
import PreviewOpen from "@para-ui/icons/PreviewOpen";
import {icons} from "./PreviewGroup";
import './index.scss';

export interface CompositionImage<P> extends React.FC<P> {
    PreviewGroup: typeof PreviewGroup;
}

const imagePrefixCls = `${$prefixCls}-image`;


const Image: CompositionImage<ImageProps> = (props) => {
    const {
        prefixCls: customizePrefixCls,
        preview,
        className,
        rootClassName,
        style = {},
        ...otherProps
    } = props;

    const mergedPreview = React.useMemo(() => {
        if (preview === false) {
            return preview;
        }
        const _preview = typeof preview === 'object' ? preview : {};
        const { getContainer, ...restPreviewProps } = _preview;
        return {
            mask: (
                <div className={`${imagePrefixCls}-mask-info`}>
                    <PreviewOpen size={'large'}/>
                </div>
            ),
            icons,
            ...restPreviewProps,
            getContainer: getContainer,
        };
    }, [preview]);


    const mergedClassName = clsx(className);

    const mergedRootClassName = clsx(rootClassName)

    return (
        <RcImage
            rootClassName={mergedRootClassName}
            prefixCls={imagePrefixCls}
            preview={mergedPreview}
            className={mergedClassName}
            style={{...style}}
            {...otherProps}
        />
    );
};

export type { ImageProps };
Image.PreviewGroup = PreviewGroup;

export default Image;
