import React, {useState, useEffect, useRef, LegacyRef, ReactNode, CSSProperties} from 'react';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import {Search} from '../Search';
import SearchIcon from '@para-ui/icons/Search';
import clsx from 'clsx';
import {useClick} from './useClick';
import AutoTips from '../AutoTips';
import Button from '../Button';
import Drag from '@para-ui/icons/Drag';
import Sortable from 'sortablejs';

interface IBox {
    title: string;
    data: ItemDataProps[];
    // 是否支持多选
    multiple: boolean;
    // 搜索句柄
    onSearch: (e: string, direction: 'left' | 'right') => void;
    // 右侧框内值修改后回调
    onchange: (e: any, bol: boolean, index: number, direction: 'left' | 'right', multiple: boolean) => void;
    // 移动触发句柄
    onMove: (direction: 'left' | 'right') => void;
    // 全选函数
    queryAll: (e: any, direction: any) => void;
    //反选函数
    inverse: (direction: any) => void;
    //穿梭方向
    direction: 'left' | 'right';
    //拖动动画
    fluctuationPosition?: number;
    fluctuationOrther?: number;
    //拖动后触发
    onEndSort?: (oldIndex: any, newIndex: any) => void;
    //右侧icon
    rightIcon?: (item: ItemDataProps) => ReactNode;
    //自定义样式
    style: CSSProperties | undefined;
    //自定义key
    customKey: string;
}

export interface ItemDataProps {
    /** 唯一值,用来过滤 */
    key?: string;
    /** 显示名 */
    name?: string;
    /** 描述 */
    description?: string;
    /** 是否选中 */
    checked?: boolean;
    /** 是否禁用 */
    disabled?: boolean;
    /** 是否隐藏 */
    hide?: boolean;
    // 选项颜色
    tagColor?: string;

    [name: string]: any;
}

export const Box = (props: IBox) => {
    const {
        title,
        data,
        onSearch,
        onchange,
        onMove,
        queryAll,
        inverse,
        direction,
        fluctuationPosition,
        fluctuationOrther,
        onEndSort,
        multiple,
        rightIcon,
        style,
        customKey
    } = props;
    const intl = useFormatMessage('Transfer', localeJson);
    const [checkCount, setCheckCount] = useState<number[]>([]);
    const [disabledCount, setDisabledCount] = useState(0);
    const [hideCount, setHideCount] = useState(0);
    const ref = useRef();

    useEffect(() => {
        const arr: number[] = [];
        let count = 0;
        let hideCount = 0;
        data.forEach((item, index) => {
            if (item.checked && !item.hide) {
                arr.push(index);
            }
            if (item.disabled || item.hide) {
                count++;
            }
            if (item.hide) {
                hideCount++;
            }
        });
        setDisabledCount(count);
        setHideCount(hideCount);
        setCheckCount(arr);
    }, [data]);

    useEffect(() => {
        if (direction == 'right') {
            new Sortable(ref.current as unknown as HTMLElement, {
                animation: 180,
                ghostClass: 'blue-background-class',
                dragClass: 'drag-item',
                easing: 'step-start',
                onEnd: evt => {
                    onEndSort?.(evt.oldIndex, evt.newIndex);
                }
            });
        }
    }, []);

    const handler = useClick(
        (e: Event, index: number, item: ItemDataProps) => {
            if (item.disabled) return;
            onchange(e, !item.checked, index, direction, multiple);
        },
        (e: Event, index: number, item: ItemDataProps) => {
            if (item?.disabled) return;
            onchange(e, true, index, direction, false);
            onMove(direction === 'right' ? 'left' : 'right');
        }
    );

    const itemStyle = (data: ItemDataProps) => {
        const stlye: React.CSSProperties = {};
        if (data?.tagColor) {
            stlye.borderLeft = `4px solid ${data.tagColor}`;
        }
        if (data?.hide) {
            stlye.display = 'none';
        }
        return stlye;
    };

    return (
        <div
            className="box"
            style={style}
        >
            <div className="box-header">{title}</div>
            <Search
                btnType="inside"
                placeholder={intl({id: 'searchPlaceholder'})} // 请输入搜索内容
                showBtn={false}
                rightIcon={<SearchIcon />}
                rightIconExist={true}
                onChange={(val: string) => {
                    onSearch(val, direction);
                }}
                onClickRightIcon={(val: string) => {
                    onSearch(val, direction);
                }}
                onEnter={event => {
                    const val = (event.target as HTMLInputElement)?.value || '';
                    onSearch(val, direction);
                }}
                allowClear={true}
            />
            <div
                className="context"
                ref={ref as unknown as LegacyRef<HTMLDivElement> | undefined}
            >
                {data.map((item: ItemDataProps, index: number) => {
                    return (
                        <div
                            className={clsx(
                                'item',
                                item?.tagColor && 'item-border',
                                item?.disabled && 'item-disabled',
                                item?.checked && 'item-checked',
                                fluctuationPosition === index && 'item-fluctuation',
                                fluctuationOrther === index && 'item-fluctuationOrther'
                            )}
                            style={itemStyle(item)}
                            key={item[item[customKey]] || item.name}
                            onClick={e => {
                                handler(e, index, item);
                            }}
                        >
                            <div className={`item-label`}>
                                <AutoTips>{item?.name || item[item[customKey]]}</AutoTips>
                            </div>
                            {rightIcon ? <div className="right-icon">{rightIcon(item)}</div> : null}
                            {direction === 'right' ? (
                                <div className="handle">
                                    {rightIcon ? <span className="handle-line"></span> : null}
                                    <Drag size="medium" />
                                </div>
                            ) : null}
                        </div>
                    );
                })}
            </div>
            {multiple && (
                <div className="footer">
                    <div>
                        <Button
                            variant="text"
                            className={`${
                                data.length - disabledCount === 0 ? 'btn-off' : ''
                            }`}
                            disabled={data.length - disabledCount === 0}
                            onClick={() => {
                                queryAll(checkCount.length !== data.length - disabledCount, direction);
                            }}
                        >
                            {/*全选*/}
                            {intl({id: 'allCheck'})}
                        </Button>
                        <Button
                            variant="text"
                            className={`${
                                checkCount.length === 0 || checkCount.length === data.length - disabledCount
                                    ? 'btn-off'
                                    : ''
                            }`}
                            disabled={checkCount.length === 0 || checkCount.length === data.length - disabledCount}
                            onClick={() => {
                                inverse(direction);
                            }}
                        >
                            {/*反选*/}
                            {intl({id: 'inVertCheck'})}
                        </Button>
                    </div>

                    <div className="count">
                        {checkCount.length}/{data.length - hideCount}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Box;
export const Sortablejs = Sortable;
