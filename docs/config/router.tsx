// 异步路由数据

import { FunctionComponent, lazy } from 'react';

export interface RouterConfig {
    label: string;
    type: 'router' | 'iframe' | 'snack' | 'snackPage' | 'redirect' | 'level';
    path: string; // 通用 路由Hash
    url?: string; // iframe | iframe | snackPage 模式
    component?: FunctionComponent; // router | redirect 模式 两种模式实现方式相同，为了渲染菜单过滤重定向
    snackType?: string; // snack分类
    author?: string; // 开发者
    newCom?: boolean; //新组件
}

export const router = async (): Promise<Array<RouterConfig>> => {
    return [
        { label: '主页', type: 'router', path: '/home', component: lazy(() => import('../view/home')) },
        {
            label: '图标库',
            type: 'router',
            path: '/icons',
            component: lazy(() => import('../view/icons')),
            author: '林海东'
        },
        // 通用
        { label: '通用', type: 'level', path: '/currency' },
        {
            label: 'Button 按钮',
            type: 'router',
            path: '/currency/button',
            component: lazy(() => import('../view/button')),
            author: '周瑞豪'
        },
        {
            label: 'ButtonGroup 按钮组',
            type: 'router',
            path: '/currency/buttonGroup',
            component: lazy(() => import('../view/buttonGroup')),
            author: '周瑞豪'
        },
        {
            label: 'ToggleButton 切换按钮',
            type: 'router',
            path: '/currency/toggleButton',
            component: lazy(() => import('../view/toggleButton')),
            author: '周瑞豪'
        },
        {
            label: 'Container 容器',
            type: 'router',
            path: '/currency/container',
            component: lazy(() => import('../view/container')),
            author: '李思情'
        },
        {
            label: 'Loading 加载',
            type: 'router',
            path: '/currency/loading',
            component: lazy(() => import('../view/loading')),
            author: '林海东'
        },
        {
            label: '滚动条',
            type: 'router',
            path: '/currency/scrollBar',
            component: lazy(() => import('../view/scrollBar')),
            author: '林海东'
        },
        // 导航
        { label: '导航', type: 'level', path: '/nav' },
        {
            label: 'Stepper 步骤条',
            type: 'router',
            path: '/nav/stepper',
            component: lazy(() => import('../view/stepper')),
            author: '何男杰'
        },
        {
            label: 'Menu 侧导航',
            type: 'router',
            path: '/nav/menu',
            component: lazy(() => import('../view/menu')),
            author: '林海东'
        },
        {
            label: 'PageHeader 页头',
            type: 'router',
            path: '/nav/pageHeader',
            component: lazy(() => import('../view/pageHeader')),
            author: '林海东'
        },
        {
            label: 'Pagination 分页',
            type: 'router',
            path: '/nav/pagination',
            component: lazy(() => import('../view/pagination')),
            author: '林海东'
        },
        {
            label: 'Breadcrumbs 面包屑',
            type: 'router',
            path: '/nav/breadcrumbs',
            component: lazy(() => import('../view/breadcrumbs')),
            author: '林海东'
        },
        // 数据录入
        { label: '数据录入', type: 'level', path: '/dataEntry' },
        {
            label: 'FieldForm 表单',
            type: 'router',
            path: '/dataEntry/fieldForm',
            component: lazy(() => import('../view/fieldForm')),
            author: '姚雪'
        },
        {
            label: 'Form 表单',
            type: 'router',
            path: '/dataEntry/form',
            component: lazy(() => import('../view/form')),
            author: '何男杰'
        },
        {
            label: 'TextField 输入框',
            type: 'router',
            path: '/dataEntry/textField',
            component: lazy(() => import('../view/textField')),
            author: '林海东'
        },
        {
            label: 'InputCode 验证码',
            type: 'router',
            path: '/dataEntry/inputCode',
            component: lazy(() => import('../view/inputCode')),
            author: '林海东',
            newCom: true
        },
        {
            label: 'TextEditor 富文本编辑器',
            type: 'router',
            path: '/dataEntry/textEditor',
            component: lazy(() => import('../view/textEditor')),
            author: '何男杰'
        },
        {
            label: 'Select 下拉框',
            type: 'router',
            path: '/dataEntry/select',
            component: lazy(() => import('../view/select')),
            author: '林海东'
        },
        {
            label: 'Selector 选择器',
            type: 'router',
            path: '/dataEntry/selector',
            component: lazy(() => import('../view/selector')),
            author: '林海东'
        },
        {
            label: 'SelectorPicker 下拉选择器',
            type: 'router',
            path: '/dataEntry/selectorPicker',
            component: lazy(() => import('../view/selectorPicker')),
            author: '林海东'
        },
        {
            label: 'SelectInput 下拉输入',
            type: 'router',
            path: '/dataEntry/selectInput',
            component: lazy(() => import('../view/selectInput')),
            author: '林海东'
        },
        {
            label: 'Radio 单选框',
            type: 'router',
            path: '/dataEntry/radio',
            component: lazy(() => import('../view/radio')),
            author: '林海东'
        },
        {
            label: 'Checkbox 多选框',
            type: 'router',
            path: '/dataEntry/checkbox',
            component: lazy(() => import('../view/checkbox')),
            author: '林海东'
        },
        {
            label: 'InputNumber 数字输入框',
            type: 'router',
            path: '/dataEntry/inputNumber',
            component: lazy(() => import('../view/inputNumber')),
            author: '林海东'
        },
        {
            label: 'RangeInput 范围输入框',
            type: 'router',
            path: '/dataEntry/rangeInput',
            component: lazy(() => import('../view/rangeInput')),
            author: '林海东',
            newCom: true
        },
        {
            label: 'InputLang 国际化输入框',
            type: 'router',
            path: '/dataEntry/inputLang',
            component: lazy(() => import('../view/inputLang')),
            author: '林海东'
        },
        /*{
            label: 'MultiBox 多值框',
            type: 'router',
            path: '/dataEntry/multiBox',
            component: lazy(() => import('../view/multiBox')),
            author: '林海东'
        },*/
        {
            label: 'DynamicMultiBox 多值框',
            type: 'router',
            path: '/dataEntry/dynamicMultiBox',
            component: lazy(() => import('../view/dynamicMultiBox')),
            author: '林海东'
        },
        /*{
            label: 'SingleBox 单值框',
            type: 'router',
            path: '/dataEntry/singleBox',
            component: lazy(() => import('../view/singleBox')),
            author: '林海东'
        },*/
        {
            label: 'DatePicker 日期选择框',
            type: 'router',
            path: '/dataEntry/datePicker',
            component: lazy(() => import('../view/datePicker')),
            author: '周瑞豪'
        },
        {
            label: 'TimePicker 时间选择框',
            type: 'router',
            path: '/dataEntry/timePicker',
            component: lazy(() => import('../view/timePicker')),
            author: '周瑞豪'
        },
        {
            label: 'ComboSelect 组合选择器',
            type: 'router',
            path: '/dataEntry/comboSelect',
            component: lazy(() => import('../view/comboSelect')),
            author: '周瑞豪'
        },
        {
            label: 'Transfer 穿梭框',
            type: 'router',
            path: '/dataEntry/transfer',
            component: lazy(() => import('../view/transfer')),
            author: '何男杰'
        },
        {
            label: 'Cascader 级联选择',
            type: 'router',
            path: '/dataEntry/cascader',
            component: lazy(() => import('../view/cascader')),
            author: '何男杰'
        },
        {
            label: 'Switch 开关',
            type: 'router',
            path: '/dataEntry/switch',
            component: lazy(() => import('../view/switch')),
            author: '何男杰'
        },
        {
            label: 'Slider 滑动输入条',
            type: 'router',
            path: '/dataEntry/slider',
            component: lazy(() => import('../view/slider')),
            author: '李思情'
        },
        {
            label: 'Upload 上传',
            type: 'router',
            path: '/dataEntry/upload',
            component: lazy(() => import('../view/upload')),
            author: '李思情'
        },
        {
            label: 'ColorPicker 颜色选择器',
            type: 'router',
            path: '/dataEntry/colorPicker',
            component: lazy(() => import('../view/colorPicker')),
            author: '周瑞豪'
        },
        {
            label: 'Search 搜索框',
            type: 'router',
            path: '/dataEntry/search',
            component: lazy(() => import('../view/search')),
            author: '林海东'
        },

        // 数据展示
        { label: '数据展示', type: 'level', path: '/dataDisplay' },
        {
            label: 'Table 表格',
            type: 'router',
            path: '/dataDisplay/table',
            component: lazy(() => import('../view/table')),
            author: '林海东'
        },
        {
            label: 'OperateBtn 操作按钮',
            type: 'router',
            path: '/dataDisplay/operateBtn',
            component: lazy(() => import('../view/operateBtn')),
            author: '林海东'
        },
        {
            label: 'Card 卡片',
            type: 'router',
            path: '/dataDisplay/card',
            component: lazy(() => import('../view/card')),
            author: '林海东',
            newCom: true
        },
        {
            label: 'Tree 树形控件',
            type: 'router',
            path: '/dataDisplay/tree',
            component: lazy(() => import('../view/tree')),
            author: '何男杰'
        },
        {
            label: 'Tabs 标签页',
            type: 'router',
            path: '/dataDisplay/tabs',
            component: lazy(() => import('../view/tabs')),
            author: '王聪'
        },
        {
            label: 'Tag 标签',
            type: 'router',
            path: '/dataDisplay/tag',
            component: lazy(() => import('../view/tag')),
            author: '何男杰'
        },
        {
            label: 'Carousel 走马灯',
            type: 'router',
            path: '/dataDisplay/carousel',
            component: lazy(() => import('../view/carousel')),
            author: '周瑞豪'
        },
        {
            label: 'Collapse 折叠面板',
            type: 'router',
            path: '/dataDisplay/collapse',
            component: lazy(() => import('../view/collapse')),
            author: '林海东'
        },
        {
            label: 'CollapseBox 折叠容器',
            type: 'router',
            path: '/dataDisplay/collapseBox',
            component: lazy(() => import('../view/collapseBox')),
            author: '林海东'
        },
        {
            label: 'CollapseLayout 分栏收缩容器',
            type: 'router',
            path: '/dataDisplay/collapseLayout',
            component: lazy(() => import('../view/collapseLayout')),
            author: '林海东'
        },
        {
            label: 'ToolTip 文字提示',
            type: 'router',
            path: '/dataDisplay/toolTip',
            component: lazy(() => import('../view/toolTip')),
            author: '王聪'
        },
        {
            label: 'TimeLine 时间轴',
            type: 'router',
            path: '/dataDisplay/timeLine',
            component: lazy(() => import('../view/timeLine')),
            author: '何男杰'
        },
        {
            label: 'AutoTips 超出省略',
            type: 'router',
            path: '/dataDisplay/autoTips',
            component: lazy(() => import('../view/autoTips')),
            author: '林海东'
        },
        {
            label: 'AutoButton 自动按钮',
            type: 'router',
            path: '/dataDisplay/autoButton',
            component: lazy(() => import('../view/autoButton')),
            author: '林海东',
            newCom: true
        },
        /*{
            label: 'AutoBox 超出自适应盒子',
            type: 'router',
            path: '/dataDisplay/autoBox',
            component: lazy(() => import('../view/autoBox'))
        },*/
        {
            label: 'Popover 弹出框',
            type: 'router',
            path: '/dataDisplay/popover',
            component: lazy(() => import('../view/popover')),
            author: '李思情'
        },
        {
            label: 'popMenu 下拉级联菜单',
            type: 'router',
            path: '/dataDisplay/popMenu',
            component: lazy(() => import('../view/popMenu')),
            author: 'ygj',
            newCom: true
        },
        {
            label: 'Label 表单类标题',
            type: 'router',
            path: '/dataDisplay/label',
            component: lazy(() => import('../view/label')),
            author: '林海东'
        },
        {
            label: 'HelperText 表单组件错误提示',
            type: 'router',
            path: '/dataDisplay/helperText',
            component: lazy(() => import('../view/helperText')),
            author: '林海东'
        },
        {
            label: 'Empty 空状态',
            type: 'router',
            path: '/dataDisplay/empty',
            component: lazy(() => import('../view/empty')),
            author: '周瑞豪'
        },
        {
            label: 'Querying 查询中',
            type: 'router',
            path: '/dataDisplay/querying',
            component: lazy(() => import('../view/querying')),
            author: '周瑞豪'
        },
        {
            label: 'Badge 消息角标',
            type: 'router',
            path: '/dataDisplay/Badge',
            component: lazy(() => import('../view/badge')),
            author: '林海东',
            newCom: true
        },
        {
            label: 'Descriptions 描述文本+描述列表',
            type: 'router',
            path: '/dataDisplay/Descriptions',
            component: lazy(() => import('../view/descriptions')),
            author: '林海东',
            newCom: true
        },
        {
            label: 'SortBox 排序容器',
            type: 'router',
            path: '/dataDisplay/sortBox',
            component: lazy(() => import('../view/sortBox')),
            author: '林海东',
        },
        {
            label: 'Anchor 锚点',
            type: 'router',
            path: '/dataDisplay/Anchor',
            component: lazy(() => import('../view/anchor')),
            author: '周瑞豪',
            newCom: true
        },
        {
            label: 'AlignBox 对齐容器',
            type: 'router',
            path: '/dataDisplay/AlignBox',
            component: lazy(() => import('../view/alignBox')),
            author: '林海东',
            newCom: true
        },
        // 反馈
        { label: '反馈', type: 'level', path: '/feedback' },
        {
            label: 'Message 全局提示',
            type: 'router',
            path: '/feedback/message',
            component: lazy(() => import('../view/message')),
            author: '周瑞豪'
        },
        {
            label: 'Help 帮助提示',
            type: 'router',
            path: '/feedback/help',
            component: lazy(() => import('../view/help')),
            author: '周瑞豪'
        },
        {
            label: 'Drawer 抽屉',
            type: 'router',
            path: '/feedback/drawer',
            component: lazy(() => import('../view/drawer')),
            author: '王聪'
        },
        {
            label: 'Modal 对话框',
            type: 'router',
            path: '/feedback/modal',
            component: lazy(() => import('../view/modal')),
            author: '李思情'
        },
        {
            label: 'PopConfirm 气泡确认框',
            type: 'router',
            path: '/feedback/popConfirm',
            component: lazy(() => import('../view/popConfirm')),
            author: '王聪'
        },
        {
            label: 'Notification 通知提醒框',
            type: 'router',
            path: '/feedback/notification',
            component: lazy(() => import('../view/notification')),
            author: '周瑞豪'
        },
        {
            label: 'Progress 进度条',
            type: 'router',
            path: '/feedback/progress',
            component: lazy(() => import('../view/progress')),
            author: '李思情'
        },
        {
            label: 'Prompt 高亮提示',
            type: 'router',
            path: '/feedback/prompt',
            component: lazy(() => import('../view/prompt')),
            author: '周瑞豪'
        },
        // 场景组件
        { label: '场景', type: 'level', path: '/scene' },
        {
            label: 'DeskTop 应用管理',
            type: 'router',
            path: '/scene/deskTop',
            component: lazy(() => import('../view/deskTop')),
            author: '李思情'
        },
        {
            label: 'Title 标题',
            type: 'router',
            path: '/scene/title',
            component: lazy(() => import('../view/title')),
            author: '何男杰'
        },
        {
            label: 'Status 状态',
            type: 'router',
            path: '/scene/status',
            component: lazy(() => import('../view/status')),
            author: '何男杰'
        },
        {
            label: 'PasswordRules 密码规则',
            type: 'router',
            path: '/scene/passwordRules',
            component: lazy(() => import('../view/passwordRules')),
            author: '林海东'
        },
        {
            label: 'DragVerify 滑块校验',
            type: 'router',
            path: '/scene/dragVerify',
            component: lazy(() => import('../view/dragVerify')),
            author: '林海东'
        },
        {
            label: 'CopyText 复制文本',
            type: 'router',
            path: '/scene/copyText',
            component: lazy(() => import('../view/copyText')),
            author: '林海东'
        },
        {
            label: 'QuickReply 快捷回复',
            type: 'router',
            path: '/scene/quickReply',
            component: lazy(() => import('../view/quickReply')),
            author: '林海东',
            newCom: true
        },
        {
            label: 'CycleSelector 周期选择器',
            type: 'router',
            path: '/scene/cycleSelector',
            component: lazy(() => import('../view/cycleSelector')),
            author: '林海东',
            newCom: true
        },
        {
            label: 'CodeEditor 代码编辑器',
            type: 'router',
            path: '/scene/codeEditor',
            component: lazy(() => import('../view/codeEditor')),
            author: '林海东',
            newCom: true
        },
        {
            label: 'Result 结果',
            type: 'router',
            path: '/scene/result',
            component: lazy(() => import('../view/result')),
            author: '林海东',
            newCom: true
        },
        // 其它
        // {label: '其它', type: 'level', path: '/other',},
        { label: '国际化', type: 'router', path: '/locale', component: lazy(() => import('../view/locale')) },
        // 设计
        { label: '设计', type: 'level', path: '/design' },
        {
            label: '色卡',
            type: 'router',
            path: '/design/colors',
            component: lazy(() => import('../view/design/colors')),
            author: '李思情',
            newCom: true
        },
        {
            label: 'ContentBox 内容容器',
            type: 'router',
            path: '/scene/contentBox',
            component: lazy(() => import('../view/contentBox')),
            author: 'ygj',
            newCom: true
        },
        {
            label: '更新日志',
            type: 'router',
            path: '/changelog',
            component: lazy(() => import('../view/changeLog')),
            author: '王聪'
        },
        {
            label: 'Argv 环境变量',
            type: 'router',
            path: '/scene/argv',
            component: lazy(() => import('../view/argv')),
            author: '周瑞豪',
            newCom: true
        }
    ];
};

export default router;
