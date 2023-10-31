/**
 * @author linhd
 * @date 2022/7/22 3:32 PM
 * @description 选择器右侧
 */
import React, { FunctionComponent, ReactNode, useEffect, useRef, useState } from 'react';
import SelectorNode from '../selectorNode';
import AutoTips from '../../AutoTips';
import Close from '@para-ui/icons/Close';
import {
    SelectorAnyJson,
    SelectorDataProps,
    SelectorFieldConfigProps,
    SelectorListTypeItem,
    SelectorNodeProps
} from '../interface';
import { ArrayToObject } from '@paraview/lib';
import useFormatMessage from '../../GlobalContext/useFormatMessage';
import { $prefixCls } from '../../GlobalContext/constant';
import localeJson from '../lang';
import './index.scss';

interface SelectorDataConstDataProps {
    listTypeJson: Record<string, SelectorListTypeItem>;
    backDataFieldConfig: SelectorFieldConfigProps;
}

const SelectorData: FunctionComponent<SelectorDataProps> = (props: SelectorDataProps) => {
    const {
        className,
        layout = 'node',
        style,
        list,
        groupType,
        nodeMode,
        backDataFieldConfig,
        detail,
        detailRender,
        disabled,
        handSelectorNodeInfo,
        selectDataTitleRender,
        selectRenderItem,
        selectRender,
        onClose
    } = props;
    const intl = useFormatMessage('Selector', localeJson);
    const [listCom, setListCom] = useState<Record<string, SelectorAnyJson[]>>({});
    const constData = useRef<SelectorDataConstDataProps>({
        listTypeJson: {},
        backDataFieldConfig: {}
    });
    constData.current.listTypeJson = ArrayToObject('value', groupType);
    constData.current.backDataFieldConfig = backDataFieldConfig || {};

    useEffect(() => {
        if (list && groupType && groupType.length > 0) {
            const json: Record<string, SelectorAnyJson[]> = {};
            for (let i = 0, l = list.length; i < l; i++) {
                const item = list[i];
                const type: string = item[constData.current.backDataFieldConfig.type || ''];
                if (!json[type]) json[type] = [];
                json[type].push(item);
            }
            setListCom(json);
        }
    }, [list]);

    /** 处理禁用 */
    const handDisabled = (itemConfig: SelectorAnyJson): boolean => {
        if (disabled) {
            if (disabled === true) return true;
            if (disabled instanceof Array) {
                const keyStr: string = backDataFieldConfig?.key || '';
                const val = itemConfig[keyStr];
                if (disabled.indexOf(val) !== -1) {
                    return true;
                }
            }
        }
        return false;
    };

    /** 处理每个节点的配置 */
    const handNodeConfig = (itemConfig: SelectorAnyJson, index: number): SelectorNodeProps => {
        let item: SelectorAnyJson = itemConfig;
        if (handSelectorNodeInfo) item = handSelectorNodeInfo(itemConfig);
        const disabledItem = handDisabled(itemConfig);
        const json: SelectorNodeProps = {
            useCase: 'edit',
            close: !disabledItem,
            detail,
            data: item,
            nodeMode,
            onClose: () => onClose && onClose(item, index),
            disabled: handDisabled(itemConfig),
            tagStyle: item.tagStyle
        };
        if (selectRenderItem) {
            json.leftRender = () => {
                return selectRenderItem(itemConfig);
            };
        }
        /** 节点类型 */
        if (item.leaf !== undefined) json.nodeMode = item.leaf ? 'leaf' : 'branch';
        /** 渲染字段 */
        const arr: (keyof SelectorFieldConfigProps)[] = ['img', 'mainTitle', 'subTitle', 'tag'];
        for (let i = 0, l = arr.length; i < l; i++) {
            const key: keyof SelectorFieldConfigProps = arr[i] || '';
            const backName: string = (backDataFieldConfig && backDataFieldConfig[key]) || '';
            json[key] = item[backName];
        }
        /** 详情render */
        if (detailRender) {
            json.detailRender = async () => {
                const Dom: ReactNode = await detailRender(item, false);
                return Dom;
            };
        }
        if (item.detail !== undefined) json.detail = item.detail;
        /** 是否具有删除 */
        if (item.close !== undefined) json.close = item.close;
        return json;
    };

    /** 处理节点 */
    const handNode = () => {
        if (selectRender) {
            return selectRender(list || []);
        }
        return list?.map((item: SelectorAnyJson, index: number) => {
            return (
                <SelectorNode
                    key={index}
                    {...handNodeConfig(item, index)}
                />
            );
        });
    };

    /** 处理标题 */
    const handTitle = () => {
        const handTitleTag = () => {
            if (selectDataTitleRender) return selectDataTitleRender(list);
            if (groupType) {
                return (
                    <>
                        {groupType.map((item: SelectorListTypeItem, index: number) => {
                            let num = 0;
                            const val = item.value;
                            if (listCom[val]) num = listCom[val].length;
                            if (num === 0) return;
                            return (
                                <span
                                    className="title-content"
                                    key={index}
                                >
                                    {num}个{item.label || item.value}
                                </span>
                            );
                        })}
                    </>
                );
            }
        };

        return (
            <div className="title">
                {/* 已选 */}
                <span className="title-tip">{intl({ id: 'selected' })}:</span>
                {handTitleTag()}
            </div>
        );
    };

    // 处理节点内容
    const handContentNode = () => {
        return (
            <div className="selector-data-node-box">
                {/* 标题 */}
                {handTitle()}
                <div className="content">{handNode()}</div>
            </div>
        );
    };

    // 处理内容
    const handDetailTagContent = () => {
        if (selectRender) {
            return selectRender(list || []);
        }
        return (
            <>
                {list?.map((item: SelectorAnyJson, index: number) => {
                    const disabledItem = handDisabled(item);
                    return (
                        <span
                            className="content-tag"
                            key={index}
                        >
                            <span>
                                {selectRenderItem ? (
                                    selectRenderItem(item)
                                ) : (
                                    <AutoTips>
                                        {item[backDataFieldConfig?.mainTitle || ''] ||
                                            item[backDataFieldConfig?.key || '']}
                                    </AutoTips>
                                )}
                            </span>
                            {!disabledItem && <Close onClick={() => onClose && onClose(item, index)} />}
                        </span>
                    );
                })}
            </>
        );
    };

    // 处理tag内容
    const handContentTag = () => {
        return (
            <div className="selector-data-tag-box">
                {/* 标题 */}
                {handTitle()}
                <div className="content">{handDetailTagContent()}</div>
            </div>
        );
    };

    const handClass = () => {
        let str: string = `${$prefixCls}-selector-data`;
        if (layout) str += ` ${$prefixCls}-selector-data-${layout}`;
        if (disabled === true) str += ` ${$prefixCls}-selector-data-disabled`;
        if (className) str += ` ${className}`;
        return str;
    };

    return (
        <div
            className={handClass()}
            style={style}
        >
            {layout === 'node' ? handContentNode() : handContentTag()}
        </div>
    );
};

export default SelectorData;
