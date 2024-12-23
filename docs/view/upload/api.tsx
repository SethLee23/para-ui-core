/**
 * @author Hanz
 * @date 2022/2/15 下午2:26
 * @description upload api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: '类名',
        type: 'string'
    },
    {
        name: 'style',
        desc: '样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'height',
        desc: 'Dragger组件高度',
        type: 'number | string'
    },
    {
        name: 'accept',
        desc: '接受上传的文件类型',
        type: 'string'
    },
    {
        name: 'action',
        desc: '上传的地址',
        type: 'string | (file) => Promise<string>'
    },
    {
        name: 'readonly',
        desc: '只读模式，用于控制这个组件只回显图片 不能上传和删除',
        type: 'boolean'
    },
    {
        name: 'beforeUpload',
        desc: `上传文件之前的钩子，参数为上传的文件，若返回 false 则停止上传。
        支持返回一个 Promise 对象，Promise 对象 reject 时则停止上传，resolve 时开始上传（ resolve 传入 File 或 Blob 对象则上传 resolve 传入对象）`,
        type: '(file, fileList) => boolean | Promise<File>'
    },
    {
        name: 'customRequest',
        desc: '通过覆盖默认的上传行为，可以自定义自己的上传实现',
        type: 'function'
    },
    {
        name: 'data',
        desc: '上传所需额外参数或返回上传额外参数的方法',
        type: 'object|(file) => object | Promise<object>'
    },
    {
        name: 'defaultFileList',
        desc: '默认已经上传的文件列表',
        type: 'UploadFile[]'
    },
    {
        name: 'defaultFile',
        desc: '默认上传的文件，defaultFileList和defaultFile只允许传其中一个',
        type: 'UploadFile'
    },
    {
        name: 'directory',
        desc: '支持上传文件夹',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabled',
        desc: '是否禁用',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabledTooltip',
        desc: '禁用提示',
        type: 'TooltipProps | NonNullable<React.ReactNode>;',
        default: ''
    },
    {
        name: 'dragArea',
        desc: '拖拽上传时，自定义拖拽区域元素',
        type: `{
            /** 图标 */
            areaIcon?: ReactNode;
            /** 文本 */
            areaText?: ReactNode;
            /** 描述 */
            areaDesc?: ReactNode;
        }`
    },
    {
        name: 'fileList',
        desc: '（受控）已经上传的文件列表',
        type: 'UploadFile[]'
    },
    {
        name: 'headers',
        desc: '设置上传的请求头部',
        type: 'object'
    },
    {
        name: 'itemRender',
        desc: '自定义上传列表项',
        type: '(file: UploadFile, fileList?: Array<UploadFile>) => React.ReactNode'
    },
    {
        name: 'operateBtnProps',
        desc: '上传列表操作按钮组',
        type: '(file: UploadFile, actions: IActions) => OperateBtnListProps'
    },
    {
        name: 'onPreview',
        desc: '点击文件链接或预览图标时的回调, 返回值为false时，阻止组件默认的预览',
        type: '(file: UploadFile<T>, event?: React.MouseEvent) => Boolean | void'
    },
    {
        name: 'maxCount',
        desc: '限制上传数量。当为 1 时，始终用最新上传的文件代替当前文件',
        type: 'number'
    },
    {
        name: 'method',
        desc: '上传请求的 http method',
        type: 'string',
        default: 'post'
    },
    {
        name: 'multiple',
        desc: '是否支持多选文件',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'name',
        desc: '发到后台的文件参数名',
        type: 'string',
        default: 'file'
    },
    {
        name: 'openFileDialogOnClick',
        desc: '点击打开文件对话框',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'showUploadList',
        desc: '是否展示文件列表',
        type: `boolean | {
            /** 是否显示删除图标 */
            showRemoveIcon?: boolean;
            /** 删除图标 */
            removeIcon?: React.ReactNode;
            /** 是否显示预览图标 */
            showPreviewIcon?: boolean;
            /** 预览图标 */
            previewIcon?: React.ReactNode;
        }`,
        default: 'true'
    },
    {
        name: 'showUploadError',
        desc: '是否显示上传错误提示',
        type: 'boolean | { uploadErrorMsg?: string; leaveDelay?: number }',
        default: 'false'
    },
    {
        name: 'stash',
        desc: '开启暂存文件，beforeUpload 需返回 false 停止上传',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'showLoading',
        desc: '是否显示上传loading，uploading 是遗留写法（仅存在action时生效）',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'loading',
        desc: '是否显示上传loading',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'withCredentials',
        desc: '上传请求时是否携带 cookie',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'defaultImage',
        desc: '头像上传时默认图片，showUploadList 为 false 时有效',
        type: `{imageUrl: string; imageName?: string;}`,
        default: '{imageUrl: ""}'
    },
    {
        name: 'avatarProps',
        desc: '头像属性',
        type: `boolean | AvatarProps`,
        default: 'false'
    },
    {
        name: 'onRemove',
        desc: '点击移除文件时的回调',
        type: 'function(file): boolean | Promise'
    },
    {
        name: 'onStart',
        desc: '上传开始时回调',
        type: 'function(file)'
    },
    {
        name: 'onSuccess',
        desc: '上传成功时回调',
        type: 'function(response, file)'
    },
    {
        name: 'onError',
        desc: '上传失败时回调',
        type: 'function(error)'
    },
    {
        name: 'onProgress',
        desc: '上传进度回调',
        type: 'function(event)'
    },
    {
        name: 'onChange',
        desc: '上传文件改变时回调',
        type: 'function(files: UploadFile[])'
    },
    {
        name: 'onDrop',
        desc: '当文件被拖入上传区域时回调',
        type: 'function(event: React.DragEvent)'
    }
];

export const avatarPropsApi: RowsData = [
    {
        name: 'borderRadius',
        desc: '圆角',
        type: 'string | number',
        default: '50%'
    },
    {
        name: 'showReset',
        desc: '是否展示重置按钮',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'defaultImage',
        desc: '头像上传时默认图片',
        type: '{imageUrl: string; imageName?: string;}',
        default: '{imageUrl: ""}'
    },
    {
        name: 'showName',
        desc: '是否展示图片名称',
        type: 'boolean',
        default: 'false'
    }
];

export const imgCropApi: RowsData = [
    {
        name: 'aspect',
        desc: '纵横比，width / height',
        type: 'number',
        default: '1/1'
    },
    {
        name: 'shape',
        desc: '裁剪形状',
        type: 'rect|round',
        default: 'rect'
    },
    {
        name: 'grid',
        desc: '显示网格',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'quality',
        desc: '图片质量，0-1',
        type: 'number',
        default: '0.4'
    },
    {
        name: 'fillColor',
        desc: '填充颜色',
        type: 'string',
        default: 'white'
    },
    {
        name: 'zoom',
        desc: '启用缩放图片',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'zoomMarks',
        desc: '放大缩小滑块快捷点:  0%、50%、100%、150%、200% 、250% 、300%  /  可自定义',
        default: 'true',
        type: 'Boolean |  SliderMarks | undefined'
    },
    {
        name: 'zoomTipFormatter',
        desc: '缩放滑块标签格式化',
        type: 'null | ((value?: number) => React.ReactNode) | undefined',
        default: '(value?: number) => `${value}'
    },
    {
        name: 'rotate',
        desc: '启用旋转图片',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'rotateMarks',
        desc: '旋转滑块快捷点:   -180°、 -90、0°、90° 、 180°  /  可自定义',
        type: 'Boolean |  SliderMarks | undefined',
        default: 'true'
    },
    {
        name: 'rotateTipFormatter',
        desc: '旋转滑块标签格式化',
        type: 'null | ((value?: number) => React.ReactNode) | undefined',
        default: '(value?: number) => `${value}'
    },
    {
        name: 'fixedCropSize',
        desc: '指定裁剪区域大小',
        type: `{
            width: number;
            height: number;
        }`,
    },
    {
        name: 'minZoom',
        desc: '最小缩放',
        type: 'number',
        default: '1'
    },
    {
        name: 'maxZoom',
        desc: '最大缩放',
        type: 'number',
        default: '3'
    },
    {
        name: 'modalTitle',
        desc: 'modal 标题',
        type: 'ReactNode',
        default: 'Edit image'
    },
    {
        name: 'modalWidth',
        desc: 'modal 宽度',
        type: 'number|string',
    },
    {
        name: 'modalOk',
        desc: 'modal 确定按钮文字',
        type: 'string',
        default: '确定'
    },
    {
        name: 'modalCancel',
        desc: 'modal 取消按钮文字',
        type: 'string',
        default: '取消'
    },
    {
        name: 'onModalOk',
        desc: 'modal 点击确定回调',
        type: '(file: void | boolean | string | Blob | File) => void'
    },
    {
        name: 'onModalCancel',
        desc: 'modal 点击取消回调',
        type: '() => void',
    },
    {
        name: 'beforeCrop',
        desc: 'modal 打开之前调用，如果返回false，不打开modal',
        type: '(file: File, fileList: File[]) => boolean | Promise<boolean>',
    },
    {
        name: 'onUploadFail',
        desc: '上传失败回调',
        type: '(err: Error) => void',
    },
    {
        name: 'cropperProps',
        desc: 'react-easy-crop 属性',
        type: 'object',
    }
];



export default apiData;
