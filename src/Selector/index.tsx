/**
 * @author linhd
 * @date 2022/7/20 11:22 AM
 * @description 选择器
 */
import React, {FunctionComponent, useEffect, useState, useRef} from 'react';
import SelectorMain from './selectorMain';
import SelectorData from './selectorData';
import {
    SelectorNodeProps,
    SelectorFieldConfigProps,
    SelectorProps,
    SelectorAnyJson,
    SelectorConstData
} from './interface';
import './index.scss';

const handFieldConfig = (fieldConfig?: SelectorFieldConfigProps) => {
    let json: SelectorFieldConfigProps = {
        mainTitle: 'label',
        children: 'children',
        parentId: 'parentId',
        ...fieldConfig
    };
    return json;
}

const Selector: FunctionComponent<SelectorProps> = (props: SelectorProps) => {
    const {
        className,
        style,
        rowKey = 'key',
        layout = 'lr',
        nodeMode = 'branch',
        selectMode,
        ctx,
        url,
        method = 'Get',
        data,
        fieldConfig,
        pagination,
        size = 10
    } = props
    const fieldConfigHand: SelectorFieldConfigProps = handFieldConfig(props.fieldConfig); // 字段配置,对应数据字段
    //const [sourceData, setSourceData] = useState<SelectorAnyJson[]>([]); // 源数据
    const [currentSourceData, setCurrentSourceData] = useState<SelectorAnyJson[]>([]); // 当前页源数据
    const [currentData, setCurrentData] = useState<SelectorAnyJson[]>([]); // 当前展示的数据
    const [pageCom, setPageCom] = useState<number>(1); // 当前页
    const [loadMore, setLoadMore] = useState<boolean>(false); // 加载更多
    const [isAllCheck, setIsAllCheck] = useState<boolean>(false); // 全选
    const constData: React.MutableRefObject<SelectorConstData> = useRef<SelectorConstData>({
        /** 对象集合,也有上下级 */
        jsonData: {}
    })

    useEffect(() => {
        if (data) {
            handData(data);
        }
    }, [data])

    // 本地数据
    useEffect(() => {
        if (currentSourceData) {
            // 分页
            if (pagination) {
                // 分页
                const sliceData = currentSourceData.slice((pageCom - 1) * size, (pageCom - 1) * size + pageCom);
                setCurrentData(sliceData);
                // 没有加载更多
                if (pageCom * size >= sliceData.length) {
                    setLoadMore(false);
                } else {
                    setLoadMore(true);
                }
            } else {
                setCurrentData(currentSourceData);
            }
        }
    }, [currentSourceData, pageCom])

    /** 处理数据 */
    const handData = (arr: SelectorAnyJson[]) => {
        const treeData = convertTree(arr);
        setCurrentSourceData(treeData);
        //console.log(treeData, constData.current.jsonData, layout, 'treeData')
    }

    /** 转换树结构 */
    const convertTree = (arr: SelectorAnyJson[]) => {
        const handArr: SelectorAnyJson[] = [];
        const json: Record<string, SelectorAnyJson> = {};
        // 生成mappingd对象
        const recurrence = (list: SelectorAnyJson[]) => {
            for (let i = 0, l = list.length; i < l; i++) {
                const item: SelectorAnyJson = list[i];
                json[item[rowKey]] = item;
                const childrenName: string = fieldConfigHand.children || 'children';
                if (item[childrenName]) {
                    recurrence(item[childrenName]);
                }
            }
        }
        recurrence(arr);
        // 生成tree数据
        for (let i = 0, l = arr.length; i < l; i++) {
            const item: SelectorAnyJson = arr[i];
            const parentIdName: string = fieldConfigHand.parentId || 'parentId';
            const childrenName: string = fieldConfigHand.children || 'children';
            const parentId: string = item[parentIdName]; // 父级id
            if (parentId) {
                // 存在parent
                if (!json[parentId][childrenName]) json[parentId][childrenName] = [];
                json[parentId][childrenName].push(item);
            } else {
                handArr.push(item);
            }
        }
        if (props.handNodeInfo) {
            const keysArr: string[] = Object.keys(json);
            for (let i = 0, l = keysArr.length; i < l; i++) {
                const key: string = keysArr[i];
                json[key] = props.handNodeInfo(json[key]);
            }
        }
        constData.current.jsonData = json;
        return handArr;
    }

    // 处理className
    const handClass = () => {
        let str: string = 'paraui-selector';
        if (className) str += ' ' + className;
        if (layout) str += ' paraui-selector-' + layout;
        if (selectMode) str += ' paraui-selector-' + selectMode;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            {
                layout === 'tb' && <SelectorData layout="tag" />
            }
            <SelectorMain
                loadMore={loadMore}
                isAllCheck={isAllCheck}
                list={currentData}
            />
            {
                layout === 'lr' && <SelectorData layout="node" />
            }
        </div>
    )
}

export default Selector;
