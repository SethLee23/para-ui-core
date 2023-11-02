/**
 * @author xh
 * @date 2022/9/13 3:05 PM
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

export const i18Editor = `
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
            in18='en'
            max={1000}
            onChange={handleChange}
        />
);
`;

export const excludeControltEditor = `
import TextEditor,{TextEditorRef} from '@para-ui/core/TextEditor';

const ref = useRef<TextEditorRef>(null)
const [value, setValue] = useState<string>('<p>hellow</p>')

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
    excludeKeys={['group-image','group-video']}
    defaultValue={value}
    ref={ref}
    max={1000}
/>
)
`;


export const unControltEditor = `
import TextEditor,{TextEditorRef} from '@para-ui/core/TextEditor';

const ref = useRef<TextEditorRef>(null)
const [value, setValue] = useState<string>('<p>hellow</p>');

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
import TextEditor,{UpLoadImgConfig,UpLoadVideoConfig} from '@para-ui/core/TextEditor';

const [value, setValue] = useState<string>('<p>hellow</p>');

const uploadImage:Partial<UpLoadImgConfig> = {
    server:'/api/xxxxx',
    base64LimitSize:5*1024 // 超过5kb的图片上传到服务器
}

const uploadVideo:Partial<UpLoadVideoConfig> = {
    server:'/api/xxxxx',
}

const handleChange = (value:string,text:string) => {
    setValue(value)
    console.log('value....',value)
    console.log('text.....',text)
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
