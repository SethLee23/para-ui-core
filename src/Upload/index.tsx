import React, { FunctionComponent, ReactNode, useEffect, useRef, useState } from 'react';
import RcUpload from 'rc-upload';
import clsx from 'clsx';
import UploadIcon from '@para-ui/icons/UploadFile';
import LoadingIcon from '@para-ui/icons/Loading';
import { UploadProps, UploadFile, RcFile, IShowUploadList, BeforeUploadFileType } from './interface';
import ImageUpload, { ImageUploadProps } from './ImageUpload';
import UploadList from './UploadList';
import Button from '../Button';
import Dragger, { DraggerProps } from './Dragger';
import ImgCrop, { ImgCropProps } from './ImgCrop';
import ErrorTip from './ErroTip';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import { $prefixCls, $rcPrefixCls } from '../GlobalContext/constant';
import Tooltip from '../Tooltip';
import {composeDefaultFile, composeDefaultFileList, processUploadFiles} from "./util";
import './index.scss';

//upload
const InternalUpload: FunctionComponent<UploadProps> = (props: UploadProps) => {
    const {
        type = 'select',
        className,
        style,
        onStart,
        onSuccess,
        onError,
        onProgress,
        onRemove,
        beforeUpload,
        onChange,
        onDrop,
        defaultFileList = [],
        fileList,
        showUploadList = true,
        maxCount,
        children = null,
        itemRender,
        showUploadError = false,
        size = 'large',
        stash = false,
        uploading = true,
        showLoading: showLoadingProp = true,
        loading = false,
        dragArea,
        disabledTooltip,
        operateBtnProps,
        actionRender,
        onPreview,
        removeErrorTip,
        defaultFile,
        height,
        ...restProps
    } = props;

    const intl = useFormatMessage('Upload', localeJson);
    const [uploadFileList, setUploadFileList] = useState<UploadFile[]>(composeDefaultFileList(defaultFileList, defaultFile)); //文件列表
    const [showLoading, setShowLoading] = useState<boolean>(false); //upload loading
    const [errTip, setErrTip] = useState<boolean>(false); //upload error tip
    const { showRemoveIcon, removeIcon, showPreviewIcon, previewIcon } =
        typeof showUploadList === 'boolean' ? ({} as IShowUploadList) : showUploadList; //显示上传列表
    const { uploadErrorMsg = intl({ id: 'uploadError' }), leaveDelay = 3000 } =
        typeof showUploadError === 'boolean' ? {} : showUploadError; //错误信息提示
    const [dragState, setDragState] = useState<string>('drop'); //拖拽状态
    const curFileRef = useRef<RcFile | null>(); //正上传文件
    const recordNonAcceptFileRef = useRef<any>(); //记录非accept推荐文件

    //复写属性
    const overrideProps = {
        ...restProps,
        beforeUpload(file: RcFile, fileList?: RcFile[]) {
            if (restProps.action && (showLoadingProp && uploading)) {
                setShowLoading(true);
                curFileRef.current = file;
            }
            const val = beforeUpload?.(file, fileList);
            if (val === false) {
                setShowLoading(false);
                curFileRef.current = null;
                return false;
            } else if (val instanceof Promise) return val;
            else return true;
        },
        onStart(file: RcFile) {
            onStart?.(file);
        },
        onSuccess(response: any, file: RcFile, xhr?: any) {
            setShowLoading(false);
            curFileRef.current = null;
            errTip && showErrTip(false);
            const nextFileList = updateFileList(file);
            onInternalChange(nextFileList);
            onSuccess?.(response, file, xhr);
        },
        onError(error: Error, response: any, file: RcFile & UploadFile) {
            setShowLoading(false);
            curFileRef.current = null;
            showErrTip(!!showUploadError);
            if (!showUploadError) {
                file.status = 'error';
                file.response = error?.message || uploadErrorMsg;
                const nextFileList = updateFileList(file);
                onInternalChange(nextFileList);
            }
            onError?.(error, response, file);
        },
        onProgress(e: { percent: number }, file?: RcFile) {
            onProgress?.(e, file);
        },
        onBatchStart(fileList: { file: RcFile; parsedFile: Exclude<BeforeUploadFileType, boolean> }[]) {
            if (stash) {
                const arr = fileList.map((_: any) => _.file);
                if (type === 'drag' && restProps.accept && recordNonAcceptFileRef.current) {
                    arr.push(recordNonAcceptFileRef.current);
                    recordNonAcceptFileRef.current = null;
                }
                const mList = mergedFileList(arr);
                onInternalChange(mList);
            }
        }
    };

    //内部变化
    const onInternalChange = (changedFileList: UploadFile[]) => {
        let cloneList = [...changedFileList];
        // Cut to match count
        cloneList =  processUploadFiles(maxCount, cloneList, defaultFile);
        onChange?.(cloneList);
        setUploadFileList(cloneList);
    };

    //更新文件列表
    const updateFileList = (file: RcFile) => {
        const cloneList = [...uploadFileList];
        const fileObj: UploadFile = {
            ...file,
            lastModified: file.lastModified,
            lastModifiedDate: file.lastModifiedDate,
            name: file.name,
            size: file.size,
            type: file.type,
            uid: file.uid,
            originFileObj: file
        };
        return cloneList.concat(fileObj);
    };

    //合并文件列表
    const mergedFileList = (fileList: RcFile[]) => {
        const cloneList = [...uploadFileList];
        const newFileList = fileList.map((file: RcFile) => {
            return {
                ...file,
                lastModified: file.lastModified,
                lastModifiedDate: file.lastModifiedDate,
                name: file.name,
                size: file.size,
                type: file.type,
                uid: file.uid || `rc-upload-${Date.now()}`,
                originFileObj: file
            };
        });
        return cloneList.concat(newFileList);
    };

    //删除文件
    const handleRemove = (file: UploadFile) => {
        Promise.resolve(typeof onRemove === 'function' ? onRemove(file) : onRemove).then(ret => {
            // Prevent removing file
            if (ret === false) return;
            const idx: number = uploadFileList.findIndex((_: UploadFile) => _.uid === file.uid);
            if (idx > -1) uploadFileList.splice(idx, 1);
            onInternalChange(uploadFileList);
        });
    };

    //拖拽区域
    const onFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setDragState(e.type);
        if (e.type === 'drop') {
            onDrop?.(e);
            //拖拽且设置accept
            if (type === 'drag' && restProps.accept) {
                const dropFile = e.dataTransfer?.files?.[0] as RcFile;
                if (dropFile) {
                    const reg = new RegExp(restProps.accept, 'ig');
                    if (!reg.test(dropFile.type)) {
                        recordNonAcceptFileRef.current = dropFile;
                    }
                }
            }
        }
    };

    //显示错误提示
    const showErrTip = (flag: boolean) => {
        setErrTip(flag);
        if (leaveDelay < 0) return;
        setTimeout(() => {
            setErrTip(false);
        }, leaveDelay);
    };

    useEffect(() => {
        const newDefaultFile = composeDefaultFile(defaultFile)
        if(newDefaultFile && !fileList?.length) {
            setUploadFileList([newDefaultFile]);
        } else if (fileList) {
            setUploadFileList([...fileList]);
        }
    }, [fileList, defaultFile]);

    useEffect(() => {
        setShowLoading(loading)
    }, [loading])

    //渲染上传列表
    const renderUploadList = () =>
        showUploadList && (
            <UploadList
                listType={'text'}
                items={uploadFileList}
                showRemoveIcon={showRemoveIcon}
                removeIcon={removeIcon}
                onRemove={handleRemove}
                itemRender={itemRender}
                operateBtnProps={operateBtnProps}
                actionRender={actionRender}
                onPreview={onPreview}
                showPreviewIcon={showPreviewIcon}
                previewIcon={previewIcon}
            />
        );

    //渲染上传按钮
    const renderButton = () => {
        let icon: ReactNode = <UploadIcon />;
        let text: ReactNode = children;
        if (showLoading) {
            text = intl({ id: 'uploading' });
        }

        return (
            <Button
                disabled={props.disabled}
                toolTipTitle={disabledTooltip}
                variant={'outlined'}
                size={size}
                startIcon={icon}
                loading={showLoading}
                className={clsx(showLoading && `${$prefixCls}-button-loading`)}
            >
                {text}
            </Button>
        );
    };

    //渲染拖拽区域
    const renderDragArea = () => {
        const icon: ReactNode = <UploadIcon />;
        const text: ReactNode = intl({ id: 'clickUploadFile' });
        const hint: ReactNode = intl({ id: 'dragFileUpload' });
        let { areaIcon = icon, areaText = text, areaDesc = hint } = dragArea ?? {};
        console.log('areaIcon', areaIcon);
        console.log('areaText', areaText);
        console.log('areaDesc', areaDesc);

        if (showLoading) {
            areaIcon = <LoadingIcon className={'upload-drag-loading'} />;
            areaText = (
                <span className={'upload-drag-text-loading'}>
                    <span className="upload-drag-text-filename">{curFileRef.current?.name}</span>
                    {intl({ id: 'uploading' })}...
                </span>
            );
        }

        const dragNode = (<>{children ? (
            children
        ) : (
            <>
                {areaIcon && <p className="upload-drag-icon">{areaIcon}</p>}
                {areaText && <p className={'upload-drag-text'}>{areaText}</p>}
                {!showLoading && areaDesc && <p className="upload-drag-hint">{areaDesc}</p>}
            </>
        )}</>)

        if (restProps.disabled && disabledTooltip && disabledTooltip?.title)
        return (
            <Tooltip followCursor {...(disabledTooltip || {})} disabled>
                 <div style={{height}} className={'upload-drag-container'}>{dragNode}</div>
            </Tooltip>
        );

        return (
            <div style={{height}} className={'upload-drag-container'}>
                {dragNode}
            </div>
        );
    };

    //拖拽上传
    if (type === 'drag') {
        const dragCls = clsx(`${$prefixCls}-upload-drag`, className, {
            [`${$prefixCls}-upload-drag-loading`]: showLoading,
            [`${$prefixCls}-upload-drag-hover`]: dragState === 'dragover'
        });
        return (
            <div
                className={dragCls}
                onDrop={onFileDrop}
                onDragOver={onFileDrop}
                onDragLeave={onFileDrop}
            >
                <RcUpload
                    {...(overrideProps as any)}
                    prefixCls={`${$rcPrefixCls}-upload`}
                >
                    {renderDragArea()}
                </RcUpload>
                {renderUploadList()}
                {errTip && !removeErrorTip && (
                    <ErrorTip
                        message={uploadErrorMsg}
                        className={`${$prefixCls}-upload-error-drag`}
                    />
                )}
            </div>
        );
    }

    const makeCls = clsx(`${$prefixCls}-upload`, className, showLoading && `${$prefixCls}-upload-loading`);

    return (
        <div
            className={makeCls}
            style={style}
        >
            <RcUpload
                {...(overrideProps as any)}
                prefixCls={`${$rcPrefixCls}-upload`}
            >
                {renderButton()}
                {errTip && <ErrorTip message={uploadErrorMsg} />}
            </RcUpload>
            {renderUploadList()}
        </div>
    );
};

type MergedUploadType = typeof InternalUpload & {
    ImageUpload: typeof ImageUpload;
    Dragger: typeof Dragger;
    ImgCrop: typeof ImgCrop;
};
const Upload = InternalUpload as MergedUploadType;
Upload.ImageUpload = ImageUpload;
Upload.Dragger = Dragger;
Upload.ImgCrop = ImgCrop;

export type { UploadProps, ImageUploadProps, DraggerProps, ImgCropProps };
export default Upload;
