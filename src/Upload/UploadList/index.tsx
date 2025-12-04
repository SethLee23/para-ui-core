import React, { FunctionComponent, useEffect, useMemo, useState, useRef } from 'react';
import clsx from 'clsx';
import DeleteIcon from '@para-ui/icons/Delete';
import DocumentIcon from "@para-ui/icons/Document";
import PhotoIcon from '@para-ui/icons/Photo';
import Delete from '@para-ui/icons/Delete';
import PreviewOpen from "@para-ui/icons/PreviewOpen";
import WarningCircleIcon from '@para-ui/icons/WarningCircle';
import { UploadListProps, UploadFile } from '../interface';
import Tooltip from '../../Tooltip';
import AutoTips from '../../AutoTips';
import Image from '../../Image';
import OperateBtn, { OperateBtnListProps } from '../../OperateBtn';
import { $prefixCls } from '../../GlobalContext/constant';
import { isImageUrl } from '../util';
import Button from '../../Button';
import './index.scss';

const FileIcon = (props: {className: string}) => {
    const {className='upload-list-picture-file'} = props

    return (
        <svg viewBox="0 0 180 180" className={'upload-list-picture-file'}>
            {/*<defs>*/}
            {/*    <style>.a{fill:none;}.b{opacity:0.4;}.c{fill:#2e65e6;}.d{fill:#5783eb;}.e{fill:#ffb900;}.f{fill:#fff;}</style>*/}
            {/*</defs>*/}
            <rect className="upload-list-picture-filea" width="180" height="180"/>
            <g className="upload-list-picture-fileb" transform="matrix(0.985, -0.174, 0.174, 0.985, 10.889, 34.798)">
                <path className="upload-list-picture-filec"
                      d="M4.016,0h51.2c2.218,0,3.88,1.27,4.671,3.906L63,14.175H0V3.91A3.964,3.964,0,0,1,4.016,0Z"
                      transform="translate(0 0)"/>
                <path className="upload-list-picture-filed" d="M0,0H122a4,4,0,0,1,4,4V116.15a4,4,0,0,1-4,4H4a4,4,0,0,1-4-4V0A0,0,0,0,1,0,0Z"
                      transform="translate(0 14.175)"/>
                <rect className="upload-list-picture-filee" width="8.825" height="8.825" rx="4" transform="translate(23.533 32.805)"/>
                <rect className="upload-list-picture-filef" width="78.934" height="7.875" rx="3.938" transform="translate(23.533 48.984)"/>
                <rect className="upload-list-picture-filef" width="25.739" height="7.875" rx="3.938" transform="translate(23.533 65.163)"/>
                <rect className="upload-list-picture-filef" width="62.755" height="7.875" rx="3.938" transform="translate(39.712 32.805)"/>
            </g>
            <g transform="translate(36 23.151)">
                <path className="upload-list-picture-filec"
                      d="M4.016,0h51.2c2.218,0,3.88,1.27,4.671,3.906L63,14.175H0V3.91A3.964,3.964,0,0,1,4.016,0Z"/>
                <path className="upload-list-picture-filed" d="M0,0H122a4,4,0,0,1,4,4V121.55a4,4,0,0,1-4,4H4a4,4,0,0,1-4-4V0A0,0,0,0,1,0,0Z"
                      transform="translate(0 14.175)"/>
                <rect className="upload-list-picture-filee" width="8.825" height="8.825" rx="4" transform="translate(23.533 32.805)"/>
                <rect className="upload-list-picture-filef" width="78.934" height="7.875" rx="3.938" transform="translate(23.533 48.984)"/>
                <rect className="upload-list-picture-filef" width="25.739" height="7.875" rx="3.938" transform="translate(23.533 65.163)"/>
                <rect className="upload-list-picture-filef" width="62.755" height="7.875" rx="3.938" transform="translate(39.712 32.805)"/>
            </g>
        </svg>
    )
}
//UploadList
export const UploadList: FunctionComponent<UploadListProps> = (props: UploadListProps) => {
    const {
        listType = 'text',
        items = [],
        onRemove,
        showRemoveIcon = true,
        showPreviewIcon = true,
        previewIcon,
        removeIcon,
        itemRender,
        readonly,
        operateBtnProps,
        actionRender,
        onPreview,
        disabled
    } = props;

    const [uploadList, setUploadList] = useState<UploadFile[]>([]);
    const [visible, setVisible] = useState(false);
    const [current, setCurrent] = useState(0);
    const ref = useRef(null);

    //处理删除
    const handleRemove = (file: UploadFile, evt: React.MouseEvent) => {
        evt.stopPropagation();
        onRemove?.(file);
    };

    const isError = (file: UploadFile) => file.status === 'error';

    const onImageError = (file: UploadFile) => {
        if (file.status === 'error') return;
        file.status = 'error';
        setUploadList([...uploadList]);
    }

    const previewItems = useMemo(() => {
        const originItems = items?.filter(item => isImageUrl(item) && !isError(item));
        return {
            items: originItems?.map(i => i.url || i.thumbUrl)?.filter(i => !!i) as string[] || [],
            originItems: originItems
        };
    }, [items]);

    const getCurrent = (file: UploadFile) => {
        return previewItems.originItems.findIndex(i => i.uid === file.uid);
    };

    // 处理预览
    const handlePreview = async (file: UploadFile, e?: React.MouseEvent) => {
        const shouldPreview = await onPreview?.(file, e);
        if (shouldPreview === false) return;
        const currentIndex = getCurrent(file);
        if (currentIndex === -1) return;
        setCurrent(currentIndex);
        setVisible(true);
    };

    // 图片墙操作按钮
    const pictureCardAction = (file: UploadFile) => {
        const list: OperateBtnListProps[] = [];

        if (isImageUrl(file) && !isError(file) && showPreviewIcon) list.push({ icon: previewIcon || <PreviewOpen />, key: 'view' });
        if (showRemoveIcon && !readonly && !file.isDefault) list.push({ icon: removeIcon || <Delete />, key: 'delete', disabled, className: disabled ? 'upload-list-actions-delete-disabled' : '' });

        if(!list.length) return null;

        const onClick = (item: OperateBtnListProps, e: React.MouseEvent) => {
            if (item.key === 'view') handlePreview(file, e);
            if (item.key === 'delete') handleRemove(file, e);
        };

        return (
            <OperateBtn
                className={'upload-list-actions'}
                showNum={2}
                list={list}
                onClick={onClick}
            />
        );
    };

    //渲染列表actions
    const renderActions = (file: UploadFile) => {
        const actions = { onRemove: () => onRemove?.(file), onPreview: () => handlePreview(file) }
        if (actionRender) return actionRender(file, actions);
        if (operateBtnProps)
            return (
                <OperateBtn
                    className={'upload-list-actions'}
                    showNum={2}
                    {...operateBtnProps(file, actions)}
                />
            );
        if (listType === 'picture-card') return pictureCardAction(file);

        return (
            !readonly && !file.isDefault && (
                <div className={'upload-list-actions'}>
                    {showRemoveIcon && (
                        <Button.IconButton variant="text" onClick={(evt: React.MouseEvent) => handleRemove(file, evt)} disabled={disabled} >
                            {removeIcon || <DeleteIcon />}
                        </Button.IconButton>
                    )}
                </div>
            )
        );
    };

    // 渲染图标
    const renderIcon = (file: UploadFile) => {
        const isImage: boolean = isImageUrl(file);
        if (file.status === 'error') return <WarningCircleIcon />;
        return isImage ? <PhotoIcon /> : <DocumentIcon />;
    };

    const renderTextItem = (file: UploadFile) => {
        const listItemNameClass = 'upload-list-text-name';
        const fileName =
            file.url && !isError(file) ? (
                <a
                    key="view"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={listItemNameClass}
                    // title={file.name}
                    href={file.url}
                    onClick={e => onPreview?.(file, e)}
                >
                    {file.name}
                </a>
            ) : (
                <span
                    key="view"
                    className={listItemNameClass}
                    onClick={e => onPreview?.(file, e)}
                    title={file.name}
                >
                    {file.name}
                </span>
            );

        const listItem = (
            <div className={clsx('upload-list-text-item', isError(file) && 'upload-list-text-item-error')}>
                <div className={clsx('upload-list-fileicon', showRemoveIcon && 'upload-list-fileicon-active')}>
                    {renderIcon(file)}
                </div>
                <AutoTips placement="top-start">{fileName}</AutoTips>
            </div>
        );
        if (isError(file) && typeof file.response === 'string') return <Tooltip title={file.response}>{listItem}</Tooltip>;
        return listItem;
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
                        <div className={'upload-list-text'}>
                            {renderTextItem(file)}
                            {renderActions(file)}
                        </div>
                    </div>
                </div>
            );
        });
    };

    //文件列表 picture-card
    const renderFileListPicture = () => {
        if (!uploadList?.length) return null;
        return uploadList.map((file: UploadFile, idx: number) => {
            /*自定义渲染*/
            if (itemRender) return itemRender(file, uploadList);
            let isImage: boolean = isImageUrl(file);
            let pictureItem = (
                <>
                    {isImage ? (
                        <img
                            src={file.thumbUrl || file.dataUrl || file.url}
                            alt={file.name}
                            onError={() => onImageError(file)}
                        />
                    ) : (
                        <FileIcon className={'upload-list-picture-file'}/>
                        // <Microsoft className={'upload-list-picture-file'} />
                    )}
                    <div
                        className={'upload-list-picture-name'}
                        title={file.name}
                    >
                        {file.name}
                    </div>
                    {renderActions(file)}
                </>
            );

            if (isError(file)) {
                pictureItem = (
                    <div className={'upload-list-picture-error'}>
                        <PhotoIcon />
                        <div className={'upload-list-picture-error-name'}>{file.name}</div>
                        {renderActions(file)}
                    </div>
                );
            }

            return (
                <div
                    className={clsx('upload-list-picture-item',  !pictureCardAction(file) && 'upload-list-picture-item-readonly')}
                    key={idx}
                >
                    {pictureItem}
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
            <Image.PreviewGroup
                preview={{
                    visible,
                    onVisibleChange: value => {
                        setVisible(value);
                    },
                    onChange: value => {
                        setCurrent(value);
                    },
                    current
                }}
                items={previewItems.items}
            ></Image.PreviewGroup>
        </>
    );
};

export default UploadList;
