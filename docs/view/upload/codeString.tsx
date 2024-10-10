/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicUpload = `
import Upload from '@para-ui/core/Upload';
import {UploadFile} from '@para-ui/core/Upload/interface';

const onChange = (files: UploadFile[]) => {
    console.log('onChange:::', files);
};

return(
    <>
        <Upload
        name={'file'}
        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
        onChange={onChange}
        >
        上传文件
        </Upload>
    </>
)
`;

export const imageUpload = `
import Upload from '@para-ui/core/Upload';
import {UploadFile} from '@para-ui/core/Upload/interface';

const {ImageUpload} = Upload;

const defaultImageList: UploadFile[] = [{
    uid: '1',
    name: '1号.png',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
}, {
    uid: '2',
    name: '这是2号选手.png',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
}];

const onChange = (files: UploadFile[]) => {
    console.log('onChange:::', files);
};

return(
    <>
        <ImageUpload
        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
        defaultFileList={defaultImageList}
        onChange={onChange}
        >
        上传图片
        </ImageUpload>
    </>
)
`;
export const imageUploadReadOnly = `
import Upload from '@para-ui/core/Upload';
import {UploadFile} from '@para-ui/core/Upload/interface';

const {ImageUpload} = Upload;

const defaultImageList: UploadFile[] = [{
    uid: '1',
    name: '1号.png',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
}, {
    uid: '2',
    name: '这是2号选手.png',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
}];

const onChange = (files: UploadFile[]) => {
    console.log('onChange:::', files);
};

return(
    <>
        <ImageUpload
        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
        defaultFileList={defaultImageList}
        onChange={onChange}
        readonly
        >
        上传图片
        </ImageUpload>
    </>
)
`;

export const updateAvatar = `
import Upload from '@para-ui/core/Upload';
import {UploadFile} from '@para-ui/core/Upload/interface';

const {ImageUpload} = Upload;

const onChange = (files: UploadFile[]) => {
    console.log('onChange:::', files);
};

return(
    <>
        <ImageUpload
            defaultImage={{
                imageUrl: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
                imageName: 'avatar'
            }}
            avatarProps={true}
            showUploadList={false}
            stash={true}
            beforeUpload={(file) => false}
            onChange={onChange}
            >
            更换头像
        </ImageUpload>
    </>
)
`;


export const cropImage = `
import Upload from '@para-ui/core/Upload';
import {UploadFile} from '@para-ui/core/Upload/interface';

const {ImageUpload,ImgCrop} = Upload;

const onChange = (files: UploadFile[]) => {
    console.log('onChange:::', files);
};

return(
    <>
        <p style={{marginBottom: 10}}> 1. 基本用法 </p>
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

 <br/> <br/> <br/>
        <p style={{marginBottom: 10}}> 2. 自定义裁剪区域尺寸 / 放大缩小快捷点位置 / 放大缩小快捷点百分比</p>
        <ImgCrop rotate
                minZoom={0}
                cropperProps={{restrictPosition: false}}
                fixedCropSize={{width: 120, height: 120}}
                rotateMarks={{ '0': '' }}
                zoomMarks={{ '0.5': '', '1.5': '', '2.5': '' }}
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
    </>
)
`;

export const alreadyUploadList = `
import Upload from '@para-ui/core/Upload';
import {UploadFile} from '@para-ui/core/Upload/interface';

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

const onChange = (files: UploadFile[]) => {
    console.log('onChange:::', files);
};

return(
    <>
        <Upload
        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
        defaultFileList={defaultFileList}
        onChange={onChange}
        >
        上传文件
        </Upload>
    </>
)
`;

export const controlUpload = `
import Upload from '@para-ui/core/Upload';
import {UploadFile} from '@para-ui/core/Upload/interface';

const [fileList, setFileList] = React.useState<UploadFile[]>([{
    uid: '-1',
    name: 'xxx.png'
}]);

const onChange = (files: UploadFile[]) => {
   setFileList(files);
};

return(
    <>
        <Upload
        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
        fileList={fileList}
        maxCount={3}
        onChange={onChange}
        >
        上传文件
        </Upload>
    </>
)
`;

export const directoryUpload = `
import Upload from '@para-ui/core/Upload';

return(
    <>
        <Upload action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'} directory>
        上传文件夹
        </Upload>
    </>
)
`;

export const manualUpload = `
import Upload from '@para-ui/core/Upload';
import Button from '@para-ui/core/Button';
import {UploadFile} from '@para-ui/core/Upload/interface';
import {Post} from '@paraview/lib';

const [uploading, setUploading] = React.useState<boolean>(false);
const [manualFileList, setManualFileList] = React.useState<UploadFile[]>([]);

const onChange = (files: UploadFile[]) => {
    setManualFileList(files);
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

return(
    <>
        <Upload
        stash={true}
        fileList={manualFileList}
        beforeUpload={(file: any) => false}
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
    </>
)
`;

export const dragUpload = `
import Upload from '@para-ui/core/Upload';
import {UploadFile} from '@para-ui/core/Upload/interface';

const {Dragger} = Upload;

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

const onChange = (files: UploadFile[]) => {
   console.log('onChange:::', files);
};

return(
    <>
        <Dragger
        action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
        multiple={true}
        name={'file'}
        defaultFileList={defaultFileList}
        onChange={onChange}
        />
    </>
)
`;



export const loadingUpload = `
import {Dragger} from "@para-ui/core/Upload";

const [loading1, setLoading1] = React.useState(false)
    
    return (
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
    )
`

// 上传结果
export const uploadResult = `
import Upload from "@para-ui/core/Upload";
import EditOutline from '@para-ui/icons/EditOutline';
import BlacklistAudit from '@para-ui/icons/BlacklistAudit';
import Delete from '@para-ui/icons/Delete';

 const [visible, setVisible] = React.useState(false);
    const [current, setCurrent] = React.useState(0)

    const onChange = (files: UploadFile[]) => {
        console.log('onChange:::', files);
    };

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
            label: '编辑',
            icon: <EditOutline />,
            key: 'edit'
        },
        {
            label: '删除',
            key: 'delete',
            icon: <Delete />,
        },
        // {
        //     label: '清理',
        //     icon: <Accelerate />
        // },
        // {
        //     label: '清理清理清理清理清理',
        //     icon: <Accelerate />
        // },
        // {
        //     label: '清理禁用',
        //     disabled: true,
        //     icon: <Accelerate />
        // },
        // {
        //     label: '清理',
        //     icon: <Accelerate />
        // }
    ]


    const clickBtn = (file: UploadFile, actions: IActions, item: OperateBtnListProps) => {
        console.log(file, actions.onRemove, item, 'clickBtn')
        if(item.key === 'delete') actions.onRemove(file)
        if(item.key === 'edit') actions.onPreview(file)
    }
    
    
    return ( <>
    <h3>Upload</h3>
     <br/>
                   <Upload
                       name={'file'}
                       action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                       onChange={onChange}
                       defaultFileList={defaultFileList2}
                   >
                       上传文件
                   </Upload>
                   <br/>
                   <br/>
                   <br/>
                   <h3>ImageUpload</h3>
                    <br/>
                   <Upload.ImageUpload
                       action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                       defaultFileList={defaultFileList2}
                       onChange={onChange}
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
               </>)
`

// 自定义操作列
export const customAction = `
import Upload from "@para-ui/core/Upload";
import EditOutline from '@para-ui/icons/EditOutline';
import Delete from '@para-ui/icons/Delete';
import PreviewOpen from "@para-ui/icons/PreviewOpen";

 const [visible, setVisible] = React.useState(false);
    const [current, setCurrent] = React.useState(0)

    const onChange = (files: UploadFile[]) => {
        console.log('onChange:::', files);
    };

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
    
    
    return ( <>
                   <Upload
                       disabledTooltip={'错误提示'}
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
                       onPreview={(file, event) => {
                           event?.preventDefault()
                           event?.stopPropagation()
                       }}
                   >
                       上传文件
                   </Upload>
               </>)`

// 预览
export const preview = `
import Upload from "@para-ui/core/Upload";
import EditOutline from '@para-ui/icons/EditOutline';
import Delete from '@para-ui/icons/Delete';
import PreviewOpen from "@para-ui/icons/PreviewOpen";

 const [visible, setVisible] = React.useState(false);
    const [current, setCurrent] = React.useState(0)

    const onChange = (files: UploadFile[]) => {
        console.log('onChange:::', files);
    };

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
    
    
    return ( <>
    <h3>Upload</h3>
     <br/>
                   <Upload
                       name={'file'}
                       action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                       onChange={onChange}
                       defaultFileList={defaultFileList2}
                   >
                       上传文件
                   </Upload>
                   <br/>
                   <br/>
                   <br/>
                   <h3>ImageUpload</h3>
                    <br/>
                   <Upload.ImageUpload
                       action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                       defaultFileList={defaultFileList2}
                       onChange={onChange}
                       accept='*'
                   >
                       上传文件
                   </Upload.ImageUpload>
                   <br/>
                   <br/>
                   <br/>
               </>)
`

export const customPreview =  `
import Upload from "@para-ui/core/Upload";
import EditOutline from '@para-ui/icons/EditOutline';
import Delete from '@para-ui/icons/Delete';
import PreviewOpen from "@para-ui/icons/PreviewOpen";

 const [visible, setVisible] = React.useState(false);
    const [current, setCurrent] = React.useState(0)

    const onChange = (files: UploadFile[]) => {
        console.log('onChange:::', files);
    };

   const defaultFileList2: UploadFile[] = [
        {
            uid: '1',
            url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
            name: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png'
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
    
    
    return ( <>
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
                       上传文件
                   </Upload>
                   <br/>
                   <br/>
                   <br/>
                   <h3>ImageUpload</h3>
                    <br/>
                   <Upload.ImageUpload
                       defaultFileList={defaultFileList2}
                       action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                       onChange={onChange}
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
               </>)
`

// 图片裁剪
export const disableToolTip =  `import Upload from "@para-ui/core/Upload";
import EditOutline from '@para-ui/icons/EditOutline';
import Delete from '@para-ui/icons/Delete';
import PreviewOpen from "@para-ui/icons/PreviewOpen";

 const [visible, setVisible] = React.useState(false);
    const [current, setCurrent] = React.useState(0)

    const onChange = (files: UploadFile[]) => {
        console.log('onChange:::', files);
    };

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
    
    
    return ( <>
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
                       上传文件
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
               </>)`

export const defaultFileUpload = `
import Upload from "@para-ui/core/Upload";
import EditOutline from '@para-ui/icons/EditOutline';
import Delete from '@para-ui/icons/Delete';
import PreviewOpen from "@para-ui/icons/PreviewOpen";

const onChange = (files: UploadFile[]) => {
        console.log('onChange:::', files);
    };
 
 return (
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
 )
`
