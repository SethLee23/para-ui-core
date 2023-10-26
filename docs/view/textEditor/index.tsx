import React, {FunctionComponent, useRef, useState, useEffect} from 'react';
import CodeBox from '../../components/codeBox';
import TextEditor, {TextEditorRef, UpLoadImgConfig, UpLoadVideoConfig} from 'src/TextEditor';
import Title from '../../components/title';
import {
    controltEditor,
    excludeControltEditor,
    unControltEditor,
    i18Editor,
    uploadImgEditor
} from './codeString';
import APITable from '../../components/apiTable';
import apiData from './api';
import './index.scss';


const ParaEditor: FunctionComponent = () => {

    const [value, setValue] = useState<string>('<p>hellow</p>');
    const [value2,setValue2] = useState<string>('<p>hellow</p>')
    const ref = useRef<TextEditorRef>(null);
    const handleChange = (value: string, text: string) => {
        setValue(value);
    };
    const handleChange2 = (value:string,text:string) => {
        setValue2(value)
    }



    const uploadImage: Partial<UpLoadImgConfig> = {
        base64LimitSize: 5 * 1024 // 超过5kb的图片上传到服务器
    }

    // 视频暂不支持转base64
    const uploadVideo: Partial<UpLoadVideoConfig> = {}


    useEffect(() => {
        // console.log('ref', ref.current);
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
    }, []);

    return <>
        <Title name={'富文本编辑器'}>代码演示</Title>
        <CodeBox components={{TextEditor,useState,useRef,useEffect}} code={controltEditor} title={'基本（受控）'} description={'受控组件的方式调用(请传入server地址，否则视频和图片插入可能会报错)'}>
            <TextEditor
                label="富文本编辑器"
                value={value}
                server={'/api/xxxx'}
                max={1000}
                onChange={handleChange}
            />
        </CodeBox>
        <CodeBox components={{TextEditor,useState,useRef,useEffect}} code={i18Editor} title={'国际化'} description={'国际化控制请传入in18'}>
            <TextEditor
                label="富文本编辑器"
                value={value}
                in18='en'
                server={'/api/xxxx'}
                max={1000}
                onChange={handleChange}
            />
        </CodeBox>
        <CodeBox components={{TextEditor,useState,useRef,useEffect}}  code={unControltEditor} title={'基本（非受控）'} description={'非受控组件的方式调用（请传入server地址，否则视频和图片插入可能会报错）'}>
            <TextEditor
                label="富文本编辑器"
                defaultValue={value}
                server={'/api/xxxx'}
                ref={ref}
                max={1000}
            />
        </CodeBox>
        <CodeBox components={{TextEditor,useState,useRef,useEffect}}  code={excludeControltEditor} title={'基本（非受控）'} description={'排除视频上传和图片上传功能'}>
            <TextEditor
                label="富文本编辑器"
                defaultValue={value}
                excludeKeys={['group-image','group-video']}
                server={'/api/xxxx'}
                ref={ref}
                max={1000}
            />
        </CodeBox>
        <CodeBox  components={{TextEditor,useState,useRef,useEffect}} code={uploadImgEditor}
            title={'图片和视频上传相关配置'}
            description={<>
                <p>插入图片和视频相关配置较为繁琐，组件内置默认超过2M图片以下转为Base64格式，超过2M则上传到服务器，
                   视频暂不支持转base64,可通过uploadImage和uploadVideo参数进行具体配置，
                    <a href="https://www.wangeditor.com/v5/menu-config.html#%E4%B8%8A%E4%BC%A0%E5%9B%BE%E7%89%87"
                        target="_blank">具体配置可查看</a></p>
            </>}
        >
            <TextEditor
                label="富文本编辑器"
                value={value2}
                server={'/api/xxxx'}
                max={1000}
                uploadImage={uploadImage}
                uploadVideo={uploadVideo}
                onChange={handleChange2}
            />
        </CodeBox>
        <APITable data={apiData} />
    </>;

};

export default ParaEditor;



