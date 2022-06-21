/**
 * @author Hanz
 * @date 2021/8/30 下午2:31
 * @description 接口
 */
import React from 'react';
import {TableProps as ITableProps} from '../../Table/interface';
import {TreeProps, TreeNodeProps} from '../../Tree/interface';
import {TabsProps} from '../../Tabs1';

type TableProps = ITableProps & {
    /** 表格参数 */
    params?: Object;
    /** 表格替换字段*/
    replaceFields?: {
        key?: string;
        title?: string;
    };
};

export interface TabsList {
    /** 唯一key ,与TabsPanel一致 */
    value?: string;
    /** tab 显示名 */
    label?: string;
    /** 选中当前tab*/
    selected?: boolean;

    [key: string]: any;
}

export interface TabsPanel {
    /** 唯一key ,与TabsList 一致 */
    value?: string;
    /** 组件类型 */
    mode?: 'tree' | 'table' | 'customize';
    /** mode: table 表格属性 */
    tableProps?: TableProps;
    /** mode: tree 树属性 */
    treeProps?: TreeProps;
    /** mode: customize 自定义组件 */
    customizeComponent?: React.ReactNode;
    /** mode: customize 通过回调渲染自定义组件 */
    customizeRender?: (value: SelectedOption[]) => React.ReactNode;
}

interface TagFields {
    /** 唯一key , 与TabsList一致  */
    [value: string]: {
        /** tag key */
        key: string;
        /** tag title */
        title: string;
    }
}

//选中数据
export type SelectedOption = { key: string, label: string, tabKey: string };
export type KeysMap = { [index: string]: string[] };
export type {TreeNodeProps};

//tabs 组合选择器属性
export interface TabsComboSelectProps {
    /**占位符*/
    placeholder?: string; //placeholder
    /**search 占位符*/
    searchPlaceholder?: string;
    /**最大显示数*/
    maxCount?: number; //最大显示tag数量
    /**禁用选择器*/
    disabled?: boolean; //禁用
    /** 支持清除 */
    allowClear?: boolean;
    /**cls*/
    className?: string; //class
    /**弹出层className*/
    popoverClassName?: string; //popover class
    /**大小*/
    size?: 'large' | 'medium' | 'small'; //大小
    /**选择器footer actions*/
    popoverActions?: React.ReactNode; //popover 确定和取消
    /**是否显示footer actions*/
    showPopoverActions?: boolean; //是否显示actions
    /**是否默认打开*/
    defaultOpen?: boolean; //默认打开
    /**默认值*/
    defaultValue?: SelectedOption[]; //默认值
    /**当前选中值*/
    value?: SelectedOption[]; //选中值
    /**位置*/
    anchorOrigin?: 'lt' | 'lc' | 'lb' | 'ct' | 'cc' | 'cb' | 'rt' | 'rc' | 'rb', //anchor origin
    /**搜索回调*/
    onSearch?: (searchValue: { tabKey: string, searchKey: string | null }) => void; //搜索事件
    /**footer actions 取消回调*/
    onCancel?: () => void; //actions cancel
    /**footer actions 确定回调*/
    onOk?: (options: SelectedOption[]) => void; //actions ok
    /** 关闭选择器回调 */
    onClose?: () => void; //关闭选择器
    /**value发生变化时回调*/
    onChange?: (options: SelectedOption[], originData?: any) => void; //value onchange 事件
    /**table组件属性*/
    TableProps?: Omit<TableProps, 'check' | 'radio' | 'rowKey' | 'setCheck' | 'setRadio' | 'checkDefaultValue' | 'radioDefaultValue' | 'autoSize' | 'search' | 'paramsCallback'>; //table属性
    /**tree组件属性*/
    TreeProps?: Omit<TreeProps, 'checkable' | 'radioable' | 'selectable' | 'checkedKeys' | 'onCheck' | 'onSelect' | 'paramsCallback' | 'params'>; //tree属性
    /**单选或多选*/
    checkable?: boolean; //单选、多选
    /**是否显示搜索*/
    showSearch?: boolean; // 显示搜索
    /**错误状态*/
    error?: boolean;
    /**辅助文本*/
    helperText?: string;
    /**参数处理回调*/
    paramsCallback?: (params: any) => any;
    /** 搜索参数 */
    searchParams?: { tabKey: string, searchKey: string | null };
    /** tabs列表 */
    tabsList: TabsList[];
    /** tabs 面板 */
    tabsPanel: TabsPanel[];
    /** tag 显示字段*/
    tagFields: TagFields;
    /** 路径字段 */
    fullPathKey?: string;
    /** 自定义路径节点 */
    fullPathRender?: (node: TreeNodeProps) => React.ReactNode;
    /** 路径节点 */
    fullPathNode?: React.ReactNode;
    /** tabs change回调 */
    onTabsChange?: TabsProps['onChange'];
    /** 自动计算下拉框宽度 */
    autoWidth?: boolean;
    /** 自定义渲染tag */
    tagRender?: (option: SelectedOption) => React.ReactNode;
    /** tag 点击回调 */
    onTagClick?: (option: SelectedOption, originData: any) => void;
}
