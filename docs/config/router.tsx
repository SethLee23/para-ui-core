// 异步路由数据

import {FunctionComponent, lazy} from "react";

export interface RouterConfig {
    label: string,
    type: 'router' | 'iframe' | 'snack' | 'snackPage' | 'redirect' | 'level'
    path: string // 通用 路由Hash
    url?: string // iframe | iframe | snackPage 模式
    component?: FunctionComponent // router | redirect 模式 两种模式实现方式相同，为了渲染菜单过滤重定向
    snackType?: string // snack分类
}

export const router = async (): Promise<Array<RouterConfig>> => {
    return [
        {label: '主页', type: 'router', path: '/home', component: lazy(() => import('../view/home'))},
        {label: '图标库', type: 'router', path: '/icons', component: lazy(() => import('../view/icons'))},
        // 通用
        {label: '通用', type: 'level', path: '/currency'},
        {label: 'Button 按钮', type: 'router', path: '/currency/button', component: lazy(() => import('../view/button'))},
        {
            label: 'ButtonGroup 按钮组',
            type: 'router',
            path: '/currency/buttonGroup',
            component: lazy(() => import('../view/buttonGroup'))
        },
        {
            label: 'ToggleButton 切换按钮',
            type: 'router',
            path: '/currency/toggleButton',
            component: lazy(() => import('../view/toggleButton'))
        },
        {label: 'Container 容器', type: 'router', path: '/currency/container', component: lazy(() => import('../view/container'))},

        // 导航
        {label: '导航', type: 'level', path: '/nav',},
        {label: 'Stepper 步骤条', type: 'router', path: '/nav/stepper', component: lazy(() => import('../view/stepper'))},
        {label: 'Menu 菜单', type: 'router', path: '/nav/menu', component: lazy(() => import('../view/menu'))},
        {label: 'PageHeader 页头', type: 'router', path: '/nav/pageHeader', component: lazy(() => import('../view/pageHeader'))},
        {label: 'Pagination 分页', type: 'router', path: '/nav/pagination', component: lazy(() => import('../view/pagination'))},
        {label: 'Breadcrumbs 面包屑', type: 'router', path: '/nav/breadcrumbs', component: lazy(() => import('../view/breadcrumbs'))},
        // 数据录入
        {label: '数据录入', type: 'level', path: '/dataEntry',},
        {
            label: 'Form 表单',
            type: 'router',
            path: '/dataEntry/form',
            component: lazy(() => import('../view/form'))
        },
        {
            label: 'TextField 输入框',
            type: 'router',
            path: '/dataEntry/textField',
            component: lazy(() => import('../view/textField'))
        },
        {
            label: 'TextEditor 富文本编辑器',
            type: 'router',
            path: '/dataEntry/textEditor',
            component: lazy(() => import('../view/textEditor'))
        },
        {label: 'Select 下拉框', type: 'router', path: '/dataEntry/select', component: lazy(() => import('../view/select'))},
        {label: 'Selector 选择器', type: 'router', path: '/dataEntry/selector', component: lazy(() => import('../view/selector'))},
        {label: 'SelectorPicker 下拉选择器', type: 'router', path: '/dataEntry/selectorPicker', component: lazy(() => import('../view/selectorPicker'))},
        {
            label: 'SelectInput 下拉输入',
            type: 'router',
            path: '/dataEntry/selectInput',
            component: lazy(() => import('../view/selectInput'))
        },
        {label: 'Radio 单选框', type: 'router', path: '/dataEntry/radio', component: lazy(() => import('../view/radio'))},
        {label: 'Checkbox 多选框', type: 'router', path: '/dataEntry/checkbox', component: lazy(() => import('../view/checkbox'))},
        {
            label: 'InputNumber 数字输入框',
            type: 'router',
            path: '/dataEntry/inputNumber',
            component: lazy(() => import('../view/inputNumber'))
        },
        {
            label: 'InputLang 国际化输入框',
            type: 'router',
            path: '/dataEntry/inputLang',
            component: lazy(() => import('../view/inputLang'))
        },
        {label: 'MultiBox 多值框', type: 'router', path: '/dataEntry/multiBox', component: lazy(() => import('../view/multiBox'))},
        {label: 'DynamicMultiBox 动态多值框', type: 'router', path: '/dataEntry/dynamicMultiBox', component: lazy(() => import('../view/dynamicMultiBox'))},
        {
            label: 'SingleBox 单值框',
            type: 'router',
            path: '/dataEntry/singleBox',
            component: lazy(() => import('../view/singleBox'))
        },
        {
            label: 'DatePicker 日期选择框',
            type: 'router',
            path: '/dataEntry/datePicker',
            component: lazy(() => import('../view/datePicker'))
        },
        {
            label: 'TimePicker 时间选择框',
            type: 'router',
            path: '/dataEntry/timePicker',
            component: lazy(() => import('../view/timePicker'))
        },
        {
            label: 'ComboSelect 组合选择器',
            type: 'router',
            path: '/dataEntry/comboSelect',
            component: lazy(() => import('../view/comboSelect'))
        },
        {
            label: 'Transfer 穿梭框',
            type: 'router',
            path: '/dataEntry/transfer',
            component: lazy(() => import('../view/transfer'))
        },
        {
            label: 'Cascader 级联选择器',
            type: 'router',
            path: '/dataEntry/cascader',
            component: lazy(() => import('../view/cascader'))
        },
        {label: 'Switch 开关', type: 'router', path: '/dataEntry/switch', component: lazy(() => import('../view/switch'))},
        {label: 'Slider 滑动输入条', type: 'router', path: '/dataEntry/slider', component: lazy(() => import('../view/slider'))},
        {label: 'Upload 上传', type: 'router', path: '/dataEntry/upload', component: lazy(() => import('../view/upload'))},
        {
            label: 'ColorPicker 颜色选择器',
            type: 'router',
            path: '/dataEntry/colorPicker',
            component: lazy(() => import('../view/colorPicker'))
        },
        {label: 'Search 搜索', type: 'router', path: '/dataEntry/search', component: lazy(() => import('../view/search'))},

        // 数据展示
        {label: '数据展示', type: 'level', path: '/dataDisplay',},
        {label: 'Table 表格', type: 'router', path: '/dataDisplay/table', component: lazy(() => import('../view/table'))},
        {label: 'OperateBtn 表格操作按钮', type: 'router', path: '/dataDisplay/operateBtn', component: lazy(() => import('../view/operateBtn'))},
        {label: 'Tree 树形控件', type: 'router', path: '/dataDisplay/tree', component: lazy(() => import('../view/tree'))},
        {label: 'Tabs 标签页', type: 'router', path: '/dataDisplay/tabs', component: lazy(() => import('../view/tabs'))},
        {label: 'Tag 标签', type: 'router', path: '/dataDisplay/tag', component: lazy(() => import('../view/tag'))},
        {
            label: 'Carousel 走马灯',
            type: 'router',
            path: '/dataDisplay/carousel',
            component: lazy(() => import('../view/carousel'))
        },
        {
            label: 'Collapse 折叠面板',
            type: 'router',
            path: '/dataDisplay/collapse',
            component: lazy(() => import('../view/collapse'))
        },
        {
            label: 'CollapseBox 折叠容器',
            type: 'router',
            path: '/dataDisplay/collapseBox',
            component: lazy(() => import('../view/collapseBox'))
        },
        {
            label: 'CollapseLayout 分栏收缩容器',
            type: 'router',
            path: '/dataDisplay/collapseLayout',
            component: lazy(() => import('../view/collapseLayout'))
        },
        {label: 'ToolTip 文字提示', type: 'router', path: '/dataDisplay/toolTip', component: lazy(() => import('../view/toolTip'))},
        {
            label: 'TimeLine 时间轴',
            type: 'router',
            path: '/dataDisplay/timeLine',
            component: lazy(() => import('../view/timeLine'))
        },
        {
            label: 'AutoTips 超出省略',
            type: 'router',
            path: '/dataDisplay/autoTips',
            component: lazy(() => import('../view/autoTips'))
        },
        /*{
            label: 'AutoBox 超出自适应盒子',
            type: 'router',
            path: '/dataDisplay/autoBox',
            component: lazy(() => import('../view/autoBox'))
        },*/
        {label: 'Popover 弹出框', type: 'router', path: '/dataDisplay/popover', component: lazy(() => import('../view/popover'))},
        {
            label: 'Label 表单组件标题',
            type: 'router',
            path: '/dataDisplay/label',
            component: lazy(() => import('../view/label'))
        },
        {
            label: 'HelperText 表单组件错误提示',
            type: 'router',
            path: '/dataDisplay/helperText',
            component: lazy(() => import('../view/helperText'))
        },
        {
            label: 'Empty 空状态',
            type: 'router',
            path: '/dataDisplay/empty',
            component: lazy(() => import('../view/empty'))
        },
        {
            label: 'Querying 查询中',
            type: 'router',
            path: '/dataDisplay/querying',
            component: lazy(() => import('../view/querying'))
        },
        // 反馈
        {label: '反馈', type: 'level', path: '/feedback',},
        {label: 'Message 全局提示', type: 'router', path: '/feedback/message', component: lazy(() => import('../view/message'))},
        {label: 'Help 帮助提示', type: 'router', path: '/feedback/help', component: lazy(() => import('../view/help'))},
        {label: 'Drawer 抽屉', type: 'router', path: '/feedback/drawer', component: lazy(() => import('../view/drawer'))},
        {label: 'Modal 对话框', type: 'router', path: '/feedback/modal', component: lazy(() => import('../view/modal'))},
        {
            label: 'PopConfirm 气泡确认框',
            type: 'router',
            path: '/feedback/popConfirm',
            component: lazy(() => import('../view/popConfirm'))
        },
        {
            label: 'Notification 通知提醒框',
            type: 'router',
            path: '/feedback/notification',
            component: lazy(() => import('../view/notification'))
        },
        {label: 'Progress 进度条', type: 'router', path: '/feedback/progress', component: lazy(() => import('../view/progress'))},
        // 场景组件
        {label: '场景', type: 'level', path: '/scene'},
        {label: 'DeskTop 文件夹功能', type: 'router', path: '/scene/deskTop', component: lazy(() => import('../view/deskTop'))},
        {label: 'Title 标题', type: 'router', path: '/scene/title', component: lazy(() => import('../view/title'))},
        {label: 'Status 状态', type: 'router', path: '/scene/status', component: lazy(() => import('../view/status'))},
        {label: 'PasswordRules 密码规则', type: 'router', path: '/scene/passwordRules', component: lazy(() => import('../view/passwordRules'))},
        {label: 'DragVerify 滑块校验', type: 'router', path: '/scene/dragVerify', component: lazy(() => import('../view/dragVerify'))},
        {label: 'CopyText 复制文本', type: 'router', path: '/scene/copyText', component: lazy(() => import('../view/copyText'))},
        // 其它
        {label: '其它', type: 'level', path: '/other',},
        {label: 'Loading 加载', type: 'router', path: '/other/loading', component: lazy(() => import('../view/loading'))},
        {label: '国际化', type: 'router', path: '/locale', component: lazy(() => import('../view/locale'))},
    ];
}

export default router;
