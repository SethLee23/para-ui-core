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
    cropImage,
    loadingUpload,
    uploadResult,
    customAction,
    preview, customPreview, disableToolTip, imageUploadReadOnly, defaultFileUpload
} from './codeString';
import apiData, {imgCropApi, avatarPropsApi} from './api';
import {Post} from '@paraview/lib';
import EditOutline from '@para-ui/icons/EditOutline';
import BlacklistAudit from '@para-ui/icons/BlacklistAudit';
import Delete from '@para-ui/icons/Delete';
import PreviewOpen from "@para-ui/icons/PreviewOpen";
import './index.scss';

const {ImageUpload, Dragger, ImgCrop} = Upload;

//upload
const ParaUpload: FunctionComponent = () => {
    const [loading1, setLoading1] = React.useState(false)
    const [uploading, setUploading] = React.useState<boolean>(false);
    const [manualFileList, setManualFileList] = React.useState<UploadFile[]>([]);
    const [image, setImage] = React.useState<any>({
        imageUrl: '',
        imageName: ''
    });

    const [visible, setVisible] = React.useState(false);
    const [current, setCurrent] = React.useState(0)


    const defaultFileList2: UploadFile[] = [
        {
            uid: '1',
            url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
            name: '1.png'
        },
        {
            uid: '2',
            name: '2.png',
            type: 'image/png',
            status: 'error',
            url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
            response: 'Server Error 500', // custom error message to show
        },
        {
            uid: '3',
            url: 'https://gw.alipayobjects.com/zos/antfincdn/cV16ZqzMjW/photo-1473091540282-9b846e7965e3.webp',
            name: '3.png'
        },
        {
            uid: '4',
            name: '4.xlsx',
            url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.xlsx',
            type: 'xlsx'
        },


        {
            uid: '5',
            url: 'https://gw.alipayobjects.com/zos/antfincdn/LlvErxo8H9/photo-1503185912284-5271ff81b9a8.webp',
            name: '5.png'
        },
    ];

    const list: OperateBtnListProps[] = [
        {
            label: '预览',
            icon: <PreviewOpen/>,
            key: 'edit'
        },
        {
            label: '删除',
            key: 'delete',
            icon: <Delete />,
        }
    ]


    const clickBtn = (file: UploadFile, actions: IActions, item: OperateBtnListProps) => {
        console.log(file, actions.onRemove, item, 'clickBtn')
        if(item.key === 'delete') actions.onRemove(file)
        if(item.key === 'edit') actions.onPreview(file)
    }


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
            <CodeBox components={{Upload,Button,Message}} code={imageUploadReadOnly} title={'照片墙 readonly 模式'} description={'照片墙预览模式'}>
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
                    avatarProps={true}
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
                          <Dragger
                multiple={true}
                name={'file'}
                defaultFileList={defaultFileList}
                onChange={onChange}
                loading={loading1}
                customRequest={(e) => {
                    console.log('e:::', e)
                    setLoading1(true)
                    setTimeout(() => { setLoading1(false) }, 3000)
                }}
            />
            </CodeBox>

            <CodeBox code={uploadResult}
                     components={{Upload,Button,Message,ImageUpload,Dragger, EditOutline, BlacklistAudit, Delete}}
                     title={'上传结果'}
                     description={`①  成功:  显示对应图标、文件名、删除按钮②  失败:  显示赌赢图标、文件名 ( 红色高亮 )  +  后台返回错误提示, hover后显示 `}>
                <>
                    <h3>Upload</h3>
                    <br/>
                    <Upload
                        name={'file'}
                        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        onChange={onChange}
                        defaultFileList={defaultFileList2}
                    >
                        点击上传
                    </Upload>
                    <br/>
                    <br/>
                    <br/>
                    <h3>ImageUpload</h3>
                    <br/>
                    <Upload.ImageUpload
                        // action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        defaultFileList={defaultFileList2}
                        onChange={onChange}
                        stash
                    >
                        上传图片
                    </Upload.ImageUpload>
                    <br/>
                    <br/>
                    <br/>
                    <h3>Dragger</h3>
                    <br/>
                    <Upload.Dragger
                        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        multiple={true}
                        name={'file'}
                        defaultFileList={defaultFileList2}
                        onChange={onChange}
                    />
                </>
            </CodeBox>

            <CodeBox code={customAction}
                     components={{Upload,Button,Message,ImageUpload,Dragger, EditOutline, BlacklistAudit, Delete, PreviewOpen}}
                     title={'操作功能自定义'}
                     description={`使用场景: 新增其他操作按钮;按钮组数: <= 2个, 如刷新功能 ( 由产线自定义开发 ) `}>
                <>
                    <Upload
                        // disabledTooltip={'错误提示'}
                        name={'file'}
                        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        onChange={onChange}
                        defaultFileList={defaultFileList2}
                        operateBtnProps={(file, actions) => ({
                            list: file.status === 'error' ? [{
                                label: '删除',
                                key: 'delete',
                                icon: <Delete />,
                            }] : list,
                            onClick: (item) => clickBtn(file, actions, item)
                        })}
                        // onPreview={(file, event) => {
                        //     event?.preventDefault()
                        //     event?.stopPropagation()
                        // }}
                    >
                        点击上传
                    </Upload>
                </>
            </CodeBox>

            <CodeBox code={preview}
                     components={{Upload,Button,Message,ImageUpload,Dragger, EditOutline, BlacklistAudit, Delete, PreviewOpen}}
                     title={'预览'}
                     description={`- 按钮 / 卡片 点击文件名:  新开页面进行展示\r\n - 图片 直接预览`}>
                <>
                    <h3>Upload</h3>
                    <br/>
                    <Upload
                        name={'file'}
                        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        onChange={onChange}
                        defaultFileList={defaultFileList2}
                    >
                        点击上传
                    </Upload>
                    <br/>
                    <br/>
                    <br/>
                    <h3>ImageUpload</h3>
                    <br/>
                    <Upload.ImageUpload
                        defaultFileList={defaultFileList2}
                        onChange={onChange}
                        stash
                        accept='*'
                    >
                        上传文件
                    </Upload.ImageUpload>
                    <br/>
                    <br/>
                    <br/>
                </>
            </CodeBox>

            <CodeBox code={customPreview}
                     components={{Upload,Button,Message,ImageUpload,Dragger, EditOutline, BlacklistAudit, Delete, PreviewOpen}}
                     title={'自定义预览'}
                     description={`onPreview 自定义预览`}>
                <>
                    <h3>Upload</h3>
                    <br/>
                    <Upload
                        name={'file'}
                        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        onChange={onChange}
                        defaultFileList={defaultFileList2}
                        onPreview={(file, evt) => {
                            console.log(file)
                            // 阻止新开页面
                            evt?.preventDefault()
                            Message.success('自定义预览')
                            return false
                        }}
                    >
                        点击上传
                    </Upload>
                    <br/>
                    <br/>
                    <br/>
                    <h3>ImageUpload</h3>
                    <br/>
                    <Upload.ImageUpload
                        defaultFileList={defaultFileList2}
                        onChange={onChange}
                        stash
                        accept='*'
                        onPreview={(file, evt) => {
                            console.log(file)
                            // 阻止新开页面
                            evt?.preventDefault()
                            Message.success('自定义预览')
                            return false
                        }}
                    >
                        上传图片
                    </Upload.ImageUpload>
                    <br/>
                    <br/>
                    <br/>
                </>
            </CodeBox>

            <CodeBox code={disableToolTip}
                     components={{Upload,Button,Message,ImageUpload,Dragger, EditOutline, BlacklistAudit, Delete, PreviewOpen}}
                     title={'禁用'}
                     description={`禁用态`}>
                <>
                    <h3>Upload</h3>
                    <br/>
                    <Upload
                        disabled
                        disabledTooltip={'错误提示'}
                        name={'file'}
                        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        onChange={onChange}
                        defaultFileList={defaultFileList2}
                    >
                        点击上传
                    </Upload>
                    <br/>
                    <br/>
                    <br/>
                    <h3>ImageUpload</h3>
                    <br/>
                    <Upload.ImageUpload
                        disabled
                        disabledTooltip={{title: '错误提示'}}
                        // action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        defaultFileList={defaultFileList2}
                        onChange={onChange}
                        stash
                        accept='*'
                    >
                        上传图片
                    </Upload.ImageUpload>
                    <br/>
                    <br/>
                    <br/>
                    <h3>Dragger</h3>
                    <br/>
                    <Upload.Dragger
                        disabled
                        disabledTooltip={{title: '错误提示'}}
                        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        multiple={true}
                        name={'file'}
                        defaultFileList={defaultFileList2}
                        onChange={onChange}
                    />
                </>
            </CodeBox>

            <CodeBox code={defaultFileUpload}
                     components={{Upload,Button,Message,ImageUpload,Dragger, EditOutline, BlacklistAudit, Delete, PreviewOpen}}
                     title={'默认文件'}
                     description={`默认文件`}>
                <>
                    <h3>Upload</h3>
                    <br/>
                    <Upload
                        name={'file'}
                        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        onChange={onChange}
                        defaultFile={{url:  "/asset/add56.svg", name: "demo", uid: "7788666"}}
                    >
                        点击上传
                    </Upload>
                    <br/>
                    <br/>
                    <br/>
                    <h3>ImageUpload</h3>
                    <br/>
                    <Upload.ImageUpload
                        name={'file'}
                        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        onChange={onChange}
                        defaultFile={{url:  "/asset/add56.svg", name: "demo", uid: "7788666"}}
                    >
                        上传图片
                    </Upload.ImageUpload>
                    <br/>
                    <br/>
                    <br/>
                    <h3>Dragger</h3>
                    <br/>
                    <Upload.Dragger
                        name={'file'}
                        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                        onChange={onChange}
                        defaultFile={{url:  "/asset/add56.svg", name: "demo", uid: "7788666"}}
                    />
                </>
            </CodeBox>

            <APITable data={apiData}/>
            <APITable data={avatarPropsApi} showApi={false} subTitle={'AvatarProps'}/>
            <APITable data={imgCropApi} showApi={false} subTitle={'ImgCrop'}/>
        </div>
    );
};

export default ParaUpload;
