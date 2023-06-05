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
        {label: '按钮', type: 'router', path: '/currency/button', component: lazy(() => import('../view/button'))},
        {
            label: '按钮组',
            type: 'router',
            path: '/currency/buttonGroup',
            component: lazy(() => import('../view/buttonGroup'))
        },
        {
            label: '切换按钮',
            type: 'router',
            path: '/currency/toggleButton',
            component: lazy(() => import('../view/toggleButton'))
        },
        {label: '容器', type: 'router', path: '/currency/container', component: lazy(() => import('../view/container'))},

        // 导航
        {label: '导航', type: 'level', path: '/nav',},
        {label: '步骤条', type: 'router', path: '/nav/stepper', component: lazy(() => import('../view/stepper'))},
        {label: '菜单', type: 'router', path: '/nav/menu', component: lazy(() => import('../view/menu'))},
        {label: '页头', type: 'router', path: '/nav/pageHeader', component: lazy(() => import('../view/pageHeader'))},
        {label: '分页', type: 'router', path: '/nav/pagination', component: lazy(() => import('../view/pagination'))},
        {label: '面包屑', type: 'router', path: '/nav/breadcrumbs', component: lazy(() => import('../view/breadcrumbs'))},
        // 数据录入
        {label: '数据录入', type: 'level', path: '/dataEntry',},
        {
            label: '表单',
            type: 'router',
            path: '/dataEntry/form',
            component: lazy(() => import('../view/form'))
        },
        {
            label: '输入框',
            type: 'router',
            path: '/dataEntry/textField',
            component: lazy(() => import('../view/textField'))
        },
        {
            label: '富文本编辑器',
            type: 'router',
            path: '/dataEntry/textEditor',
            component: lazy(() => import('../view/textEditor'))
        },
        {label: '下拉框', type: 'router', path: '/dataEntry/select', component: lazy(() => import('../view/select'))},
        {label: '选择器', type: 'router', path: '/dataEntry/selector', component: lazy(() => import('../view/selector'))},
        {label: '下拉选择器', type: 'router', path: '/dataEntry/selectorPicker', component: lazy(() => import('../view/selectorPicker'))},
        {
            label: '下拉输入',
            type: 'router',
            path: '/dataEntry/selectInput',
            component: lazy(() => import('../view/selectInput'))
        },
        {label: '单选框', type: 'router', path: '/dataEntry/radio', component: lazy(() => import('../view/radio'))},
        {label: '多选框', type: 'router', path: '/dataEntry/checkbox', component: lazy(() => import('../view/checkbox'))},
        {
            label: '数字输入框',
            type: 'router',
            path: '/dataEntry/inputNumber',
            component: lazy(() => import('../view/inputNumber'))
        },
        {
            label: '国际化输入框',
            type: 'router',
            path: '/dataEntry/inputLang',
            component: lazy(() => import('../view/inputLang'))
        },
        {label: '多值框', type: 'router', path: '/dataEntry/multiBox', component: lazy(() => import('../view/multiBox'))},
        {label: '动态多值框', type: 'router', path: '/dataEntry/dynamicMultiBox', component: lazy(() => import('../view/dynamicMultiBox'))},
        {
            label: '单值框',
            type: 'router',
            path: '/dataEntry/singleBox',
            component: lazy(() => import('../view/singleBox'))
        },
        {
            label: '日期选择框',
            type: 'router',
            path: '/dataEntry/datePicker',
            component: lazy(() => import('../view/datePicker'))
        },
        {
            label: '时间选择框',
            type: 'router',
            path: '/dataEntry/timePicker',
            component: lazy(() => import('../view/timePicker'))
        },
        {
            label: '组合选择器',
            type: 'router',
            path: '/dataEntry/comboSelect',
            component: lazy(() => import('../view/comboSelect'))
        },
        {
            label: '穿梭框',
            type: 'router',
            path: '/dataEntry/transfer',
            component: lazy(() => import('../view/transfer'))
        },
        {
            label: '级联选择器',
            type: 'router',
            path: '/dataEntry/cascader',
            component: lazy(() => import('../view/cascader'))
        },
        {label: '开关', type: 'router', path: '/dataEntry/switch', component: lazy(() => import('../view/switch'))},
        {label: '滑动输入条', type: 'router', path: '/dataEntry/slider', component: lazy(() => import('../view/slider'))},
        {label: '上传', type: 'router', path: '/dataEntry/upload', component: lazy(() => import('../view/upload'))},
        {
            label: '颜色选择器',
            type: 'router',
            path: '/dataEntry/colorPicker',
            component: lazy(() => import('../view/colorPicker'))
        },
        {label: '搜索', type: 'router', path: '/dataEntry/search', component: lazy(() => import('../view/search'))},

        // 数据展示
        {label: '数据展示', type: 'level', path: '/dataDisplay',},
        {label: '表格', type: 'router', path: '/dataDisplay/table', component: lazy(() => import('../view/table'))},
        {label: '表格操作按钮', type: 'router', path: '/dataDisplay/operateBtn', component: lazy(() => import('../view/operateBtn'))},
        {label: '树形控件', type: 'router', path: '/dataDisplay/tree', component: lazy(() => import('../view/tree'))},
        {label: '标签页', type: 'router', path: '/dataDisplay/tabs', component: lazy(() => import('../view/tabs'))},
        {label: '标签', type: 'router', path: '/dataDisplay/tag', component: lazy(() => import('../view/tag'))},
        {
            label: '走马灯',
            type: 'router',
            path: '/dataDisplay/carousel',
            component: lazy(() => import('../view/carousel'))
        },
        {
            label: '折叠面板',
            type: 'router',
            path: '/dataDisplay/collapse',
            component: lazy(() => import('../view/collapse'))
        },
        {
            label: '折叠容器',
            type: 'router',
            path: '/dataDisplay/collapseBox',
            component: lazy(() => import('../view/collapseBox'))
        },
        {
            label: '分栏收缩容器',
            type: 'router',
            path: '/dataDisplay/collapseLayout',
            component: lazy(() => import('../view/collapseLayout'))
        },
        {label: '文字提示', type: 'router', path: '/dataDisplay/toolTip', component: lazy(() => import('../view/toolTip'))},
        {
            label: '时间轴',
            type: 'router',
            path: '/dataDisplay/timeLine',
            component: lazy(() => import('../view/timeLine'))
        },
        {
            label: '超出省略',
            type: 'router',
            path: '/dataDisplay/autoTips',
            component: lazy(() => import('../view/autoTips'))
        },
        {
            label: '超出自适应盒子',
            type: 'router',
            path: '/dataDisplay/autoBox',
            component: lazy(() => import('../view/autoBox'))
        },
        {label: '弹出框', type: 'router', path: '/dataDisplay/popover', component: lazy(() => import('../view/popover'))},
        {
            label: '表单组件标题',
            type: 'router',
            path: '/dataDisplay/label',
            component: lazy(() => import('../view/label'))
        },
        {
            label: '表单组件错误提示',
            type: 'router',
            path: '/dataDisplay/helperText',
            component: lazy(() => import('../view/helperText'))
        },
        {
            label: '空状态',
            type: 'router',
            path: '/dataDisplay/empty',
            component: lazy(() => import('../view/empty'))
        },
        {
            label: '查询中',
            type: 'router',
            path: '/dataDisplay/querying',
            component: lazy(() => import('../view/querying'))
        },
        // 反馈
        {label: '反馈', type: 'level', path: '/feedback',},
        {label: '全局提示', type: 'router', path: '/feedback/message', component: lazy(() => import('../view/message'))},
        {label: '帮助提示', type: 'router', path: '/feedback/help', component: lazy(() => import('../view/help'))},
        {label: '抽屉', type: 'router', path: '/feedback/drawer', component: lazy(() => import('../view/drawer'))},
        {label: '对话框', type: 'router', path: '/feedback/modal', component: lazy(() => import('../view/modal'))},
        {
            label: '气泡确认框',
            type: 'router',
            path: '/feedback/popConfirm',
            component: lazy(() => import('../view/popConfirm'))
        },
        {
            label: '通知提醒框',
            type: 'router',
            path: '/feedback/notification',
            component: lazy(() => import('../view/notification'))
        },
        {label: '进度条', type: 'router', path: '/feedback/progress', component: lazy(() => import('../view/progress'))},
        // 场景组件
        {label: '场景', type: 'level', path: '/scene'},
        {label: '文件夹功能', type: 'router', path: '/scene/deskTop', component: lazy(() => import('../view/deskTop'))},
        {label: '标题', type: 'router', path: '/scene/title', component: lazy(() => import('../view/title'))},
        {label: '状态', type: 'router', path: '/scene/status', component: lazy(() => import('../view/status'))},
        {label: '密码规则', type: 'router', path: '/scene/passwordRules', component: lazy(() => import('../view/passwordRules'))},
        {label: '滑块校验', type: 'router', path: '/scene/dragVerify', component: lazy(() => import('../view/dragVerify'))},
        {label: '复制文本', type: 'router', path: '/scene/copyText', component: lazy(() => import('../view/copyText'))},
        // 其它
        {label: '其它', type: 'level', path: '/other',},
        {label: 'loading', type: 'router', path: '/other/loading', component: lazy(() => import('../view/loading'))}
    ];
}

export default router;
