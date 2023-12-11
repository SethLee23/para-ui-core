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
        点击上传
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

        <p style={{marginBottom: 10}}> 2. 无限制拖动与指定裁剪大小</p>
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
