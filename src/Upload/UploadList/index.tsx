import React, { FunctionComponent, useEffect, useState } from 'react';
import DeleteIcon from '@para-ui/icons/Delete';
import TextIcon from '@para-ui/icons/Text';
import PhotoIcon from '@para-ui/icons/Photo';
import { UploadListProps, UploadFile } from '../interface';
import clsx from 'clsx';
import { $prefixCls } from '../../GlobalContext/constant';
import './index.scss';

//UploadList
export const UploadList: FunctionComponent<UploadListProps> = (props: UploadListProps) => {
    const { listType = 'text', items = [], onRemove, showRemoveIcon = true, removeIcon, itemRender, readonly } = props;

    const [uploadList, setUploadList] = useState<UploadFile[]>([]);

    //处理删除
    const handleRemove = (file: UploadFile, evt: React.MouseEvent) => {
        evt.stopPropagation();
        onRemove?.(file);
    };

    //渲染列表actions
    const renderActions = (file: UploadFile) => {
        return (
            showRemoveIcon &&
            !readonly && (
                <span
                    className={'upload-list-actions'}
                    onClick={(evt: React.MouseEvent) => handleRemove(file, evt)}
                >
                    {removeIcon || <DeleteIcon />}
                </span>
            )
        );
    };

    //文件列表 text
    const renderFileListText = () => {
        if (!uploadList?.length) return null;
        return uploadList.map((file: UploadFile, idx: number) => {
            if (itemRender)
                //自定义渲染
                return itemRender(file, uploadList);
            const isImage: boolean = !!file.type?.includes('image/');
            return (
                <div
                    className={'upload-list-item'}
                    key={idx}
                >
                    <div className={'upload-list-item-info'}>
                        <span className={'upload-list-text'}>
                            <span
                                className={clsx(
                                    'upload-list-fileicon',
                                    showRemoveIcon && 'upload-list-fileicon-active'
                                )}
                            >
                                {isImage ? <PhotoIcon /> : <TextIcon />}
                            </span>
                            {renderActions(file)}
                            <span className={'upload-list-text-name'}>{file.name}</span>
                        </span>
                    </div>
                </div>
            );
        });
    };

    //文件列表 picture-card
    const renderFileListPicture = () => {
        if (!uploadList?.length) return null;
        return uploadList.map((file: UploadFile, idx: number) => {
            if (itemRender)
                //自定义渲染
                return itemRender(file, uploadList);
            return (
                <div
                    className={`upload-list-picture-item ${readonly ? 'upload-list-picture-item-readonly' : ''}`}
                    key={idx}
                >
                    <img
                        src={file.dataUrl || file.url}
                        alt={file.name}
                    />
                    <span
                        className={'upload-list-picture-name'}
                        title={file.name}
                    >
                        {file.name}
                    </span>
                    {renderActions(file)}
                </div>
            );
        });
    };

    //处理文件
    const handleFileFormat = async () => {
        if (!items?.length) return setUploadList([]);
        //读取file as DataUrl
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

        for (const file of items) {
            if (file.originFileObj) {
                const dataUrl: string = await readerFileAsDataUrl(file);
                file.dataUrl = dataUrl;
            }
        }
        setUploadList([...items]);
    };

    useEffect(() => {
        if (listType === 'picture-card') handleFileFormat();
        else
            setUploadList((pre: UploadFile[]) => {
                if (items) return [...items];
                return pre;
            });
    }, [items]);

    return (
        <>
            {listType === 'text' ? (
                <section className={`${$prefixCls}-upload-list-text`}>{renderFileListText()}</section>
            ) : (
                <section className={`${$prefixCls}-upload-list-picture`}>{renderFileListPicture()}</section>
            )}
        </>
    );
};

export default UploadList;
