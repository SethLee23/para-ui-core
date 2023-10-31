import * as React from 'react';
import { convertDataToEntities } from '../utils/treeUtil';
import type { DefaultOptionType, InternalFieldNames } from '../Cascader';
import type { DataEntity } from 'rc-tree/lib/interface';
import { VALUE_SPLIT } from '../utils/commonUtil';

export interface OptionsInfo {
    keyEntities: Record<string, DataEntity>;
    pathKeyEntities: Record<string, DataEntity>;
}

export type GetEntities = () => OptionsInfo['pathKeyEntities'];

/** Lazy parse options data into conduct-able info to avoid perf issue in single mode */
export default (options: DefaultOptionType[], fieldNames: InternalFieldNames) => {
    const cacheRef = React.useRef<{
        options: DefaultOptionType[] | null;
        info: OptionsInfo | null;
    }>({
        options: null,
        info: null
    });

    const getEntities: GetEntities = React.useCallback(() => {
        if (cacheRef.current.options !== options) {
            cacheRef.current.options = options;
            cacheRef.current.info = convertDataToEntities(options as any, {
                fieldNames,
                initWrapper: wrapper => ({
                    ...wrapper,
                    pathKeyEntities: {}
                }),
                processEntity: (entity, wrapper: any) => {
                    const pathKey = entity.nodes
                        .map((node: { [x: string]: any }) => node[fieldNames.value])
                        .join(VALUE_SPLIT);
                    wrapper.pathKeyEntities[pathKey] = entity;

                    // Overwrite origin key.
                    // this is very hack but we need let conduct logic work with connect path
                    entity.key = pathKey;
                }
            }) as any;
        }

        return (cacheRef.current.info as any).pathKeyEntities;
    }, [fieldNames, options]);

    return getEntities;
};
