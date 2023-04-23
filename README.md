## 版本: 3.0.50
    para-ui/core@3.0.50 发布
        【富文本-TextEditor】解决excludeKeys传常量时，富文本无限刷新的问题
        【表格-Table】修改表格超出文字提示宽度

## 版本: 3.0.49
    para-ui/core@3.0.49 发布
        【切换按钮-ToggleButton】文字超出新增悬浮提示
        【多值框-MultiBox】修改上下间距12px
        【单值框-SingleBox】修改上下间距12px
        【动态多值框-DynamicMultiBox】修改上下间距12px

## 版本: 3.0.48
    para-ui/core@3.0.48 发布
        【抽屉-Drawer】抽屉无法配置文案修复

## 版本: 3.0.47
    para-ui/core@3.0.47 发布
        【超出省略-AutoTips】超出省略支持多行显示
        【Button.SplitButton】修复浮层按钮高亮问题
        【时间选择框-DatePicker】修复国际化为不支持的语言时报错，默认显示为中文

## 版本: 3.0.46
    para-ui/core@3.0.46 发布
        【Upload】ImageUpload增加 readonly 属性，实现照片墙预览模式
        【树形控件-Tree】添加headers入参

## 版本: 3.0.45

     para-ui/core@3.0.45 发布
        【下拉选择器-SelectPicker】默认国际化placeholder
        【表单-Form】disOnlySpace默认设置为true
        【动态多值框-DynamicMultiBox】修改标题不对齐问题
        【下拉框-Select】修改自定义搜索错误
        【分页-Pagination】修复英文国际化错误
        【输入框-TextField】输入框兼容null,正常展示placeholder

## 版本: 3.0.44

     para-ui/core@3.0.44 发布
        【搜索框-Search】默认不填充。支持继承输入框属性（不建议使用）
        【表格-Table】修复加载更多，刷新数据一直在追加问题
        【表格-Table】过滤undefined搜索值

## 版本: 3.0.43

     para-ui/core@3.0.43 发布
        【穿梭框-Transfer】修复穿梭框搜索框内数据未变更，搜索不到数据问题
        【表格-Table】新增onError,onSort方法
        【按钮-SplitButton】新增popperStyle, popperClassName, getPopupContainer参数

## 版本: 3.0.42

     para-ui/core@3.0.42 发布
        【抽屉-Drawer】title 传入 string 类型时，标题超出隐藏
        【滑块验证-dragVerify】增加loading,图片width,height设置，修改参数getImgInfo，verify入参出参

## 版本: 3.0.41

     para-ui/core@3.0.41 发布
        【富文本编辑器-textEditor】修改注释、样式、文档

## 版本: 3.0.40

     para-ui/core@3.0.40 发布
        【分页组件-Pagination】跳转页数显示3位
        【表格-Table】表格修改Popover默认插入容器，提供getPopupContainer参数
        【抽屉-Drawer】修复 ESC 退出多层抽屉问题；修复抽屉未销毁定时器问题

## 版本: 3.0.39

     para-ui/core@3.0.39 发布
        【动态多值框-DynamicMultiBox】新增
        【滑块验证-DragVerify】新增滑块验证组件
        【抽屉-Drawer】组件重新渲染，导致事件执行阻塞修复

## 版本: 3.0.38

     para-ui/core@3.0.38 发布
        【表格-Table】修复表格自定义过滤，出参错误
        【弹出框-Popover】修复弹出框title样式

## 版本: 3.0.37

     para-ui/core@3.0.37 发布
        【下拉选择器-SelectorPicker】下拉选择器重构，保留原有参数（去除maxCount,新增overLine参数），交互与下拉框一致
        【选择器-Selector】修复选择器自定义分组类型字段，显示不正常问题

## 版本: 3.0.36

     para-ui/core@3.0.36 发布
        【分栏收缩容器-CollapseLayout】增加按钮点击回调onClickBtn
        【穿梭款-Transfer】修复穿梭框上下移动bug
        【表格-Table】增加自定义过滤filterRender
        【表格-Table】渲染操作列按钮，抛出index参数
        【表格-Table】修改过滤弹窗对齐方式，向表格头对齐
        【树形控件-Tree】修改树形控件，点击节点编辑按钮消失的问题

## 版本: 3.0.35

     para-ui/core@3.0.35 发布
        【选择器-Selector】增加tagStyle，自定义标签样式

## 版本: 3.0.34

     para-ui/core@3.0.34 发布
        【超出省略-AutoTips】修改计算方式，兼容mac: safari,firefox,chrome,windows: IE, firefox,chrome

## 版本: 3.0.33

     para-ui/core@3.0.33 发布
        【超出省略-AutoTips】修改超出省略IE上面无法显示问题
        【选择器-Selector】修改IE上面，无法显示下拉内容

## 版本: 3.0.32

     para-ui/core@3.0.32 发布
        【表格-Table】解决接口返回慢，组件销毁了，组件还在设置值报错问题
        【选择器-Selector】searchKey去除前后空格
        【全局】增加umd打包

## 版本: 3.0.31

     para-ui/core@3.0.31 发布
        【菜单-Menu】修复菜单收缩以后，展开显示不全问题
        【选择器-Selector】可自定义详情按钮
        【时间轴-Timeline】TimelineItem添加key

## 版本: 3.0.30

     para-ui/core@3.0.30 发布
        【穿梭款-Transfer】优化穿梭框多选排序
        【多值框-MultiBox】多值框去除禁用时候删除按钮
        【单值框-SingleBox】单值框去除禁用时候删除按钮

## 版本: 3.0.29

     para-ui/core@3.0.29 发布
        【级联选择器-Cascader】解决弹窗超出不自适应
        【抽屉-Drawer】优化多层抽屉逻辑，升级至rc-drawer@6.1.0

## 版本: 3.0.28

     para-ui/core@3.0.28 发布
        【分页-Pagination】增加自定义渲染布局
        【表格-Table】增加 rowClassMapping 用来增加行的class
        【选择器-Selector】修改主标题，副标题超出...，不显示提示
        【表格-Table】HeadDataProps增加autoTips参数，来控制是否显示...
        【穿梭款-Transfer】优化穿梭款初始化排序
        【下拉选择器-SelectorPicker】默认挂载容器须同时满足overflow属性和出现滚动条，否则挂载到body

## 版本: 3.0.27

     para-ui/core@3.0.27 发布
        【表格-Table】新增点击行事件onClickRow
        【选择器-Selector】本地数据模式，没有自定义刷新事件，隐藏刷新按钮

## 版本: 3.0.26

     para-ui/core@3.0.26 发布
        【表格-Table】修复该表格本地过滤清空错误
        【菜单-Menu】菜单最后一级增加a标签右键模式
        【页头-PageHeader】菜单最后一级增加a标签右键模式

## 版本: 3.0.25

     para-ui/core@3.0.25 发布
        【表单-Form】修复表单组件输入框多行文本，下间距有空隙
        【表格-Table】修复表格加载更多，滚动以后被遮挡，设置zIndex为100
        【密码规则-PasswordRules】新增密码规则
        【日期选择框-DatePicker
          时间选择框-TimePicker
          下拉框-Select
          下拉选择器-SelectorPicker
          下拉输入-SelectInput
          组合选择器-ComboSelect
          气泡确认框-PopConfirm
          弹出框-Popover
         】默认挂载容器须同时满足overflow属性和出现滚动条，否则挂载到body

## 版本: 3.0.24

     para-ui/core@3.0.24 发布
        【下拉选择器-SelectPicker】修改单选,选择不消失
        【下拉选择器-SelectPicker】修复最大宽高限制,修复placeholder超出问题
        【下拉选择器-SelectPicker】新增tagRender自定义tag内容
        【组合选择器-ComboSelect】修复placeholder超出问题
        【组合选择器-ComboSelect】下拉浮层为树控件时修复文本溢出问题
        【树控件-Tree】优化loadedKeys逻辑
        【树控件-Tree】修复懒加载CheckedKeys重复问题
        【文字提示-Tooltip】删除外层容器 max-width 样式，增加 maxWidth 属性
        【下拉浮层-Dropdown】增加isolationPopupOnHide属性用于隔离dom污染

## 版本: 3.0.23

     para-ui/core@3.0.23 发布
        【组合选择器-ComboSelect】修改组合选择器,未监听onChange,onClear事件,导致外部数据不是最新值
        【表格-Table】新增defaultSortValue默认排序值,defaultFilterValue默认过滤值,只在第一次渲染表格生效
        【表格-Table】新增searchKeyName,filterSearchCallback,支持本地过滤搜索数据
        【下拉框-Select】新增renderContent自定义渲染内容,selectCheckIcon下拉选项,是否带选中图标
        【全局-打包】Styles目录原样导出,引入主题变量@para-ui/core/Styles/theme.scss
        【选择器-Selector】处理不显示首级,点击下级不带parentId
        【数字输入框-InputNumber】禁用的时候去除左右空白

## 版本: 3.0.22

     para-ui/core@3.0.22 发布
        【选择器-Selector】增加selectRenderItem,selectRender自定义选中项渲染
        【状态-Status】增加状态组件
        【按钮-Button.splitButton】最小宽度修改为与锚点宽度一致
        【按钮-Button】高危按钮修改hover时色值
        【时间轴-Timeline】修改文字左侧间距为12px
        【标签页-Tabs】卡片标签修改边框圆角和色值
        【全局提示-Message】调整信息图标与关闭按钮的位置
        【日期选择器-DatePicker】修改顶部选择图标的色值
        【滑动输入条-Slider】修改禁用时色值，调整数值内边距

## 版本: 3.0.21

     para-ui/core@3.0.21 发布
        【穿梭框-Transfer】优化穿梭框，修改onChange返回值，增加render方法
        【搜索框-Search】修改内置按钮,无按钮文字,图标间距
        【页头-PageHeader】修改页头右侧按钮间距,悬浮背景色
        【下拉框-Select】支持传入ReactNode
        【菜单-Menu】菜单增加收缩菜单选中色
        【单选框组-RadioGroup】增加spacing间距参数,又有在横向布局生效
        【复选框组-CheckboxGroup】增加spacing间距参数,又有在横向布局生效

## 版本: 3.0.20

     para-ui/core@3.0.20 发布
        【全局】过滤sortablejs
        【日期选择框-DatePicker】增加isolationPopupOnHide属性，弹框关闭时隔离dom污染，默认为false
        【时间选择框-TimePicker】增加isolationPopupOnHide属性，弹框关闭时隔离dom污染，默认为false
        【上传裁剪组件-ImgCrop】修复裁剪后图片大小与预设值不一致问题，支持裁剪svg格式且输出为png格式
        【穿梭框-Transfer】优化穿梭框，修改拖拽样式，支持自定义图标
        【下拉框-Select】修改搜索去除空格

## 版本: 3.0.19

     para-ui/core@3.0.19 发布
        【下拉框-Select】修复在windows上面搜索宽不显示下划线
        【表格-Table】修复表格loading位置
        【超出文字隐藏-AutoTips】精确计算文字超出...
        【折叠面板-Collapse】修复自定义className错误
        【树控件-Tree】修改加载更多节点不应显示操作栏
        【标签-Tag】增加marginBottom:8px,增加溢出鼠标悬浮显示
        【标签组-TagGroup】增加marginBottom:8px,增加溢出鼠标悬浮显示
        【穿梭框-Transfer】重构穿梭框

## 版本: 3.0.18

     para-ui/core@3.0.18 发布
        【选择器-Selector】修复本地回车搜索,回不到上一次状态
        【抽屉-Drawer】增加okButtonProps和cancelButtonProps属性，透传给右上角按钮
        【选择器-Selector】增加刷新事件
        【折叠容器-CollaspeBox】修复默认显示时候,内容没有设置高度
        【组合选择器-ComboSelect】修复树懒加载时清空loadedKeys
        【树控件-Tree】增加可控loadedKeys

## 版本: 3.0.16

     para-ui/core@3.0.16 发布
        【输入框-TextField】修复多行文本禁用状态,背景色没有覆盖全
        【表格-Table】表格修复查看更多情况下,点击排序,回到第一页
        【选择器-Selector】选择器修复本地数据的搜索无法分级
        【选择器-Selector】选择器修复本地数据搜索模式回车回不到上一次状态
        【气泡确认框-PopConfirm】修复与Tooltip样式冲突问题

## 版本: 3.0.15

     para-ui/core@3.0.15 发布
        【表格-Table】修复表格空状态出现滚动条问题
        【表格-Table】增加加载更多国际化
        【表单-Form】修复表单，直接传组件，打包后功能失效的bug
        【选择器-Selector】修复空状态不占位问题,导致下拉选择器里面空状态下拉显示超出问题
        【选择器-Selector】修复搜索出现空状态->数据来回展示问题
        【选择器-Selector】修复搜索出现空状态->数据来回展示问题
        【文字提示-Tooltip】修复文字按钮显示tooltip时鼠标向上移动不消失的问题
        【组合选择器-ComboSelect】修复单选值在ie上不垂直居中问题
        【组合选择器-ComboSelect】修复搜索框下划线在windows高分辨率不显示问题

## 版本: 3.0.14

     para-ui/core@3.0.14 发布
        【表格-Table】修复表格重置列表,未清楚存到localStorage里面的拖拽配置数据

## 版本: 3.0.13

     para-ui/core@3.0.13 发布
        【表格-Table】分页下拉浮层渲染到body
        【日期选择框-DatePicker
          时间选择框-TimePicker
         下拉框-Select
         下拉选择器-SelectorPicker
         下拉输入-SelectInput
         组合选择器-ComboSelect
         气泡确认框-PopConfirm
         弹出框-Popover
         】以上组件弹出浮层，默认渲染到最近的祖先滚动容器，若不满足或出现其他情况，可使用 getPopupContainer 复写
        【上传组件-Upload】ImgCrop裁剪图片时默认底色为透明

## 版本: 3.0.12

     para-ui/core@3.0.12 发布
        【表格-Table】修改表格在ie上面空状态的时候,在外容器高度充足的时候,出现滚动条
        【组合选择器-ComboSelect】增加浮层文字溢出时鼠标悬浮显示
        【树控件-Tree】增加文字溢出时鼠标悬浮显示
        【抽屉-Drawer】遮罩防重复点击

## 版本: 3.0.11

     para-ui/core@3.0.11 发布
        【空状态-Empty】修复在tree里面使用的时候,报唯一key问题

## 版本: 3.0.10

     para-ui/core@3.0.10 发布
        【分栏收缩容器-CollapseLayout】解决ie上,样式收起展开不对齐问题

## 版本: 3.0.9

     para-ui/core@3.0.9 发布
        【表格-Table】
            1. 新增拖拽列, 可以拖动列,改变宽度
            2. 通过 dragColumn 参数来控制是否有拖动列,默认是true,可拖动
            3. 单选框,复选框,操作列序列化,嵌套标志,这几列不可拖动
            4. lineWidth 可以设置拖动的最小宽度,默认80
        【文字提示-Tooltip】修改箭头样式,在火狐浏览器显示不正常

## 版本: 3.0.8

     para-ui/core@3.0.8 发布
        【Table】增加表格序号
        【Selector】选择器修改搜索逻辑
        【AutoTips】修改超出...文字
        【Modal】z-index 修改为1500, 与弹出层一致

## 版本: 3.0.6

     para-ui/core@3.0.6 发布
        【TextEditor】新增富文本编辑器

## 版本: 3.0.5

     para-ui/core@3.0.5 发布
        【CollapseLayout】分栏收缩容器

## 版本: 3.0.4

     para-ui/core@3.0.4 发布
        【RangePicker】增加shortcuts与shortcutsPlacement属性，支持快捷选择
        【Button】禁用时提示文字无箭头且位于下方
        【国际化】国际化支持zh-CN/en-US
        【Breadcrumbs】重构面包屑
        【Transfer】增加禁用逻辑,修改value改变不生效

## 版本: 3.0.3

     para-ui/core@3.0.3 发布
         样式隔离问题已验证
        【Table】修复表格第1页不显示问题
        【Table】加载更多定位到底部
        【Table】内容列新增自定义className
        【Checkbox】修复选中样式错误
        【Transfer】穿梭款补全状态,优化
        【Tooltip】使用followCursor属性时，提示内容位于光标下方

## 版本: 3.0.2

     para-ui/core@3.0.2 发布
         样式隔离问题已验证
        【Selector】修改选择器搜索可以点击下级
        【Tooltip】增加followCursor属性
        【Upload.ImgCrop】裁剪时开启无限制拖动，增加fixedCropSize属性

## 版本: 3.0.2-beta

     para-ui/core@3.0.2-beta 发布
        验证样式隔离问题
        【AutoBox】修改下拉浮层
        【Selector】选择器修改自定义id,数据渲染失败
        【Table】表格新增记住列
        【Table】修改表格表头样式
        【Table】允许全局统一改变参数
        【Table】加载表格的时候,获取本地储存的表格列信息,不过期,会重置过期时间。并且会删除掉已过期的其他表格记录本地表格列的信息

## 版本: 3.0.1

     para-ui/core@3.0.1 发布
        【PageHeader】 导航栏页头修改用户名行高,让内容不被遮挡
        【Table】 修改表格请求多次发送loading在safari不正常
        【Table】 提高表格loading组件层级为100,防止在表格中使用,固定列被遮挡
        【Table】修复表格表头显示列,复选框safari不对齐问题
        【Selector】增加空状态
        【TextField】增加搜索空状态
        【Button】增加 a 链接行为
        【Button.IconButton】增加 a 链接行为
        【ComboSelect】超出最大Tag显示数，超出部分弹出显示

## 版本: 3.0.0

     para-ui/core@3.0.0 发布
        1. 摒弃@material-ui依赖，现组件库以 rc 系列组件为基础封装，组件基本兼容旧用法
        2. Popover 组件用法大不相同，需开发人员同步更新
        3. moment 替换为 dayjs
        4. 组件浮层默认挂载到body容器
        5. 组件库文档同步更新

## 版本: 2.2.9

     para-ui/core@2.2.9 发布
       【Drawer】增加size: 'small' | 'medium' | 'large' | 'auto'，默认值 large
       【Progress】根据设计图修改组件样式
       【Button.SplitButton】图标模式时去除白色背景

## 版本: 2.2.8

     para-ui/core@2.2.8 发布
       【OperateBtn】优化表格操作列按钮,只超出临界值一个,不算超出,不显示更多按钮

## 版本: 2.2.7

     para-ui/core@2.2.7 发布
       【PageHeader】修改头像显示变椭圆,增加用户名最大宽度160px限制

## 版本: 2.2.6

     para-ui/core@2.2.6 发布
       【Message】挂载容器增加className和style属性
       【Table】改变url,分页回到第一页

## 版本: 2.2.5-beta

     para-ui/core@2.2.5-beta 发布
       【全局】优化声明文件打包

## 版本: 2.2.5

     para-ui/core@2.2.5 发布
       【Radio】修改label传入空字符串显示了label问题
       【Checkbox】修改label传入空字符串显示了label问题

## 版本: 2.2.4-beta

     para-ui/core@2.2.4-beta 发布
       【全局】修改打包方式为rollup

## 版本: 2.2.4

     para-ui/core@2.2.4 发布
       【package】升级@para-ui/icons包
       【moment】升级版本向下兼容，解决日期选择器国际化问题
       【ComboSelect】增加height属性
       【Popover】修改z-index为1300

## 版本: 2.2.0

     para-ui/core@2.2.0 发布
       【全局】去除所有mui相关组件,以及依赖

## 版本: 2.1.45

     para-ui/core@2.1.45 发布
       【Transfer】修复搜索时报错问题
       【Table】修复请求cancel后不loadin
       【Radio】修复label为0,显示不正常
       【Checkbox】修复label为0,显示不正常

## 版本: 2.1.44

     para-ui/core@2.1.44 发布
       【Button.SplitButton】下拉浮层防抖处理
       【PageHead】页头用户图像固定宽高36px
       【Table】表格新增loading参数,用户控制本地数据的时候,首次加载出现空状态问题
       【PopConfirm】增加onClose、actions属性
       【Message】内容增加 word-break: break-all

## 版本: 2.1.43

     para-ui/core@2.1.43 发布
       【Tree】修复内置操作按钮在抽屉上层级问题
       【Button.SplitButton】下拉浮层防抖处理
       【Table】修复火狐浏览器打开,首次加载表头被拉长
       【Table】修复接口被cancel,数据变成暂无数据,cancel的接口不做清空数据处理
       【Table】修复暂无数据出现滚动
       【Progress】修复暂无数据出现滚动

## 版本: 2.1.42

     para-ui/core@2.1.42 发布
       【Form】from文本框回填null变为空字符串
       【Form】form配置项普通文本框，如果有配置导致页面出错的bug
       【DatePicker,RangePicker】修复中文国际化错乱

## 版本: 2.1.41

     para-ui/core@2.1.41 发布
       【Tree】修复loading时接口重复调用，增加showLoading属性
       【Tree】增加paraui-tree-wrapper类名容器，增加wrapperStyle、wrapperClassName属性
       【Message】修改为内容过多时高度自适应
       【Form】修复自定义渲染和自定义组件判断错误
       【Button.SplitButton】增加iconButton属性

## 版本: 2.1.40

     para-ui/core@2.1.40 发布
       【Form】修复form组件，重置组件方法逻辑bug
       【Form】form对象新增，清空方法 clear
       【Table】修改表格在火狐浏览器,暂无数据状态下,表头高度不正确
       【Button.SplitButton】悬浮时修改边框色
       【Help】增加默认色和悬浮色
       【Pagination】修改表格分页指定分页显示不正确
       【Drawer】增加showExtra,footer属性

## 版本: 2.1.39

     para-ui/core@2.1.39 发布
       【Table】修改分页页数显示,从接口获取
       【Form】表单组件新增 comboSelect 输入类型
       【Form】表单组件新增通用组件类型引用方法
       【Form】表单配置项新增 itemType配置项 和 InputType,功能相同
       【Form】表单对象新增reset方法，重置表单为最初状态
       【Help】修复placement无效
       【Drawer】destroyOnClose支持关闭时销毁组件

## 版本: 2.1.38

     para-ui/core@2.1.38 发布
       【Search】修改按钮间距
       【Table】表格checkDefaultValue不传,里面做默认选中逻辑. 修改表格勾选显示异常
       【Table】修改固定列阴影高度超出,导致滚动问题
       【Table】空状态居中显示
       【Empty】修改空状态组件,替换插画,容器不设置高度,由插画撑开
       【Querying】修改查询中组件,替换插画,容器不设置高度,由插画撑开
       【Hooks】新增useGlobalProps方法,用来处理全局props覆盖内部
       【Select】修改空状态组件样式
       【ComSelect】修改空状态组件样式
       【Menu】修改菜单存在两级,且第二级只有一项的时候,收缩时可点击弹窗菜单
       【CollapseBox】修复高度固定问题,导致第三级菜单显示不出

## 版本: 2.1.37

     para-ui/core@2.1.37 发布
       【CollapseBox】新增折叠容器
       【Menu】替换Mui折叠面板 -> CollapseBox
       【Table】接口请求回来,requestCallback回来在去除loading
       【打包】更换 node-sass 为 sass
       【Tooltip】弹出内容跟随父组件移动

## 版本: 2.1.36

     para-ui/core@2.1.36 解决2.1.35包的问题

## 版本: 2.1.35

     para-ui/core@2.1.35 发布
       【Message】修改遮罩可点击
       【ComboSelect】增加dropdownMatchSelectWidth属性支持下拉宽度和自适应设置
       【ComboSelect】修复表格模式时无法筛选和隐藏列
       【ToggleButtonGroup】增加toggleable属性，控制选中项是否可切换
       【Form】表单组件
            1.表单标题改为para-ui/core/Label组件，报错改为para-ui/core/HelperText组件，并增加项目配置项
            2.表单项增加defaultValue默认值配置，会被backData回填数据替换.
            3.表单对象增加getValidValues方法，返回当前最新的显示配置的值

## 版本: 2.1.34

     para-ui/core@2.1.34 发布
       【Tooltip】增加boundariesElement属性，默认值为scrollParent
       【PopConfirm】修复自适应问题
       【ComboSelect】浮层关闭时内置searchKey清空
       【Confirm】增加actions和showActions属性
       【AutoTips】设置提示内容的最大高度100vh,超出滚动
       【TextField】修复字符串长度为0,或者null,显示错误

## 版本: 2.1.33

     para-ui/core@2.1.33 发布
       【Help】修复移动端点击失效问题
       【Drawer】修改动画效果，解决windows闪屏问题
       【ComboSelect】浮层关闭时内置searchKey清空
       【Button.SplitButton】增加buttonProps属性，去掉复写高度
       【docs】解决windows上面无法运行问题

## 版本: 2.1.32

     para-ui/core@2.1.32 发布
       【Table】修改固定列阴影遮挡元素
       【Menu】修改菜单弹出来层级1500

## 版本: 2.1.31

     para-ui/core@2.1.31 发布
       【TextField】输入框增加清空事件
       【Select】下拉框增加清空事件
       【Search】搜索框增加清空事件
       【AutoBox】指定渲染个数
       【PopConfirm】删除bubble属性，支持冒泡传播
       【Button.SplitButton】支持选项额外入参，组件增加placement,popperClassName,popperStyle属性，增加选项禁用样式，默认文字国际化

## 版本: 2.1.30

     para-ui/core@2.1.30 发布
       【Table】width支持传入数字
       【Help】修改容器为inline-block
       【PopConfirm】增加bubble属性

## 版本: 2.1.29

     para-ui/core@2.1.29 发布
       【Table】表格增加参数超出内容是显示文字,还是显示元素
       【ComboSelect】修改背景色为白色，优化loading时遮罩问题

## 版本: 2.1.28

     para-ui/core@2.1.28 发布
       【Table】修改defaultExpandAllRows失效
       【Table】表格增加固定列
       【Breadcrumbs】面包屑只有两项的时候,不支持收缩
       【Empty】增加customEmpty属性
       【Querying】增加customQuerying属性
       【ComboSelect】打开浮层时支持事件冒泡
       【ComboSelect,Select】修复浮层不跟随滚动问题
       【Button】修改提示文字为默认左上方对齐，默认显示箭头
       【Help】文字提示为默认左上方对齐，默认显示箭头
       【Tooltip】修改placement默认为top-start，默认显示箭头；涉及组件即默认显示箭头和位置为top-start
       【componentsProps】增加全局的Table属性更改
       【ToggleButton,Tabs】修改Tooltip位置
       【Tree】修改空状态尺寸默认为small

## 版本: 2.1.27

     para-ui/core@2.1.27 发布
       【ComboSelect】修改helperText为ReactNode类型
       【ComboSelect】增加onChange回调可选出参
       【ComboSelect】增加optionRender自定义渲染列表，增加getOptionLabel自定义label
       【Tree】优化titleRender代码，修改加载更多节点样式
       【Upload】ImageUpload增加defaultImage可控逻辑，头像图片删除object-fit
       【PopConfirm】增加showCancel属性
       【ToggleButton】增加width属性，修改按钮样式
       【OperateBtn】修改操作按钮小于showNum的时候,还显示竖线
       【AutoTips】修改提示内容错误,不显示html,只显示了内容
       【Table】表格替换mui的,改成原生元素,固定了显示列哪个按钮
       【文档】增加IndexBar组件，文档页面增加滚动定位导航

## 版本: 2.1.26

     para-ui/core@2.1.26 发布
       【Select】增加全局修改组件属性
       【TextField】增加全局修改组件属性
       【ComboSelect】解决点击选中时刷新接口问题
       【Upload】ImgCrop增加国际化和文档

## 版本: 2.1.25

     para-ui/core@2.1.25 发布
       【Select】修改allowClear参数默认为false,及默认不显示清空
       【Menu】修改菜单收缩时候,只有一级的情况下,修改起交互效果,且可点击图标直接调整
       【Upload】增加 ImgCrop 组件支持裁剪功能，结合Upload使用
       【ComboSelect】修改allowClear属性默认值为false

## 版本: 2.1.24

     para-ui/core@2.1.24 发布
       【ComboSelect】修改为默认显示清除图标且修改样式
       【DatePicker,RangePicker】替换清除图标
       【Tabs】修复滚动时新增按钮遮挡问题
       【Tabs】修复tab项为空时关闭图标错位
       【webpack】增加 sync: true 配置
       【Select】新增清空按钮,单选清空返回字符串,多选返回[]
       【Textfield】输入流新增清空按钮
       【OperateBtn】新增loading功能
       【form】增加className为paraui-form
       【form组件】错误默认没有高度
       【全局样式】新增className(paraui-form),在这个className下面的所有form组件,具有最小错误高度20px

## 版本: 2.1.23

    para-ui/core@2.1.23 发布
        【ComboSelect】增加单选时自动关闭弹框
        【ComboSelect】增加toggleSelectedOnSingle属性设置切换选中值
        【ComboSelect】解决远程加载数据时浮层闪动问题，增加loading
        【Confirm】解决国际化问题
        【npm包】增加 @types/react-transition-group 解决ts警告
        【npm包】增加 react-easy-crop
        【button】纯文字按钮增加移入状态色
        【Modal】对话框内文字颜色默认为$D1
        【Modal】增加contentWidth,contentHeight,contentStyle 内容属性
        【Upload】增加上传头像功能，增加defaultImage默认头像属性
        【Radio】修改单选框样式
        【Checkbox】修改复选框样式
        【OperateBtn】新增表格操作列按钮
        【Table】修改表格操作列,增加按钮组操作
        【Table】自动分页计算的条数,排序插入数组里面
        【Select】修改单选框内容文字色
        【PageHeader】头像增加50%圆角

## 版本: 2.1.22

    para-ui/core@2.1.22 发布
        【Table】表格增加禁用时候的状态,修复表格全选的时候(里面先选中,在抛给外部)
        【Cascader】级联选择器编写文档,国际化
        【Transfer】穿梭框编写文档,国际化
        【ParauiProvider】增加confirm切换语言方法
        【Drawer,Empty,Querying】国际化
        【ComboSelect】修复点击分页时自动关闭，单选时placeholder消失问题
        【TextField】修复ie上面前后内容超出
        【文档】增加react-app-polyfill, core-js插件,让文档能在ie上打开

## 版本: 2.1.21

    para-ui/core@2.1.21 发布
        【Empty】空状态组件
        【Querying】数据查询中组件
        【ComboSelect】增加空状态和查询中状态
        【全局】增加全局滚动条样式,提供3个尺寸的滚动条className: paraui-scrollbar-small,paraui-scrollbar-medium,paraui-scrollbar-large
        【全局】全局滚动条样式深色,浅色,默认浅色
        【TextField,Select】下拉滚动为小尺寸
        【DatePicker,RangePicker】修复safari年月日不显示问题
        【ComboSelect】开启表格分页自动模式
        【ComboSelect】增加loading交互，修改滚动问题
        【Tree】增加loading 和 空状态, 增加 notFoundContent属性
        【Table,Select】增加空状态
        【Menu】修复菜单数据里面有dom元素,页面崩溃问题
        【Table】修复表格外面高度设置过小,导致出现负数的参数

## 版本: 2.1.20

    para-ui/core@2.1.20 发布
        【TextField】修复输入模糊匹配,没数据显示下拉白边
        【Accordion】删除该组件
        【Menu】菜单修改收缩起来,菜单显示不全问题
        【ComboSelect】解决超出屏幕时，上下闪动问题
        【ComboSelect】解决数据为空时，频繁刷新问题
        【ComboSelect】解决表格搜索模式时，多个滚动条问题
        【ToggleButtonGroup】增加文字类型和样式
        【MultiBox】修改下边距过大
        【SingleBox】修改下边距过大
        【Form】修改下边距过大

## 版本: 2.1.19

    para-ui/core@2.1.19 发布
        【HelperText】表单错误提示样式修改
        【表单组件】去除所有下padding

## 版本: 2.1.18

    para-ui/core@2.1.18 发布
        【表单组件】修复提示图标未居中对齐,文档展示下划线帮组模式
        【ComboSelect】支持列表模式单选时，自动关闭下拉框
        【ComboSelect】修改表格模式出现多个滚动条问题
        【Message】取消阴影
        【Switch】替换Label组件

## 版本: 2.1.17

    para-ui/core@2.1.17 发布
        【表单组件】标题,错误替换成组件Label,HelperText, 标题增加提示功能
        【公共】Popover引入全部改为引用自己组件
        【Select】下拉框搜索,不区分大小写
        【Table, Select】修复表格显示不全问题(因为line-height导致了不全)
        【ComboSelect】更换Label 和 HelperText 组件
        【DatePicker,TimerPicker,RangePicker】更换Label 和 HelperText 组件
        【Drawer】增加title 属性，extra 操作栏属性
        【Tabs】调整默认字体和禁用时字体色值

## 版本: 2.1.16

    para-ui/core@2.1.16 发布
        【Search】修改清空图标显示条件,有值显示。增加鼠标移入效果
        【Modal】onCancel支持返回值
        【组件走查】组件走查问题已全部处理

## 版本: 2.1.15

    para-ui/core@2.1.15 发布
        【全局】全局圆角修改为4px
        【TextField】搜索下拉去除下拉小三角
        【TextField】搜索下拉增加上下8px间距
        【TextField】密码框小眼睛图标,增加移入效果
        【Breadcrumbs】面包屑更改禁用文字色为D3
        【Breadcrumbs】修复面包屑超出隐藏,折叠面包的样式
        【InputNumber】defalutValue,value支持传入null
        【Select】修改下拉框间距,去除小三角,修改下拉弹窗里面的字体粗细为400
        【Pagination】修改文字图标为居中对齐
        【Table】表格修改弹窗阴影,修改每一个之间的间距,保持第一列间距为16px
        【Tabs】支持新增 tab 属性
        【Tabs】支持删除时弹框 popConfirm 确认
        【Tabs】scroll button 移入色为B2
        【Tabs】修改 scroll button 移入色为B2，外框20px去掉，关闭按钮和文字不在同一水平线

## 版本: 2.1.14

    para-ui/core@2.1.14 发布
        【Tabs】增加 mode='track'形态
        【Tabs】解决透传属性报错

## 版本: 2.1.13

    para-ui/core@2.1.13 发布
        【InputNumber】导出InputNumberProps
        【GlobalContext】增加国际化 language当前语言 locale国际化详情
        【ComboSelect】解决弹框超出屏幕，不自动改变位置
        【Pagination】国际化
        【Select】国际化
        【Table】国际化
        【ComboSelect】国际化
        【Modal】国际化
        【Confirm】国际化
        【PopConfirm】国际化
        【Tree】国际化
        【Upload】国际化
        【DatePicker,TimePicker,RangePicker】国际化

## 版本: 2.1.12

    para-ui/core@2.1.12 发布
        【Textfield】输入框修改错误时候,鼠标得到焦点后,边框还是蓝色
        【Textfield, Select】修复下拉框颜色被Tooltip覆盖,变成黑色半透明
        【InputNumber】导出Props还原成以前的为InputNumberProps

## 版本: 2.1.11

    para-ui/core@2.1.11 发布
        【inputNumber】替换成rc-input-number
        【table】Get方法少参数问题
        【table】接口columns过滤单选参数filterRadioFlag配置
        【TagGroup】data 属性支持对象数组和字符串数组
        【TagGroup】增加 defaultInputValue 默认值属性
        【SelectInput】增加下拉输入组件
        【Select】增加searchInputProps属性

## 版本: 2.1.10

    para-ui/core@2.1.10 发布
        【ComboSelect】修复 helperText 不受控问题
        【ComboSelect】增加 empty data 描述
        【DatePicker,TimePicker,RangePicker】.paraui-picker 增加 width:100% 样式
        【折叠面包Collapse】增加折叠面板
        【pagination】修复改变页数,不计算换行
        【ComboSelect】增加选中项超出隐藏
        【inputNumber】失去焦点触发校验

## 版本: 2.1.9

    para-ui/core@2.1.9 发布
        【Menu】修改火狐浏览器,菜单收缩状态,不可点击
        【色卡】转换rgba
        【Pagination】修改分页自适应autoType不生效
        【Switch】修复溢出隐藏问题
        【PageHeader】火狐浏览器上面不可点击问题
        【面包屑】英文被隐藏,固定了高度

## 版本: 2.1.8

    para-ui/core@2.1.8 发布
        1.【TextField】修改多行文本文字被遮挡
        2.【Table】表格分页增加模式选择,可简单可复杂
        3.【InputNumber】数字输入框增加最大值,最小值设置
        4.【InputNumber】清空返回null
        5.【Pagination】补全autoType功能
        6.【Carousel】增加 Carousel 走马灯组件
        7.【DatePicker】value,defaultValue 支持string类型
        8.【TimePicker】value,defaultValue 支持string类型
        9.【RangePicker】value,defaultValue 支持string类型
        10.【Button】修改文本强制不换行
        11.【ComboSelect】调整搜索图标的位置至左侧
        12.【Modal】修复底部自定义按钮key 缺少警告

## 版本: 2.1.7

    para-ui/core@2.1.7 发布
        1.【Tree】修复懒加载数据为空时数据丢失问题
        2.【Table】表格增加分页自适应外容器宽度
        3.【Table】表格分页ie上面样式错乱
        4.【Table】表格支持过滤单选
        5.【Table】表格支持单个排序
        6.【InputNumber】修改数字输入框返回了string

## 版本: 2.1.6

    para-ui/core@2.1.6 发布
        1.【Search】中文输入问题

## 版本: 2.1.5

    para-ui/core@2.1.5 发布
        1.【Drawer】size 属性增加 auto 属性值
        2.【Tree】增加 titleRender 和 icon 属性
        3.【TextField】输入赋值问题,不能强制设值
        4.【Select】下拉框可回车输入样式问题
        5.【Search】点击右侧按钮,返回值丢失

## 版本: 2.1.4

    para-ui/core@2.1.4 发布
        1. 修改 TextField 一个字符时候,删除不会触发onchange事件
        2. 修改 TextField 多行文本下标数字与文字重叠
        3. 修改 TextField 筛选支传入字符串(单值类型),可以不会传对象
        4.【Modal】增加隐藏和自定义标题
        5. [Breadcrumbs] 面包屑增加最大宽度
        6. [Breadcrumbs] 面包屑增加不可点击属性disabled
        7.【Modal】增强actions功能，支持函数
        8. [RadioGroup] 增加竖向模式
        9. [CheckboxGroup] 增加竖向模式
        10. [select] 支持传入的list,可以不是对象数组,可以为单值的数组
        11. [select] 筛选cb回来可以不是对象数组,可以为单值的数组

## 版本: 2.1.3

    para-ui/core@2.1.3 发布
        1. 修改 TextField 在safari上面输入中文,出现重复问题
        2.【Drawer】增加 size 属性

## 版本: 2.1.2

    para-ui/core@2.1.2 发布
        1. 修改 table 引用para-lib 为 @paraview/lib

## 版本: 2.1.1

    para-ui/core@2.1.1 发布
        1. 修改para-lib 为 @paraview/lib
        2.【table】
            1. 表格加载更多不显示
            2. 没有保留上次加载更多数据

## 版本: 2.1.0-alpha3

    para-ui/core alpha3测试版
    输入框label传入JSX报循环唯一key错误

## 版本: 2.1.0-alpha2

    para-ui/core alpha2测试版

## 版本: 2.1.0-alpha1

    para-ui/core alpha1测试版
