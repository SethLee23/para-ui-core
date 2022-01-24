/**
 * @author Hanz
 * @date 2022/1/12 下午1:16
 * @description tag group
 */
import React, {FunctionComponent, useEffect, useRef, useState} from "react";
import Tag, {TagProps} from "./index";
import clsx from "clsx";
import Plus from "@para-ui/icons/Plus";
import './index.scss';

//tag item
interface TagItem extends Omit<TagProps, 'visible' | 'size' | 'bordered'> {
    /**
     * label
     */
    label: string;
    /**
     * value
     */
    value: string;
}

//tagGroup属性
export interface TagGroupProps {
    /**
     * cls
     */
    className?: string;
    /**
     * 大小
     */
    size?: 'small' | 'large';
    /**
     * 显示边框
     */
    bordered?: boolean;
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
    }
    /**
     * 组数据源
     */
    data?: TagItem[];
    /**
     * onchange
     * @param tagData
     * @param value
     */
    onChange?: (tagData: TagItem[], value: string[]) => void;
}

//tag group
const TagGroup: FunctionComponent<TagGroupProps> = (props) => {
    const {className, size = 'small', bordered = false, increased = false, increasedTag, onChange} = props;
    const [inData, setInData] = useState<TagItem[]>([]); //数据源
    const [inputValue, setInputValue] = useState<string>(''); //input value
    const [inputVisible, setInputVisible] = useState<boolean>(false); //input visible
    const inputRef = useRef<HTMLInputElement>(); //input ref

    useEffect(() => {
        if (props.data)
            setInData([...props.data]);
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

    //input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    //input confirm
    const handleInputConfirm = () => {
        let val: string = inputValue.trim();
        if (val !== '') {
            inData.push({value: val, label: val, closable: true});
            setInData([...inData]);
            onChange?.(inData, getTagGroupVal(inData));
        }
        setInputValue('');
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
        let idx: number = inData.findIndex((_: TagItem) => _.value === item.value);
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
                    {...item}
                    size={size}
                    bordered={bordered}
                    visible
                    onClose={handleClose(item)}>
                    {item.label}
                </Tag>
            );
        });
    };

    //动态增加tag
    const renderNewInput = () => {
        if (inputVisible) {
            let inputCls = clsx('paraui-tag-group-input', {
                'paraui-tag-group-input-large': size === 'large'
            });
            return (
                <input type="text"
                       ref={inputRef as any}
                       className={inputCls}
                       value={inputValue}
                       onChange={handleInputChange}
                       onBlur={handleInputConfirm}
                       onKeyDown={handleInputEnter}
                />
            );
        }
        let icon: React.ReactNode = <Plus/>;
        let text: string = 'New Tag';
        if (increasedTag) {
            icon = increasedTag.icon || <Plus/>;
            text = increasedTag.text ?? 'New Tag';
        }
        let newCls = clsx('paraui-tag-group-new', {
            'paraui-tag-group-new-icon': !text
        });
        return (
            <Tag
                className={newCls}
                size={size}
                bordered={bordered}
                icon={icon}
                onClick={showInput}
            >
                {text}
            </Tag>
        );
    };

    return (
        <div className={clsx('paraui-tag-group', className)}>
            {renderTagGroup()}
            {increased && renderNewInput()}
        </div>
    );
};

export default TagGroup;
