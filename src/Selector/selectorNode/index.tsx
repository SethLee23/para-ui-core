/**
 * @author linhd
 * @date 2022/7/21 10:13 AM
 * @description 节点
 */
import React, { FunctionComponent, ReactNode, useState, useRef } from 'react';
import Radio from '../../Radio';
import Checkbox from '../../Checkbox';
import Popover from '../../Popover';
import AutoTips from '../../AutoTips';
import Loading from '../../Loading';
import Close from '@para-ui/icons/Close';
import { SelectorNodeProps } from '../interface';
import { $prefixCls } from '../../GlobalContext/constant';
import useFormatMessage from '../../GlobalContext/useFormatMessage';
import localeJson from '../lang';
import './index.scss';

const SelectorNode: FunctionComponent<SelectorNodeProps> = (props: SelectorNodeProps) => {
    const {
        className,
        style,
        nodeMode = 'branch',
        useCase = 'view',
        img,
        selectMode,
        mainTitle,
        subTitle,
        tag,
        tagStyle,
        detail,
        detailRender,
        leftRender,
        child,
        close,
        checked,
        indeterminate,
        disabled,
        disabledChild,
        onLevel,
        onSelect,
        onClose
    } = props;
    const intl = useFormatMessage('Selector', localeJson);
    const [detailDom, setDetailDom] = useState<ReactNode>(); // 详情内容
    const [detailDomLoading, setDetailDomLoading] = useState<boolean>(false); // 详情loading
    const detailRef = useRef<any>();

    /** 点击节点 */
    const onClickNode = () => {
        if (disabled) return;
        onSelect && onSelect();
    };

    /** 点击下级 */
    const onLevelBtn = (e: React.MouseEvent<HTMLSpanElement>) => {
        e.stopPropagation();
        if (disabled || disabledChild) return;
        onLevel && onLevel();
    };

    /** 点击详情 */
    const onClickDetail = (e: React.MouseEvent<HTMLSpanElement>) => {
        e.stopPropagation();
    };

    /** 点击× */
    const onCloseCom = (e: React.MouseEvent<HTMLSpanElement>) => {
        e.stopPropagation();
        onClose && onClose();
    };

    /** 详情显示隐藏 */
    const onVisibleChange = async (bol: boolean) => {
        if (!detailRender) return;
        setDetailDomLoading(false);
        if (!bol) return setDetailDom(null);
        setDetailDomLoading(true);
        detailRef.current && detailRef.current.classList.add('selector-detail-popover-content-loading');
        const Dom: ReactNode = await detailRender();
        detailRef.current && detailRef.current.classList.remove('selector-detail-popover-content-loading');
        setDetailDomLoading(false);
        setDetailDom(Dom);
    };

    /** 处理头像 */
    const handImg = () => {
        if (!img) return null;
        let imgDom: ReactNode = img;
        if (typeof img === 'string') imgDom = <img src={img} />;
        return <span className="node-img">{imgDom}</span>;
    };

    /** 处理选择框 */
    const handSelectDom = () => {
        if (selectMode === 'radio')
            return (
                <Radio
                    size={'small'}
                    className={'selector-node-radio'}
                    checked={checked}
                    disabled={disabled}
                />
            );
        if (selectMode === 'check')
            return (
                <Checkbox
                    size={'small'}
                    className={'selector-node-check'}
                    checked={checked}
                    disabled={disabled}
                    indeterminate={indeterminate}
                />
            );
        return null;
    };

    /** 处理详情弹窗 */
    const handDetailDom = () => {
        return (
            <div
                className="selector-detail-popover-content"
                ref={detailRef}
            >
                {detailDom}
                {detailDomLoading && <Loading />}
            </div>
        );
    };

    /** 处理详情 */
    const handDetail = () => {
        if (!detail) return null;
        return (
            <Popover
                content={handDetailDom()}
                trigger={'hover'}
                placement={'bottomRight'}
                overlayClassName={`${$prefixCls}-selector-detail`}
                onVisibleChange={onVisibleChange}
            >
                <span
                    className="detail"
                    onClick={onClickDetail}
                >
                    {intl({ id: 'detail' })}
                </span>
            </Popover>
        );
    };

    /** 处理标签内容 */
    const handNodeLeft = () => {
        if (nodeMode === 'branch') {
            return (
                <>
                    {mainTitle && (
                        <span className="main-title">
                            <AutoTips tipMaxWidth={'none'}>{mainTitle}</AutoTips>
                        </span>
                    )}
                    {subTitle && (
                        <span className="sub-title">
                            <AutoTips tipMaxWidth={'none'}>{subTitle}</AutoTips>
                        </span>
                    )}
                    {tag && (
                        <span
                            className="tag"
                            style={tagStyle}
                        >
                            {tag}
                        </span>
                    )}
                </>
            );
        }
        if (nodeMode === 'leaf') {
            return (
                <div className="title-box">
                    <div className="main-title-box">
                        {mainTitle && (
                            <span className="main-title">
                                <AutoTips tipMaxWidth={'none'}>{mainTitle}</AutoTips>
                            </span>
                        )}
                        {tag && (
                            <span
                                className="tag"
                                style={tagStyle}
                            >
                                {tag}
                            </span>
                        )}
                    </div>
                    {subTitle && (
                        <div className="sub-title">
                            <AutoTips tipMaxWidth={'none'}>{subTitle}</AutoTips>
                        </div>
                    )}
                </div>
            );
        }
    };

    /** 处理左侧内容 */
    const handLeftContent = () => {
        if (leftRender) return leftRender();
        return (
            <>
                {/* 选择框 */}
                {handSelectDom()}
                {/* 图片 */}
                {handImg()}
                {/* 内容 */}
                {handNodeLeft()}
            </>
        );
    };

    /** 处理className */
    const handClass = () => {
        let str: string = `${$prefixCls}-selector-node`;
        str += ` ${$prefixCls}-selector-node-${useCase}`;
        str += ` ${$prefixCls}-selector-node-${nodeMode}`;
        if (disabled) str += ` ${$prefixCls}-selector-node-disabled`;
        if (disabledChild) str += ` ${$prefixCls}-selector-node-disabled-child`;
        if (img) str += ` ${$prefixCls}-selector-node-img`;
        if (className) str += ` ${className}`;
        return str;
    };

    return (
        <div
            className={handClass()}
            style={style}
            onClick={onClickNode}
        >
            <div className="selector-node-left">{handLeftContent()}</div>
            <div className="selector-node-right">
                {handDetail()}
                {detail && child && <span className="line"></span>}
                {child && (
                    <span
                        className="lower-child"
                        onClick={onLevelBtn}
                    >
                        {intl({ id: 'child' })}
                    </span>
                )}
                {detail && close && <span className="line"></span>}
                {close && (
                    <span
                        className="close"
                        onClick={onCloseCom}
                    >
                        <Close />
                    </span>
                )}
            </div>
        </div>
    );
};

export default SelectorNode;
