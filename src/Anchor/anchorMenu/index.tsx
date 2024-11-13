import React, { useEffect, useState, useMemo } from 'react';
import { AnchorItem, AnchorMap } from '../type';

import clsx from 'clsx';
import Down from '@para-ui/icons/Down';

import './index.scss';
import AutoTips from '../../AutoTips';

interface IProps {
    data: AnchorItem;
    currentAnchorId?: string;
    handleClick?: (id: string) => void;
    level?: number;
    isTree?: boolean;
    anchorMap?: AnchorMap;
    setAnchorMap?: (map: AnchorMap) => void;
    customPrefixIcon?: React.ReactNode;
    // 只展示一级
    onlyOneLevel?: boolean;
}
const AnchorMenu = (props: IProps) => {
    const {
        data,
        currentAnchorId,
        handleClick,
        level = 0,
        isTree = false,
        anchorMap = {},
        setAnchorMap,
        customPrefixIcon,
        onlyOneLevel
    } = props;
    const { id } = data;

    const isActive = String(id) === String(currentAnchorId);

    useEffect(() => {}, []);

    const indentMemo = useMemo(() => {
        // 通过level控制缩进，生成多个div
        const result = [];
        for (let i = 0; i < level; i++) {
            result.push(
                <div
                    key={i}
                    className="indent"
                />
            );
        }
        return result;
    }, [level]);

    const handleExpanded = (event: React.MouseEvent<HTMLDivElement, MouseEvent>, id: string) => {
        // 防止冒泡
        event.stopPropagation();
        const map = anchorMap[id];
        map.expanded = !map.expanded;
        setAnchorMap?.({ ...anchorMap });
    };

    const contentMemo = useMemo(() => {
        const { name, id } = data;
        const hasChildren = data.children && data.children.length > 0;
        const icon = isTree ? (
            hasChildren ? (
                <div
                    className="btn-down"
                    onClick={e => handleExpanded(e, id)}
                >
                    <div className="icon icon-down">
                        <Down />
                    </div>
                </div>
            ) : (
                <div className="icon mr-6"></div>
            )
        ) : customPrefixIcon ? (
            customPrefixIcon
        ) : (
            <Point />
        );
        return (
            <div
                className="item-content"
                onClick={e => {}}
            >
                {icon}
                <div
                    className="title"
                    onClick={() => handleClick?.(id)}
                >
                    <AutoTips>{name || ''}</AutoTips>
                </div>
            </div>
        );
    }, [data, anchorMap, handleExpanded, handleClick, customPrefixIcon, isTree]);

    return (
        <>
            <div
                className={clsx(`anchor-menu-item`, {
                    [`active`]: isActive,
                    [`expanded`]: anchorMap?.[id]?.expanded
                })}
            >
                {indentMemo}
                {contentMemo}
            </div>
            {data.children &&
                anchorMap?.[id]?.expanded &&
                !onlyOneLevel &&
                data.children.map(item => {
                    return (
                        <AnchorMenu
                            {...props}
                            data={item}
                            key={item?.id}
                            level={level + 1}
                        />
                    );
                })}
        </>
    );
};

export default AnchorMenu;

// logo 点
const Point = () => {
    return (
        <div className="icon mr-6">
            <div className="icon-point"></div>
        </div>
    );
};
