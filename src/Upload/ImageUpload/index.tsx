import React, { FunctionComponent, useEffect, useRef, useState, useMemo } from 'react';
import RcUpload from 'rc-upload';
import clsx from 'clsx';
import UploadIcon from '@para-ui/icons/UploadFile';
import LoadingIcon from '@para-ui/icons/Loading';
import EditOutline from '@para-ui/icons/EditOutline';
import { UploadProps, UploadFile, RcFile, IShowUploadList, BeforeUploadFileType } from '../interface';
import UploadList from '../UploadList';
import ErrorTip from '../ErroTip';
import Tooltip, { TooltipProps } from '../../Tooltip';
import useFormatMessage from '../../GlobalContext/useFormatMessage';
import localeJson from '../lang';
import { $prefixCls, $rcPrefixCls } from '../../GlobalContext/constant';

import './index.scss';

export type ImageUploadProps = Omit<UploadProps, 'type'> & {
    /** 默认图片 showUploadList为false时有效 */
    defaultImage?: {
        /** 图片地址 */
        imageUrl: string;
        /** 图片名称 */
        imageName?: string;
    };
    /** 用于控制这个组件只回显图片 不能上传和删除 */
    readonly?: boolean;
};

//ImageUpload
const ImageUpload: FunctionComponent<ImageUploadProps> = (props: ImageUploadProps) => {
    const {
        className,
        style,
        onStart,
        onSuccess,
        onError,
        onProgress,
        onRemove,
        beforeUpload,
        onChange,
        defaultFileList = [],
        fileList,
        showUploadList = true,
        maxCount,
        children = null,
        itemRender,
        showUploadError = false,
        stash = false,
        uploading = true,
        loading = false,
        showLoading: showLoadingProp = false,
        defaultImage,
        readonly,
        onPreview,
        actionRender,
        operateBtnProps,
        disabledTooltip,
        removeErrorTip,
        ...restProps
    } = props;
    const intl = useFormatMessage('Upload', localeJson);
    const [uploadFileList, setUploadFileList] = useState<UploadFile[]>(defaultFileList); //文件列表
    const [showLoading, setShowLoading] = useState<boolean>(false); //upload loading
    const [errTip, setErrTip] = useState<boolean>(false); //upload error tip
    const [avatar, setAvatar] = useState<{ imageUrl: string; imageName?: string }>({ imageUrl: '' }); //不显示列表时上传头像
    const { showRemoveIcon, removeIcon, showPreviewIcon, previewIcon } =
        typeof showUploadList === 'boolean' ? ({} as IShowUploadList) : showUploadList; //显示上传列表
    const { uploadErrorMsg = intl({ id: 'uploadError' }), leaveDelay = 2000 } =
        typeof showUploadError === 'boolean' ? {} : showUploadError; //错误信息提示
    const cropFileRef = useRef<RcFile>(); //裁剪文件
    const isAvatarMode = useMemo(
        () => !showUploadList && avatar.imageUrl && !showLoading,
        [showUploadList, avatar.imageUrl, showLoading]
    );

    useEffect(() => {
        setShowLoading(loading);
    }, [loading]);

    //复写属性
    const overrideProps = {
        accept: 'image/*',
        ...restProps,
        beforeUpload: async (file: RcFile, fileList: RcFile[]) => {
            if (restProps.action && showLoadingProp && uploading) setShowLoading(true);
            const result: any = await beforeUpload?.(file, fileList);
            if (result === false) {
                setShowLoading(false);
                return false;
            } else if (typeof result === 'object' && result) {
                if (result instanceof File || result instanceof Blob) return result;
                cropFileRef.current = result.cropFile;
                return result.isUpload;
            } else return true;
        },
        onStart(file: RcFile) {
            onStart?.(file);
        },
        onSuccess(response: any, file: RcFile, xhr: any) {
            setShowLoading(false);
            errTip && showErrTip(false);
            const nextFileList = updateFileList(file);
            onInternalChange(nextFileList);
            onSuccess?.(response, file, xhr);
        },
        onError(error: Error, response: any, file: RcFile & UploadFile) {
            setShowLoading(false);
            showErrTip(!!showUploadError);
            if (!showUploadError) {
                file.status = 'error';
                file.response = error?.message || uploadErrorMsg;
                const nextFileList = updateFileList(file);
                onInternalChange(nextFileList);
            }
            onError?.(error, response, file);
        },
        onProgress(e: { percent: number }, file: RcFile) {
            onProgress?.(e, file);
        },
        onBatchStart(fileList: { file: RcFile; parsedFile: Exclude<BeforeUploadFileType, boolean> }[]) {
            if (stash) {
                if (cropFileRef.current) {
                    const idx: number = fileList.findIndex((_: any) => _.file.uid === cropFileRef.current?.uid);
                    if (idx > -1) {
                        fileList.splice(idx, 1, { file: cropFileRef.current, parsedFile: cropFileRef.current });
                    }
                }
                const arr = fileList.map((_: any) => _.parsedFile || _.file);
                const mList = mergedFileList(arr);
                onInternalChange(mList);
            }
        }
    };

    //内部变化
    const onInternalChange = async (changedFileList: UploadFile[]) => {
        let cloneList = [...changedFileList];
        if (!showUploadList) {
            //不显示上传列表
            const file: UploadFile = cloneList.slice(-1)[0];
            if (file) {
                const imageUrl = await readerFileAsDataUrl(file);
                file.dataUrl = imageUrl;
                avatar.imageUrl = imageUrl;
                avatar.imageName = file.name;
                setAvatar({ ...avatar });
            }
            onChange?.([file]);
            return;
        }
        if (maxCount === 1) {
            cloneList = cloneList.slice(-1);
        } else if (maxCount) {
            cloneList = cloneList.slice(0, maxCount);
        }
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
                uid: file.uid,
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
    //读取dataUrl
    const readerFileAsDataUrl = async (file: UploadFile): Promise<string> => {
        return new Promise(resolve => {
            const fileReader = new FileReader();
            if (file.originFileObj) {
                fileReader.onload = () => {
                    resolve(fileReader.result as string);
                };
                fileReader.readAsDataURL(file.originFileObj);
            } else resolve('');
        });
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
        if (fileList) {
            setUploadFileList([...fileList]);
        }
    }, [fileList]);

    useEffect(() => {
        if (defaultImage) {
            setAvatar({ ...defaultImage });
        }
    }, [defaultImage]);

    //渲染上传列表
    const renderUploadList = () =>
        showUploadList && (
            <UploadList
                listType={'picture-card'}
                readonly={readonly}
                items={uploadFileList}
                showRemoveIcon={showRemoveIcon}
                removeIcon={removeIcon}
                showPreviewIcon={showPreviewIcon}
                previewIcon={previewIcon}
                onRemove={handleRemove}
                itemRender={itemRender}
                onPreview={onPreview}
                actionRender={actionRender}
                operateBtnProps={operateBtnProps}
            />
        );

    //渲染内容 avatar
    const renderUploadContent = () => {
        const avatarUploadNode = (
            <div className={'upload-img-wrapper'}>
                <img
                    src={avatar.imageUrl}
                    alt={avatar.imageName ?? ''}
                />
                {avatar.imageName && <span className={'upload-img-wrapper-name'}>{avatar.imageName}</span>}
                <span className={'upload-img-wrapper-action'}>
                    <EditOutline />
                </span>
            </div>
        );

        const uploadNode = (
            <>
                {showLoading ? (
                    <LoadingIcon className={'upload-image-loading'} />
                ) : (
                    <UploadIcon className={'upload-image-icon'} />
                )}
                <span className={clsx('upload-image-text', showLoading && 'upload-image-text-loading')}>
                    {showLoading ? intl({ id: 'uploading' }) : children}
                </span>
            </>
        );

        if (restProps.disabled && disabledTooltip && disabledTooltip?.title)
            return (
                <Tooltip followCursor {...(disabledTooltip || {})} disabled >
                    <div className="upload-image-select-tooltip-wrapper">{uploadNode}</div>
                </Tooltip>
            );
        if (isAvatarMode) {
            return avatarUploadNode;
        }
        return <>{uploadNode}</>;
    };

    //渲染上传控件
    const renderUploadSelector = () => {
        if (readonly) return null;
        return (
            <div className={clsx('upload-image-select', showLoading && 'upload-image-select-loading')}>
                <RcUpload
                    {...(overrideProps as any)}
                    prefixCls={`${$rcPrefixCls}-upload`}
                >
                    <div className={`${isAvatarMode ? 'is-avatar ' : ''}upload-image-picture-card`}>{renderUploadContent()}</div>
                </RcUpload>
                {errTip && !removeErrorTip && (
                    <ErrorTip
                        message={uploadErrorMsg}
                        className={`${$prefixCls}-upload-error-image`}
                    />
                )}
            </div>
        );
    };

    return (
        <div
            className={clsx(`${$prefixCls}-upload-image`, className)}
            style={style}
        >
            {renderUploadList()}
            {renderUploadSelector()}
        </div>
    );
};

export default ImageUpload;
