import classNames from 'classnames';
import * as React from 'react';
import type { DefaultOptionType, SingleValueType } from '../Cascader';
import CascaderContext from '../context';
import { isLeaf, toPathKey } from '../utils/commonUtil';
import { Tooltip } from '../../Tooltip';
import { Forbid } from '@para-ui/icons';
import { $prefixCls } from '../../GlobalContext/constant';
import LoadingOutlined from '@para-ui/icons/LoadingF';
import localeJson from '../lang';
import AutoTips from '../../AutoTips';
import useFormatMessage from '../../GlobalContext/useFormatMessage';

export const FIX_LABEL = '__cascader_fix_label__';

export interface ColumnProps {
    prefixCls: string;
    multiple?: boolean;
    options: DefaultOptionType[];
    /** Current Column opened item key */
    activeValue?: React.Key;
    /** The value path before current column */
    prevValuePath: React.Key[];
    onToggleOpen: (open: boolean) => void;
    onSelect: (valuePath: SingleValueType, leaf: boolean) => void;
    onActive: (valuePath: SingleValueType) => void;
    checkedSet: Set<React.Key>;
    loadingKeys: React.Key[];
    isSelectable: (option: DefaultOptionType) => boolean;
    searchValue?: string;
    titleIndex?: number;
}

export default function Column({
    prefixCls,
    options,
    multiple,
    activeValue,
    prevValuePath,
    titleIndex,
    onToggleOpen,
    onSelect,
    onActive,
    checkedSet,
    loadingKeys,
    isSelectable,
    searchValue
}: ColumnProps) {
    const menuPrefixCls = `${prefixCls}-menu ${$prefixCls}-scrollbar-small`;
    const menuItemPrefixCls = `${prefixCls}-menu-item`;

    const {
        fieldNames,
        changeOnSelect,
        expandTrigger,
        expandIcon,
        loadingIcon,
        optionsTitle,
        dropdownMenuColumnStyle,
        menuMaxHight,
        menuWidth,
        loading
    } = React.useContext(CascaderContext);

    const hoverOpen = expandTrigger === 'hover';
    const intl = useFormatMessage('OptionList', localeJson);

    // ============================ Option ============================
    const optionInfoList = React.useMemo(
        () =>
            options.map(option => {
                const { disabled, disableCheckbox, disableTitle } = option;
                const label = option[FIX_LABEL] ?? option[fieldNames.label];
                const value = option[fieldNames.value];

                const isMergedLeaf = isLeaf(option, fieldNames);

                // Get real value of option. Search option is different way.
                const fullPath = [...prevValuePath, value];
                const fullPathKey = toPathKey(fullPath);

                const isLoading = loadingKeys.includes(fullPathKey);

                // >>>>> checked
                const checked = checkedSet.has(fullPathKey);

                return {
                    disabled,
                    disableTitle,
                    label,
                    value,
                    isLeaf: isMergedLeaf,
                    isLoading,
                    checked,
                    option,
                    disableCheckbox,
                    fullPath,
                    fullPathKey
                };
            }),
        [options, checkedSet, fieldNames, loadingKeys, prevValuePath]
    );

    const renderMenuTilte = () => {
        if (optionsTitle.length < 1 || !optionsTitle[titleIndex as number]) return null;
        return <span className="menu-title">{optionsTitle[titleIndex as number]}</span>;
    };

    // ============================ Render ============================
    return (
        <>
            <ul
                className={menuPrefixCls}
                role="menu"
                style={{ width: Number(menuWidth), maxHeight: menuMaxHight }}
            >
                {loading ? (
                    <div className={`${$prefixCls}-cascader-loading`}>
                        <span>加载中</span>
                        <LoadingOutlined className="loading-icon" />
                    </div>
                ) : (
                    <>
                        {renderMenuTilte()}
                        {optionInfoList.map(
                            ({
                                disabled,
                                label,
                                value,
                                disableTitle,
                                isLeaf: isMergedLeaf,
                                isLoading,
                                checked,
                                option,
                                fullPath,
                                fullPathKey,
                                disableCheckbox
                            }) => {
                                // >>>>> Open
                                const triggerOpenPath = () => {
                                    if (disabled || searchValue) {
                                        return;
                                    }
                                    const nextValueCells = [...fullPath];
                                    if (hoverOpen && isMergedLeaf) {
                                        nextValueCells.pop();
                                    }
                                    onActive(nextValueCells);
                                };

                                // >>>>> Selection
                                const triggerSelect = () => {
                                    if (isSelectable(option)) {
                                        onSelect(fullPath, isMergedLeaf);
                                    }
                                };

                                // >>>>> Title
                                let title: string = '';
                                if (typeof option.title === 'string') {
                                    title = option.title;
                                } else if (typeof label === 'string') {
                                    title = label;
                                }

                                const disabledTooltipTitle = () => {
                                    const svgObj = {
                                        marginRight: '4px',
                                        fontSize: '11px',
                                        color: 'inherit'
                                    };
                                    return (
                                        <span>
                                            <Forbid style={svgObj} />
                                            {disableTitle || intl({ id: 'disableTilte' })}
                                        </span>
                                    );
                                };

                                // >>>>> Render
                                return (
                                    <li
                                        key={fullPathKey}
                                        className={classNames(menuItemPrefixCls, {
                                            [`${menuItemPrefixCls}-expand`]: !isMergedLeaf,
                                            [`${menuItemPrefixCls}-active`]:
                                                activeValue === value || activeValue === fullPathKey,
                                            [`${menuItemPrefixCls}-disabled`]: disabled,
                                            [`${menuItemPrefixCls}-loading`]: isLoading
                                        })}
                                        style={dropdownMenuColumnStyle}
                                        role="menuitemcheckbox"
                                        aria-checked={checked}
                                        data-path-key={fullPathKey}
                                        onClick={() => {
                                            triggerOpenPath();
                                            if (disableCheckbox) {
                                                return;
                                            }
                                            if (!multiple || isMergedLeaf) {
                                                triggerSelect();
                                            }
                                        }}
                                        onDoubleClick={() => {
                                            if (changeOnSelect) {
                                                onToggleOpen(false);
                                            }
                                        }}
                                        onMouseEnter={() => {
                                            if (hoverOpen) {
                                                triggerOpenPath();
                                            }
                                        }}
                                        onMouseDown={e => {
                                            // Prevent selector from blurring
                                            e.preventDefault();
                                        }}
                                    >
                                        {disabled ? (
                                            <Tooltip
                                                arrow={false}
                                                placement={'topLeft'}
                                                title={disabledTooltipTitle()}
                                            >
                                                <div className={`${menuItemPrefixCls}-content`}>
                                                    <AutoTips>{label}</AutoTips>
                                                </div>
                                            </Tooltip>
                                        ) : (
                                            <div className={`${menuItemPrefixCls}-content`}>
                                                <AutoTips>{label}</AutoTips>
                                            </div>
                                        )}

                                        {!isLoading && expandIcon && !isMergedLeaf && (
                                            <div className={`${menuItemPrefixCls}-expand-icon`}>{expandIcon}</div>
                                        )}
                                        {isLoading && loadingIcon && (
                                            <div className={`${menuItemPrefixCls}-loading-icon`}>{loadingIcon}</div>
                                        )}
                                    </li>
                                );
                            }
                        )}
                    </>
                )}
            </ul>
        </>
    );
}
