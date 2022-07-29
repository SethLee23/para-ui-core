/**
 * @author linhd
 * @date 2022/7/22 3:32 PM
 * @description 选择器右侧
 */
import React, {FunctionComponent, ReactNode, useEffect, useRef, useState} from 'react';
import SelectorNode from "../selectorNode";
import Close from "@para-ui/icons/Close";
import {
    SelectorAnyJson,
    SelectorDataProps,
    SelectorFieldConfigProps, SelectorListTypeItem,
    SelectorNodeProps
} from '../interface';
import './index.scss';
import {ArrayToObject} from "@paraview/lib";

interface SelectorDataConstDataProps {
    listTypeJson: Record<string, SelectorListTypeItem>;
    backDataFieldConfig: SelectorFieldConfigProps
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
        handSelectorNodeInfo,
        selectDataTitleRender,
        onClose
    } = props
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
    }, [list])

    /** 处理每个节点的配置 */
    const handNodeConfig = (itemConfig: SelectorAnyJson, index: number): SelectorNodeProps => {
        let item: SelectorAnyJson = itemConfig;
        if (handSelectorNodeInfo) item = handSelectorNodeInfo(itemConfig);
        let json: SelectorNodeProps = {
            useCase: 'edit',
            close: true,
            detail,
            data: item,
            nodeMode,
            onClose: () => onClose && onClose(item, index)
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
            }
        }
        /** 是否具有删除 */
        if (item.close !== undefined) json.close = item.close;
        return json;
    }

    /** 处理节点 */
    const handNode = () => {
        return (
            list?.map((item: SelectorAnyJson, index: number) => {
                return (
                    <SelectorNode
                        key={index}
                        {...handNodeConfig(item, index)}
                    />
                )
            })
        )
    }

    /** 处理标题 */
    const handTitle = () => {
        const handTitleTag = () => {
            if (selectDataTitleRender) return selectDataTitleRender(list);
            if (groupType) {
                return (
                    <>
                        {
                            groupType.map((item: SelectorListTypeItem, index: number) => {
                                let num = 0;
                                const val = item.value;
                                if (listCom[val]) num = listCom[val].length;
                                if (num === 0) return;
                                return (
                                    <span
                                        className="title-content"
                                        key={index}
                                    >{num}个{item.label || item.value}</span>
                                )
                            })
                        }
                    </>
                )
            }
        }

        return (
            <div className="title">
                <span className="title-tip">已选:</span>
                {handTitleTag()}
            </div>
        )
    }

    // 处理节点内容
    const handContentNode = () => {
        return (
            <div className="paraui-selector-data-node-box">
                {/* 标题 */}
                {handTitle()}
                <div className="content">
                    {handNode()}
                </div>
            </div>
        )
    }

    // 处理tag内容
    const handContentTag = () => {
        return (
            <div className="paraui-selector-data-tag-box">
                {/* 标题 */}
                {handTitle()}
                <div className="content">
                    {
                        list?.map((item: SelectorAnyJson, index: number) => {
                            return (
                                <span className="content-tag" key={index}>
                                    <span>{item[backDataFieldConfig?.mainTitle || ''] || item[backDataFieldConfig?.key || '']}</span>
                                    <Close />
                                </span>
                            )
                        })
                    }
                </div>
            </div>
        )
    }

    const handClass = () => {
        let str: string = 'paraui-selector-data';
        if (layout) str += ' paraui-selector-data-' + layout;
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            {layout === 'node' ? handContentNode() : handContentTag()}
        </div>
    )
}

export default SelectorData;

