/**
 * @author Hanz
 * @date 2022/1/12 下午1:16
 * @description tag group
 */
import React, { FunctionComponent, useEffect, useRef, useState } from 'react';
import Tag, { TagProps } from './index';
import clsx from 'clsx';
import Plus from '@para-ui/icons/Plus';
import { $prefixCls } from '../GlobalContext/constant';
import useGlobalProps from "../Hooks/useGlobalProps";
import './index.scss';

//tag item
interface TagItem extends Omit<TagProps, 'visible' | 'size'> {
    /**
     * label
     */
    label: string;
    /**
     * value
     */
    value: string;
}

//tag item
type Item = string | number;

//tagGroup属性
export interface TagGroupProps {
    /**
     * cls
     */
    className?: string;
    /**
     * 添加输入框的样式
     */
    inputClassName?: string;
    /**
     * 添加输入框的宽度
     */
    inputWidth?: number;
    /**
     * 样式
     */
    style?: React.CSSProperties;
    /**
     * 大小
     */
    size?: 'small' | 'large';
    /**
     * input 默认值
     */
    defaultInputValue?: string;
    /**
     * 动态添加
     */
    increased?: boolean;
    /**
     * 动态添加按钮 increased 为true 有效
     */
    increasedTag?: {
        /** 图标 */
        icon?: React.ReactNode;
        /** 文字 */
        text?: string;
    };
    /**
     * 组数据源
     */
    data?: TagItem[] | Item[];
    /** 下边距 默认8px */
    marginBottom?: string;
    /** 右边距 默认8px */
    marginRight?: string;
    /**
     * onchange
     * @param tagData
     * @param value
     */
    onChange?: (tagData: TagItem[], value: string[]) => void;
}

//tag group
const TagGroup: FunctionComponent<TagGroupProps> = props => {
    const {
        className,
        size = 'large',
        style,
        defaultInputValue,
        increased = false,
        increasedTag,
        inputClassName,
        inputWidth,
        marginBottom= '8px' ,
        marginRight= '8px',
        onChange
    } =  useGlobalProps<TagGroupProps>(props, 'TagGroup');
    const [inData, setInData] = useState<TagItem[]>([]); //数据源
    const [inputValue, setInputValue] = useState<string>(defaultInputValue ?? ''); //input value
    const [inputVisible, setInputVisible] = useState<boolean>(false); //input visible
    const inputRef = useRef<HTMLInputElement>(); //input ref
    const [increasedInputWidth, setIncreasedInputWidth] = useState<number>(); //添加标签的最小宽

    useEffect(() => {
        if (props.data) {
            let tArr: any[] = props.data;
            //Item[]
            const unObjType: boolean = tArr.some((v: TagItem | Item) => ['string', 'number'].includes(typeof v));
            if (unObjType) {
                tArr = tArr.map((_: TagItem | Item) => ({ value: _, label: _ }));
            }
            setInData([...tArr]);
        }
    }, [props.data]);

    //tag value
    const getTagGroupVal = (data: TagItem[]) => {
        return data.map((_: TagItem) => _.value);
    };

    //show input
    const showInput = () => {
        setInputVisible(true);
        setTimeout(() => {
            inputRef.current?.focus();
        });
    };

    const handleTagEdit = (value: string, idx: number) => {
        inData[idx].value = value;
        setInData([...inData]);
        onChange?.(inData, getTagGroupVal(inData));
    };

    //input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    //input confirm
    const handleInputConfirm = () => {
        const val: string = inputValue.trim();
        if (val !== '') {
            inData.push({ value: val, label: val, closable: true });
            setInData([...inData]);
            onChange?.(inData, getTagGroupVal(inData));
        }
        setInputValue(defaultInputValue ?? '');
        setInputVisible(false);
    };

    //input enter
    const handleInputEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.keyCode === 13 || e.which === 13) {
            handleInputConfirm();
        }
    };

    //handle close
    const handleClose = (item: TagItem) => (e: React.MouseEvent) => {
        const idx: number = inData.findIndex((_: TagItem) => _.value === item.value);
        if (idx > -1) {
            inData.splice(idx, 1);
            setInData([...inData]);
        }
        if (item.onClose) item.onClose(e);
        onChange?.(inData, getTagGroupVal(inData));
    };

    //渲染Tag组
    const renderTagGroup = () => {
        if (!inData?.length) return null;
        return inData.map((item: TagItem, idx: number) => {
            return (
                <Tag
                    key={idx}
                    marginBottom={marginBottom}
                    marginRight={marginRight}
                    {...item}
                    size={size}
                    visible
                    tagChange={value => handleTagEdit(value, idx)}
                    onClose={handleClose(item)}
                >
                    {item.label}
                </Tag>
            );
        });
    };

    //动态增加tag
    const renderNewInput = () => {
        if (inputVisible) {
            const inputCls = clsx(
                'tag-group-input',
                {
                    'tag-group-input-large': size === 'large'
                },
                inputClassName
            );
            return (
                <input
                    style={{ width: inputWidth || increasedInputWidth, minWidth: increasedInputWidth }}
                    type="text"
                    ref={inputRef as any}
                    className={inputCls}
                    value={inputValue}
                    onChange={handleInputChange}
                    onBlur={handleInputConfirm}
                    onKeyDown={handleInputEnter}
                />
            );
        }
        let icon: React.ReactNode = <Plus />;
        let text: string = 'New Tag';
        if (increasedTag) {
            icon = increasedTag.icon || <Plus />;
            text = increasedTag.text ?? 'New Tag';
        }
        const newCls = clsx(
            'tag-group-new',
            {
                'tag-group-new-icon': !text
            },
            'tag-group-add-btn'
        );
        return (
            <Tag
                getWidth={width => setIncreasedInputWidth(width)}
                className={newCls}
                size={size}
                icon={icon}
                onClick={showInput}
                marginBottom={marginBottom}
            >
                {text}
            </Tag>
        );
    };

    return (
        <div
            className={clsx(`${$prefixCls}-tag-group`, className)}
            style={style}
        >
            {renderTagGroup()}
            {increased && renderNewInput()}
        </div>
    );
};

export default TagGroup;
