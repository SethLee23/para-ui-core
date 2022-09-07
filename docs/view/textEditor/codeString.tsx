/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const controltEditor = `
import TextEditor from '@para-ui/core/TextEditor';

const [value,setValue] = useState<string>('<p>hellow</p>')

const handleChange = (value:string,text:string) => {
    setValue(value)
    console.log('value....',value)
    console.log('text.....',text)
}
return (
        <TextEditor
            label="富文本编辑器"
            value={value}
            server={'/api/xxxx'}
            max={1000}
            onChange={handleChange}
        />
);
`;


export const unControltEditor = `
import TextEditor from '@para-ui/core/TextEditor';

const ref = useRef<TextEditorRef>(null)

useEffect(() => {
    console.log('ref',ref.current)
    // 清空编辑器
    // ref.current?.clearEditor
    // 获取编辑器内容(html)
    // ref.current?.getContent()
    // 获取编辑器内容纯文本
    // ref.current?.getText()
    // 设置编辑内容
    // ref.current?.setContent('<p>232</p>')
    // 获取编辑器实例
    // ref.current?.getEditor()
},[])
return (
    <TextEditor
    label="富文本编辑器"
    server={'/api/xxxx'}
    defaultValue={value}
    ref={ref}
    max={1000}
/>
)
`;


export const uploadImgEditor = `
import TextEditor from '@para-ui/core/TextEditor';

const uploadImage:Partial<UpLoadImgConfig> = {
    server:'/api/xxxxx',
    base64LimitSize:5*1024 // 超过5kb的图片上传到服务器
}

const uploadVideo:Partial<UpLoadVideoConfig> = {
    server:'/api/xxxxx',
}


export interface UpLoadImgConfig {
    // server 图片上传的服务端地址
    server: string;
    // form-data fieldName ，默认值 'wangeditor-uploaded-image'
    fieldName: string;
    // 单个文件的最大体积限制，默认为 2M
    // 1 * 1024 * 1024（1M）
    maxFileSize: number;
    // 最多可上传几个文件，默认为 100
    maxNumberOfFiles: number;
    // 选择文件时的类型限制，默认为 ['image/*'] 。如不想限制，则设置为 []
    allowedFileTypes: string[];
    // 自定义上传参数，例如传递验证的 token 等。参数会被添加到 formData 中，一起上传到服务端。
    meta: object;
    // 将 meta 拼接到 url 参数中，默认 false
    metaWithUrl: boolean,
    // 自定义增加 http  header
    headers: object;
    // 跨域是否传递 cookie ，默认为 false
    withCredentials: boolean;
    // 超时时间，默认为 10 秒
    // 5 * 1000(5秒)
    timeout: number;
    // 小于该值就插入 base64 格式（而不上传），默认为 0
    // 5 * 1024(5kb)
    base64LimitSize: number;
    // 单个文件上传成功之后
    onSuccess: (file: File, res: any) => void;
    // 单个文件上传失败
    onFailed: (file: File, res: any) => void;
    // 上传进度回调
    onProgress: (progress: number) => void;
    // 用户自定义图片上传
    customUpload: (file: File, insertFn: InsertFnType) => void;
    // 用户自定义图片插入
    customInsert: (res: any, insertFn: InsertFnType) => void;
  }


return (
    <TextEditor
        label="富文本编辑器"
        value={value}
        max={1000}
        server={'/api/xxxx'}
        uploadImage={uploadImage}
        uploadVideo={uploadVideo}
        onChange={handleChange}
    />
)
`;
