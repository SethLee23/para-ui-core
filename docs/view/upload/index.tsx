import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Upload from 'src/Upload';
import Button from 'src/Button';
import {Message} from 'src/Message';
import {UploadFile} from 'src/Upload/interface';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicUpload,
    imageUpload,
    alreadyUploadList,
    controlUpload,
    directoryUpload,
    manualUpload,
    dragUpload,
    updateAvatar,
    cropImage, loadingUpload
} from './codeString';
import apiData, {imgCropApi} from './api';
import {Post} from '@paraview/lib';
import './index.scss';

const {ImageUpload, Dragger, ImgCrop} = Upload;

//upload
const ParaUpload: FunctionComponent = () => {

    const [uploading, setUploading] = React.useState<boolean>(false);
    const [manualFileList, setManualFileList] = React.useState<UploadFile[]>([]);
    const [image, setImage] = React.useState<any>({
        imageUrl: '',
        imageName: ''
    });


    const onChange = (files: UploadFile[]) => {
        console.log('onChange:::', files);
        setManualFileList(files);
        // setImage(
        //     {
        //         imageUrl: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
        //     }
        // )
    };

    const defaultImageList: UploadFile[] = [{
        uid: '1',
        name: '1号.png',
        url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    }, {
        uid: '2',
        name: '这是2号选手.png',
        url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    }];

    const defaultFileList: UploadFile[] = [
        {
            uid: '1',
            name: 'xxx.png',
            type: 'image/png'
        },
        {
            uid: '2',
            name: 'yyy.png'
        },
        {
            uid: '3',
            name: 'zzz.png'
        }
    ];

    const [fileList, setFileList] = React.useState<UploadFile[]>([{
        uid: '-1',
        name: 'xxx.png'
    }]);

    const handleControlChange = (files: UploadFile[]) => {
        setFileList(files);
    };

    const handleUpload = async () => {
        const formData = new FormData();
        manualFileList.forEach((file: UploadFile) => {
            formData.append('files[]', file.originFileObj ?? '');
        });
        setUploading(true);
        const {err} = await Post({
            url: 'https://www.mocky.io/v2/5cc8019d300000980a055e76',
            data: formData,
            global: true
        });
        setUploading(false);
        if (err) {
            return Message.error('upload failed');
        }
        setManualFileList([]);
        Message.success('upload successfully');
    };

    return (
        <div className={'paraui-upload-demo'}>
            <Title name={'上传'}>代码演示</Title>
            <CodeBox components={{Upload,Button,Message}} code={basicUpload} title={'基本'} description={'经典款式，用户点击按钮弹出文件选择框。'}>
                <Upload
                    name={'file'}
                    action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                    onChange={onChange}
                >
                    点击上传
                </Upload>
            </CodeBox>
            <CodeBox components={{Upload,Button,Message}} code={imageUpload} title={'照片墙'} description={'用户可以上传图片并在列表中显示缩略图。'}>
                <ImageUpload
                    action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                    onChange={onChange}
                    defaultFileList={defaultImageList}
                >
                    上传图片
                </ImageUpload>
            </CodeBox>
            <CodeBox components={{Upload,Button,Message}} code={imageUpload} title={'照片墙 readonly 模式'} description={'照片墙预览模式'}>
                <ImageUpload
                    action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                    onChange={onChange}
                    defaultFileList={defaultImageList}
                    readonly={true}
                >
                    上传图片
                </ImageUpload>
            </CodeBox>
            <CodeBox components={{Upload,Button,Message,imageUpload}} code={updateAvatar} title={'更换头像'} description={'点击上传头像。'}>
                <ImageUpload
                    defaultImage={image}
                    showUploadList={false}
                    stash={true}
                    beforeUpload={(file) => false}
                    onChange={onChange}
                >
                    更换头像
                </ImageUpload>
            </CodeBox>
            <CodeBox components={{Upload,Button,Message}} code={cropImage} title={'上传前裁切图片'} description={'配合 ImgCrop 实现上传前裁切图片。'}>
                <p style={{marginBottom: 10}}>1. 基本用法</p>
                <ImgCrop rotate>
                    <ImageUpload
                        showUploadList={false}
                        stash={true}
                        beforeUpload={(file) => false}
                        onChange={onChange}
                    >
                        裁切图片
                    </ImageUpload>
                </ImgCrop>
                <br/>
                <br/>
                <p style={{marginBottom: 10}}>2. 无限制拖动与指定裁剪大小</p>
                <ImgCrop rotate
                         minZoom={0}
                         cropperProps={{restrictPosition: false}}
                         fixedCropSize={{width: 120, height: 120}}
                >
                    <ImageUpload
                        showUploadList={false}
                        stash={true}
                        beforeUpload={(file) => false}
                        onChange={onChange}
                    >
                        裁切图片
                    </ImageUpload>
                </ImgCrop>
            </CodeBox>
            <CodeBox components={{Upload,Button,Message}}  code={alreadyUploadList} title={'已上传的文件列表'} description={'使用 defaultFileList 设置已上传的内容。'}>
                <Upload
                    action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                    defaultFileList={defaultFileList}
                    onChange={onChange}
                >
                    上传文件
                </Upload>
            </CodeBox>
            <CodeBox components={{Upload,Button,Message}} code={controlUpload} title={'完全控制的上传列表'}
                     description={'使用 fileList 对列表进行完全控制，可以实现各种自定义功能。maxCount 限制上传数量'}>
                <Upload
                    action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                    fileList={fileList}
                    maxCount={3}
                    onChange={handleControlChange}
                >
                    上传文件
                </Upload>
            </CodeBox>
            <CodeBox components={{Upload,Button,Message}} code={directoryUpload} title={'文件夹上传'}
                     description={'支持上传一个文件夹里的所有文件'}>
                <Upload action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'} directory>
                    上传文件夹
                </Upload>
            </CodeBox>
            <CodeBox components={{Upload,Button,Message}} code={manualUpload} title={'手动上传'}
                     description={'beforeUpload 返回 false 后，手动上传文件。'}>
                <Upload
                    stash={true}
                    fileList={manualFileList}
                    beforeUpload={(file) => false}
                    onChange={onChange}
                >
                    手动上传
                </Upload>
                <Button
                    onClick={handleUpload}
                    disabled={manualFileList.length === 0}
                    loading={uploading}
                    style={{marginTop: 16}}
                >
                    {uploading ? 'Uploading' : 'Start Upload'}
                </Button>
            </CodeBox>
            <CodeBox components={{Upload,Button,Message}} code={dragUpload} title={'拖拽上传'}
                     description={`把文件拖入指定区域，完成上传，同样支持点击上传。设置 multiple 后，可以一次上传多个文件;
                     dragArea 属性可配置拖拽区域元素`}>
                <Dragger
                    action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                    multiple={true}
                    name={'file'}
                    defaultFileList={defaultFileList}
                    onChange={onChange}
                />
            </CodeBox>
            <CodeBox code={loadingUpload} components={{Upload,Button,Message,ImageUpload,Dragger}} title={'loading'}
                     description={`上传带loading`}>
            </CodeBox>

            <APITable data={apiData}/>
            <APITable data={imgCropApi} showApi={false} subTitle={'ImgCrop'}/>
        </div>
    );
};

export default ParaUpload;
