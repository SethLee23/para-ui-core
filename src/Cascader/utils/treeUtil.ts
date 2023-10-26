import { getKey } from 'rc-tree/lib/utils/treeUtil';
import type { SingleValueType, DefaultOptionType, InternalFieldNames, ShowCheckedStrategy } from '../Cascader';
import type { GetEntities } from '../hooks/useEntities';
import { SHOW_CHILD } from './commonUtil';

declare type Key = string | number;

export declare type GetKey<RecordType> = (record: RecordType, index?: number) => Key;

type DataEntity = any;

type DataNode = any;

interface TraverseDataNodesConfig {
    childrenPropName?: string;
    externalGetKey?: ExternalGetKey;
    fieldNames?: InternalFieldNames;
}

export interface FieldNames {
    title?: string;
    /** @private Internal usage for `rc-tree-select`, safe to remove if no need */
    _title?: string[];
    key?: string;
    children?: string;
}

type ExternalGetKey = GetKey<DataNode> | string;

interface Wrapper {
    posEntities: Record<string, DataEntity>;
    keyEntities: Record<Key, DataEntity>;
}

export function formatStrategyValues(
    pathKeys: React.Key[],
    getKeyPathEntities: GetEntities,
    showCheckedStrategy: ShowCheckedStrategy
) {
    const valueSet = new Set(pathKeys);
    const keyPathEntities = getKeyPathEntities();

    return pathKeys.filter(key => {
        const entity = keyPathEntities[key];
        const parent = entity ? entity.parent : null;
        const children = entity ? entity.children : null;

        if (entity && entity.node.disabled) {
            return true;
        }

        return showCheckedStrategy === SHOW_CHILD
            ? !(children && children.some(child => child.key && valueSet.has(child.key)))
            : !(parent && !parent.node.disabled && valueSet.has(parent.key));
    });
}

export function toPathOptions(
    valueCells: SingleValueType,
    options: DefaultOptionType[],
    fieldNames: InternalFieldNames,
    // Used for loadingKeys which saved loaded keys as string
    stringMode = false
) {
    let currentList = options;
    const valueOptions: {
        value: SingleValueType[number];
        index: number;
        option: DefaultOptionType;
    }[] = [];

    for (let i = 0; i < valueCells.length; i += 1) {
        const valueCell = valueCells[i];
        const foundIndex = currentList?.findIndex(option => {
            const val = option[fieldNames.value];
            return stringMode ? String(val) === String(valueCell) : val === valueCell;
        });
        const foundOption = foundIndex !== -1 ? currentList?.[foundIndex] : null;

        valueOptions.push({
            value: foundOption?.[fieldNames.value] ?? valueCell,
            index: foundIndex,
            option: foundOption as any
        });

        currentList = foundOption?.[fieldNames.children];
    }

    return valueOptions;
}

export function convertDataToEntities(
    dataNodes: DataNode[],
    {
        initWrapper,
        processEntity,
        onProcessFinished,
        externalGetKey,
        childrenPropName,
        fieldNames
    }: {
        initWrapper?: (wrapper: any) => Wrapper;
        processEntity?: (entity: DataEntity, wrapper: Wrapper) => void;
        onProcessFinished?: (wrapper: Wrapper) => void;
        externalGetKey?: ExternalGetKey;
        childrenPropName?: string;
        fieldNames?: InternalFieldNames;
    } = {},
    /** @deprecated Use `config.externalGetKey` instead */
    legacyExternalGetKey?: ExternalGetKey
) {
    // Init config
    const mergedExternalGetKey = externalGetKey || legacyExternalGetKey;

    const posEntities = {} as any;
    const keyEntities = {} as any;
    let wrapper = {
        posEntities,
        keyEntities
    };

    if (initWrapper) {
        wrapper = initWrapper(wrapper) || wrapper;
    }

    traverseDataNodes(
        dataNodes,
        item => {
            const { node, index, pos, key, parentPos, level, nodes } = item;
            const entity: DataEntity = { node, nodes, index, key, pos, level };

            const mergedKey = getKey(key, pos);

            posEntities[pos] = entity;
            keyEntities[mergedKey] = entity;

            // Fill children
            entity.parent = posEntities[parentPos];
            if (entity.parent) {
                entity.parent.children = entity.parent.children || [];
                entity.parent.children.push(entity);
            }

            if (processEntity) {
                processEntity(entity, wrapper);
            }
        },
        { externalGetKey: mergedExternalGetKey, childrenPropName, fieldNames }
    );

    if (onProcessFinished) {
        onProcessFinished(wrapper);
    }

    return wrapper;
}

export function traverseDataNodes(
    dataNodes: DataNode[],
    callback: (data: {
        node: DataNode;
        index: number;
        pos: string;
        key: Key;
        parentPos: string | number;
        level: number;
        nodes: DataNode[];
    }) => void,
    // To avoid too many params, let use config instead of origin param
    config?: TraverseDataNodesConfig | string
) {
    let mergedConfig: TraverseDataNodesConfig = {};
    if (typeof config === 'object') {
        mergedConfig = config;
    } else {
        mergedConfig = { externalGetKey: config };
    }
    mergedConfig = mergedConfig || {};

    // Init config
    const { childrenPropName, externalGetKey, fieldNames } = mergedConfig;

    const { key: fieldKey, children: fieldChildren } = fillFieldNames(fieldNames);

    const mergeChildrenPropName = childrenPropName || fieldChildren;

    // Get keys
    let syntheticGetKey: (node: DataNode, pos?: string) => Key;
    if (externalGetKey) {
        if (typeof externalGetKey === 'string') {
            syntheticGetKey = (node: DataNode) => (node as any)[externalGetKey as string];
        } else if (typeof externalGetKey === 'function') {
            syntheticGetKey = (node: DataNode) => (externalGetKey as GetKey<DataNode>)(node);
        }
    } else {
        syntheticGetKey = (node, pos) => getKey(node[fieldKey], pos as string);
    }

    // Process
    function processNode(
        node: DataNode,
        index?: number,
        parent?: { node: DataNode; pos: string; level: number },
        pathNodes?: DataNode[]
    ) {
        const children = node ? node[mergeChildrenPropName as string] : dataNodes;
        const pos = node ? getPosition(parent!.pos, index!) : '0';
        const connectNodes = node ? [...(pathNodes as any), node] : [];

        // Process node if is not root
        if (node) {
            const key: Key = syntheticGetKey(node, pos);
            const data = {
                node,
                index,
                pos,
                key,
                parentPos: parent?.node ? parent.pos : null,
                level: parent!.level + 1,
                nodes: connectNodes
            };

            callback(data as any);
        }

        // Process children node
        if (children) {
            children.forEach((subNode: any, subIndex: number | undefined) => {
                processNode(
                    subNode,
                    subIndex,
                    {
                        node,
                        pos,
                        level: parent ? parent.level + 1 : -1
                    },
                    connectNodes
                );
            });
        }
    }

    processNode(null);
}

export function getPosition(level: string | number, index: number) {
    return `${level}-${index}`;
}

export function fillFieldNames(fieldNames?: FieldNames): Required<FieldNames> {
    const { title, _title, key, children } = fieldNames || {};
    const mergedTitle = title || 'title';

    return {
        title: mergedTitle,
        _title: _title || [mergedTitle],
        key: key || 'key',
        children: children || 'children'
    };
}
