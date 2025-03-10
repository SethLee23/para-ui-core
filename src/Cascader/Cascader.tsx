import type { BuildInPlacements } from '@rc-component/trigger/lib/interface';
import type { BaseSelectProps, BaseSelectPropsWithoutPrivate, BaseSelectRef } from 'rc-select';
import { BaseSelect } from 'rc-select';
import clsx from 'clsx';
import type { DisplayValueType, Placement } from 'rc-select/lib/BaseSelect';
import useId from 'rc-select/lib/hooks/useId';
import { conductCheck } from 'rc-tree/lib/utils/conductUtil';
import Right from '@para-ui/icons/Right';
import useEvent from 'rc-util/lib/hooks/useEvent';
import useMergedState from 'rc-util/lib/hooks/useMergedState';
import Down from '@para-ui/icons/Down';
import CloseCircleF from '@para-ui/icons/CloseCircleF';
import * as React from 'react';
import CascaderContext from './context';
import useDisplayValues from './hooks/useDisplayValues';
import useEntities from './hooks/useEntities';
import useMissingValues from './hooks/useMissingValues';
import OptionList from './OptionList';
import { fillFieldNames, SHOW_CHILD, SHOW_PARENT, toPathKeys } from './utils/commonUtil';
import { formatStrategyValues, toPathOptions } from './utils/treeUtil';
import { UUID } from '@paraview/lib';
import { $prefixCls } from '../GlobalContext/constant';
import ToolTip, { TooltipProps } from '../../src/Tooltip';
import localeJson from './lang';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import HelperText from "../HelperText";

export interface ShowSearchType<OptionType extends BaseOptionType = DefaultOptionType> {
    filter?: (inputValue: string, options: OptionType[], fieldNames: FieldNames) => boolean;
    render?: (inputValue: string, path: OptionType[], prefixCls: string, fieldNames: FieldNames) => React.ReactNode;
    sort?: (a: OptionType[], b: OptionType[], inputValue: string, fieldNames: FieldNames) => number;
    matchInputWidth?: boolean;
    limit?: number | false;
}

export interface FieldNames {
    label?: string;
    value?: string;
    children?: string;
}

export interface InternalFieldNames extends Required<FieldNames> {
    key: string;
}

export type SingleValueType = (string | number)[];

export type ValueType = SingleValueType | SingleValueType[];
export type ShowCheckedStrategy = typeof SHOW_PARENT | typeof SHOW_CHILD;

export interface BaseOptionType {
    disabled?: boolean;
    [name: string]: any;
}
export interface DefaultOptionType extends BaseOptionType {
    label: React.ReactNode;
    value?: string | number | null;
    children?: DefaultOptionType[];
    disableCheckbox?: boolean;
    disableTitle?: string;
}

interface BaseCascaderProps<OptionType extends BaseOptionType = DefaultOptionType>
    extends Omit<BaseSelectPropsWithoutPrivate, 'tokenSeparators' | 'labelInValue' | 'mode' | 'showSearch'> {
    // MISC
    id?: string;
    prefixCls?: string;
    fieldNames?: FieldNames;
    children?: any;

    // Value
    value?: ValueType;
    defaultValue?: ValueType;
    changeOnSelect?: boolean;
    displayRender?: (label: string[], selectedOptions?: OptionType[]) => React.ReactNode;
    checkable?: boolean | React.ReactNode;
    showCheckedStrategy?: ShowCheckedStrategy;

    // Trigger
    expandTrigger?: 'hover' | 'click';

    // Options
    options?: OptionType[];
    optionsTitle?: Array<string | null>;
    /** @private Internal usage. Do not use in your production. */
    dropdownPrefixCls?: string;
    loadData?: (selectOptions: OptionType[]) => void;

    // Open
    /** @deprecated Use `open` instead */
    popupVisible?: boolean;

    /** @deprecated Use `dropdownClassName` instead */
    popupClassName?: string;
    dropdownClassName?: string;
    dropdownMenuColumnStyle?: React.CSSProperties;

    /** @deprecated Use `placement` instead */
    popupPlacement?: Placement;
    placement?: Placement;
    builtinPlacements?: BuildInPlacements;

    /** @deprecated Use `onDropdownVisibleChange` instead */
    onPopupVisibleChange?: (open: boolean) => void;
    onDropdownVisibleChange?: (open: boolean) => void;

    // Icon
    expandIcon?: React.ReactNode;
    loadingIcon?: React.ReactNode;

    // placeholder
    placeholder?: string;

    // clear
    allClear?: boolean;

    // MenuStyle
    menuMaxHight?: number;

    //Other
    expandJoin?: string;
    /**
     * 禁用提示
     */
    disabledTooltip?: TooltipProps;
}

type OnSingleChange<OptionType> = (value: SingleValueType, selectOptions: OptionType[]) => void;
type OnMultipleChange<OptionType> = (value: SingleValueType[], selectOptions: OptionType[][]) => void;

export interface SingleCascaderProps<OptionType extends BaseOptionType = DefaultOptionType>
    extends BaseCascaderProps<OptionType> {
    checkable?: false;

    onChange?: OnSingleChange<OptionType>;
}

export interface MultipleCascaderProps<OptionType extends BaseOptionType = DefaultOptionType>
    extends BaseCascaderProps<OptionType> {
    checkable: true | React.ReactNode;

    onChange?: OnMultipleChange<OptionType>;
}

export type CascaderProps<OptionType extends BaseOptionType = DefaultOptionType> =
    | SingleCascaderProps<OptionType>
    | MultipleCascaderProps<OptionType>;

export type InternalCascaderProps<OptionType extends BaseOptionType = DefaultOptionType> = Omit<
    SingleCascaderProps<OptionType> | MultipleCascaderProps<OptionType>,
    'onChange'
> & {
    onChange?: (value: SingleValueType | SingleValueType[], selectOptions: OptionType[] | OptionType[][]) => void;
    error?: boolean,
    hideErrorDom?: boolean,
    helperText?: string,
};

export type CascaderRef = Omit<BaseSelectRef, 'scrollTo'>;

function isMultipleValue(value: ValueType): value is SingleValueType[] {
    return Array.isArray(value) && Array.isArray(value[0]);
}

function toRawValues(value: ValueType): SingleValueType[] {
    if (!value) {
        return [];
    }

    if (isMultipleValue(value)) {
        return value;
    }

    return (value.length === 0 ? [] : [value]).map(val => (Array.isArray(val) ? val : [val]));
}

const Cascader = React.forwardRef<CascaderRef, InternalCascaderProps>((props, ref) => {
    const intl = useFormatMessage('Cascader', localeJson);
    const {
        // MISC
        id,
        prefixCls = `${$prefixCls}-cascader`,
        fieldNames,
        className,

        // Value
        defaultValue,
        value,
        changeOnSelect,
        onChange,
        displayRender,

        // Trigger
        expandTrigger,

        // Options
        options,
        optionsTitle = [],
        dropdownPrefixCls,
        loadData,

        // Open
        popupVisible,
        open,

        popupClassName,
        dropdownClassName,
        dropdownMenuColumnStyle,

        popupPlacement,
        placement,

        onDropdownVisibleChange,
        onPopupVisibleChange,

        // Icon
        expandIcon = <Right />,
        loadingIcon,

        // Placeholder
        placeholder = intl({ id: 'placeholder' }),

        // Clear
        allClear = true,

        //MenuStlye
        menuMaxHight = 158,

        //Other
        expandJoin = '/',
        disabled = false,
        loading,
        disabledTooltip,

        // error
        error = false,
        hideErrorDom,
        helperText = '',

        // Children
        children,
        dropdownMatchSelectWidth = false,
        showCheckedStrategy = SHOW_PARENT,
        ...restProps
    } = props;

    const mergedId = useId(id);

    // =========================== Values ===========================
    const [rawValues, setRawValues] = useMergedState<ValueType, SingleValueType[]>(defaultValue as ValueType, {
        value,
        postState: toRawValues
    });

    // ========================= FieldNames =========================
    const mergedFieldNames = React.useMemo(
        () => fillFieldNames(fieldNames),
        /* eslint-disable react-hooks/exhaustive-deps */
        [JSON.stringify(fieldNames)]
        /* eslint-enable react-hooks/exhaustive-deps */
    );

    // =========================== Option ===========================
    const mergedOptions = React.useMemo(() => options || [], [options]);

    // Only used in multiple mode, this fn will not call in single mode
    const getPathKeyEntities = useEntities(mergedOptions, mergedFieldNames);

    /** Convert path key back to value format */
    const getValueByKeyPath = React.useCallback(
        (pathKeys: React.Key[]): SingleValueType[] => {
            const keyPathEntities = getPathKeyEntities();

            return pathKeys.map(pathKey => {
                const { nodes } = keyPathEntities[pathKey] as any;

                return nodes.map((node: { [x: string]: any }) => node[mergedFieldNames.value]);
            });
        },
        [getPathKeyEntities, mergedFieldNames]
    );

    // =========================== Other ===========================
    const [inputLabel, setInputLable] = React.useState<string>(); // 输入框选择文案
    const [dropdownVisible, setDropdownVisible] = React.useState<boolean>(false); // dropDown显示状态
    const [menuWidth, setMenuWidth] = React.useState<number | string>('auto'); //下拉框的宽度
    const inputRef = React.useRef({
        id: UUID(),
        level: 1
    });

    const handleValueToOptions = (value: ValueType) => {
        const nextRawValues = toRawValues(value);
        const valueOptions = nextRawValues.map(valueCells =>
            toPathOptions(valueCells, mergedOptions, mergedFieldNames).map(valueOpt => valueOpt.option)
        );
        return valueOptions;
    };

    React.useEffect(() => {
        if (!value) return;
        const valueOptions = handleValueToOptions(value);
        const triggerOptions = valueOptions[0] as any;
        if (!triggerOptions) return;
        setInputLable(triggerOptions.map((o: { label: any }) => o?.label).join(expandJoin));
    }, [value]);

    // =========================== Values ===========================
    const getMissingValues = useMissingValues(mergedOptions, mergedFieldNames);

    // Fill `rawValues` with checked conduction values
    const [checkedValues, halfCheckedValues, missingCheckedValues] = React.useMemo(() => {
        const [existValues, missingValues] = getMissingValues(rawValues);

        if (!rawValues.length) {
            return [existValues, [], missingValues];
        }

        const keyPathValues = toPathKeys(existValues);
        const keyPathEntities = getPathKeyEntities();

        const { checkedKeys, halfCheckedKeys } = conductCheck(keyPathValues, true, keyPathEntities);

        // Convert key back to value cells
        return [getValueByKeyPath(checkedKeys), getValueByKeyPath(halfCheckedKeys), missingValues];
    }, [rawValues, getPathKeyEntities, getValueByKeyPath, getMissingValues]);

    const deDuplicatedValues = React.useMemo(() => {
        const checkedKeys = toPathKeys(checkedValues);
        const deduplicateKeys = formatStrategyValues(checkedKeys, getPathKeyEntities, showCheckedStrategy);

        return [...missingCheckedValues, ...getValueByKeyPath(deduplicateKeys)];
    }, [checkedValues, getPathKeyEntities, getValueByKeyPath, missingCheckedValues, showCheckedStrategy]);

    const displayValues = useDisplayValues(deDuplicatedValues, mergedOptions, mergedFieldNames, false, displayRender);

    // =========================== Change ===========================
    const triggerChange = useEvent((nextValues: ValueType) => {
        setRawValues(nextValues);
        const nextRawValues = toRawValues(nextValues);
        const valueOptions = nextRawValues.map(valueCells =>
            toPathOptions(valueCells, mergedOptions, mergedFieldNames).map(valueOpt => valueOpt.option)
        );
        [];
        const triggerValues = nextRawValues[0];
        const triggerOptions = valueOptions[0] as any;
        onChange && onChange(triggerValues, triggerOptions);
    });

    // =========================== Select ===========================
    const onInternalSelect = useEvent((valuePath: SingleValueType) => {
        triggerChange(valuePath);
    });

    // Display Value change logic
    const onDisplayValuesChange: BaseSelectProps['onDisplayValuesChange'] = (_, info) => {
        if (info.type === 'clear') {
            triggerChange([]);
            return;
        }

        // Cascader do not support `add` type. Only support `remove`
        const { valueCells } = info.values[0] as DisplayValueType & {
            valueCells: SingleValueType;
        };
        onInternalSelect(valueCells);
    };

    // ============================ Open ============================

    const mergedDropdownClassName = dropdownClassName || popupClassName;

    const mergedPlacement = placement || popupPlacement;

    const onInternalDropdownVisibleChange = (nextVisible: boolean) => {
        setDropdownVisible(nextVisible);
        onDropdownVisibleChange?.(nextVisible);
        onPopupVisibleChange?.(nextVisible);
    };

    // ========================== Context ===========================
    const cascaderContext = React.useMemo(
        () => ({
            options: mergedOptions,
            optionsTitle,
            fieldNames: mergedFieldNames,
            values: checkedValues,
            menuMaxHight,
            halfValues: halfCheckedValues,
            changeOnSelect,
            onSelect: onInternalSelect,
            menuWidth,
            dropdownPrefixCls,
            loadData,
            expandTrigger,
            expandIcon,
            loadingIcon,
            dropdownMenuColumnStyle,
            loading
        }),
        [
            menuWidth,
            mergedOptions,
            inputRef,
            optionsTitle,
            mergedFieldNames,
            checkedValues,
            halfCheckedValues,
            changeOnSelect,
            onInternalSelect,
            dropdownPrefixCls,
            loadData,
            expandTrigger,
            expandIcon,
            loadingIcon,
            dropdownMenuColumnStyle,
            loading
        ]
    );

    // ==============================================================
    // ==                          Render                          ==
    // ==============================================================
    const emptyOptions = !mergedOptions.length;

    const getMaxDepth = (options: any, depth = 1) => {
        let maxDepth = depth;
        const stack = [...options.map((option: any) => ({ option, depth: 1 }))];

        while (stack.length > 0 && maxDepth < 3) {
            const { option, depth } = stack.pop();
            maxDepth = Math.max(maxDepth, depth);

            if (option.children && option.children.length > 0) {
                stack.push(
                    ...option.children.map((child: any) => ({
                        option: child,
                        depth: depth + 1
                    }))
                );
            }
        }
        return maxDepth;
    };

    React.useEffect(() => {
        setDropdownVisible(!!(open !== undefined ? open : popupVisible));
    }, [open, popupVisible]); // dropDownVisible

    // 监听屏幕宽度
    React.useEffect(() => {
        window.addEventListener('resize', handleCalcMenuWidth);
        return () => {
            window.removeEventListener('resize', handleCalcMenuWidth);
        };
    }, []);

    React.useEffect(() => {
        const option = options?.[0] || [];
        inputRef.current.level = option?.length < 1 || loading ? 1 : getMaxDepth(options);
        handleCalcMenuWidth();
    }, [options, loading]);

    const handleClear = (e: any) => {
        e.stopPropagation();
        setInputLable('');
        onChange && onChange([], []);
        setDropdownVisible(false);
        cascaderContext.values = [];
    };

    // 设置下拉框的宽度
    const handleCalcMenuWidth = () => {
        const inputEle = document.getElementById(`${inputRef.current.id}`);
        if (!inputEle) return;
        const { clientWidth } = inputEle;
        setMenuWidth((clientWidth / inputRef.current.level).toFixed(2));
    };

    // 内标题memo
    const InsideMemo = React.useMemo(() => {
        return (
            <>
                {!inputLabel ? (
                    disabled && disabledTooltip ? (
                        <ToolTip
                            disabled
                            {...disabledTooltip}
                        >
                            <span className="select-label-placeholder">{placeholder}</span>
                        </ToolTip>
                    ) : (
                        <span className="select-label-placeholder">{placeholder}</span>
                    )
                ) : disabled && disabledTooltip ? (
                    <ToolTip disabled>
                        <span className="select-label-text">{inputLabel}</span>
                    </ToolTip>
                ) : (
                    <span className="select-label-text">{inputLabel}</span>
                )}
            </>
        );
    }, [inputLabel, placeholder]);

    const clearRender = () => {
        if (allClear) {
            return (
                <span
                    className="clean-up-icon"
                    onClick={handleClear}
                >
                    <CloseCircleF />
                </span>
            );
        }
    };

    const childrenMemo = React.useMemo(() => {
        const contentClass = clsx(`${$prefixCls}-cascader-select-content`, {
            [`${$prefixCls}-cascader-select-value`]: inputLabel,
            [`${$prefixCls}-cascader-select-disabled`]: disabled,
            [`${$prefixCls}-cascader-error`]: error
        });
        const svgClass = clsx(`select-svg`, {
            [`select-svg-open`]: dropdownVisible
        });
        return children ? (
            children
        ) : (
            <div
                className={contentClass}
                id={inputRef.current.id}
            >
                {/* 内标题 */}
                {InsideMemo}
                {/* 图标 */}
                <span className={svgClass}>
                    <Down />
                    {clearRender()}
                </span>
            </div>
        );
    }, [inputLabel, dropdownVisible, inputRef]);

    const dropdownStyle: React.CSSProperties =
        // Empty keep the width
        emptyOptions
            ? {}
            : {
                  minWidth: 'auto'
              };

    return (
        <CascaderContext.Provider value={cascaderContext}>
            <BaseSelect
                {...restProps}
                // MISC
                ref={ref as any}
                disabled={disabled}
                id={mergedId}
                prefixCls={prefixCls}
                dropdownMatchSelectWidth={dropdownMatchSelectWidth}
                dropdownStyle={dropdownStyle}
                // Search
                showSearch={false}
                searchValue={''}
                onSearch={() => {
                    console.log('not search');
                }}
                // Value
                displayValues={displayValues}
                onDisplayValuesChange={onDisplayValuesChange}
                // Options
                OptionList={OptionList}
                emptyOptions={emptyOptions}
                // Open
                open={dropdownVisible}
                dropdownClassName={mergedDropdownClassName}
                placement={mergedPlacement}
                onDropdownVisibleChange={onInternalDropdownVisibleChange}
                // Children
                getRawInputElement={() => childrenMemo}
            />
            {/* 错误提示 */}
            <HelperText
                className="text-field-error-text"
                error={error}
                helperText={helperText}
                hideErrorDom={hideErrorDom}
            />
        </CascaderContext.Provider>
    );
}) as unknown as (<OptionType extends BaseOptionType | DefaultOptionType = DefaultOptionType>(
    props: React.PropsWithChildren<CascaderProps<OptionType>> & {
        ref?: React.Ref<BaseSelectRef>;
    }
) => React.ReactElement) & {
    displayName?: string;
    SHOW_PARENT: typeof SHOW_PARENT;
    SHOW_CHILD: typeof SHOW_CHILD;
};

if (process.env.NODE_ENV !== 'production') {
    Cascader.displayName = 'Cascader';
}

Cascader.SHOW_PARENT = SHOW_PARENT;
Cascader.SHOW_CHILD = SHOW_CHILD;
export default Cascader;
