import React, {useState, useCallback, useMemo, useRef, forwardRef, FC, ReactNode} from 'react';
import type Cropper from 'react-easy-crop';
import type {ImgCropProps, RcFile} from './interface';
import type {EasyCropHandle} from './EasyCrop';
import {PREFIX, INIT_ZOOM, INIT_ROTATE} from './constants';
import EasyCrop from './EasyCrop';
import Modal from '../../Modal';
import useFormatMessage from '../../GlobalContext/useFormatMessage';
import localeJson from '../lang';
import './index.scss';

//图片裁剪组件
export const ImgCrop: FC<ImgCropProps> = forwardRef<Cropper, ImgCropProps>((props, ref) => {
        const {
            aspect = 1,
            shape = 'rect',
            grid = false,
            quality = 0.4,
            fillColor = 'transparent',
            zoom = true,
            rotate = false,
            minZoom = 1,
            maxZoom = 3,
            modalTitle,
            modalWidth,
            modalOk,
            modalCancel,
            onModalOk,
            onModalCancel,
            beforeCrop,
            onUploadFail,
            cropperProps,
            children,
            fixedCropSize = {width: 120, height: 120}
        } = props;

        const intl = useFormatMessage('Upload', localeJson);
        const [image, setImage] = useState<string>('');
        const fileRef = useRef<RcFile>();
        const beforeUploadRef = useRef<any>();
        const resolveRef = useRef<any>();
        const rejectRef = useRef<(err: Error) => void>();
        //存储回调
        const cbRef = useRef<Pick<ImgCropProps, 'onModalOk' | 'onModalCancel' | 'beforeCrop' | 'onUploadFail'>>({});
        cbRef.current.onModalOk = onModalOk;
        cbRef.current.onModalCancel = onModalCancel;
        cbRef.current.beforeCrop = beforeCrop;
        cbRef.current.onUploadFail = onUploadFail;
        const easyCropRef = useRef<EasyCropHandle>({} as EasyCropHandle);

        //上传组件
        const uploadComponent = useMemo(() => {
            const upload = Array.isArray(children) ? children[0] : children;
            const {beforeUpload, accept, ...restUploadProps} = upload.props;
            beforeUploadRef.current = beforeUpload;

            return {
                ...upload,
                props: {
                    ...restUploadProps,
                    accept: accept || 'image/*',
                    beforeUpload: (file: RcFile, fileList: RcFile[]) => {
                        return new Promise(async (resolve, reject) => {
                            if (cbRef.current.beforeCrop && !(await cbRef.current.beforeCrop(file, fileList))) {
                                reject();
                                return;
                            }

                            fileRef.current = file;
                            resolveRef.current = (newFile: RcFile, flag: boolean = true) => {
                                cbRef.current.onModalOk?.(newFile);
                                if (!flag) return resolve({cropFile: newFile, isUpload: flag});
                                resolve(newFile);
                            };
                            rejectRef.current = (uploadErr) => {
                                cbRef.current.onUploadFail?.(uploadErr);
                                reject(uploadErr);
                            };

                            const reader = new FileReader();
                            reader.addEventListener('load',
                                () => typeof reader.result === 'string' && setImage(reader.result)
                            );
                            reader.readAsDataURL(file);
                        });
                    }
                }
            };
        }, [children]);

        //modal 关闭后操作
        const onClose = () => {
            setImage('');
            easyCropRef.current.setZoomVal(INIT_ZOOM);
            easyCropRef.current.setRotateVal(INIT_ROTATE);
        };

        //modal cancel
        const onCancel = useCallback(() => {
            cbRef.current.onModalCancel?.();
            onClose();
        }, []);

        //modal ok
        const onOk = useCallback(async () => {
            onClose();

            const canvas = document.createElement('canvas');
            const ctx: CanvasRenderingContext2D = canvas.getContext('2d')!;

            const imgSource = document.querySelector(`.${PREFIX}-media`) as CanvasImageSource & {
                naturalWidth: number;
                naturalHeight: number;
            };
            const {
                width: cropWidth,
                height: cropHeight,
                x: cropX,
                y: cropY,
            } = easyCropRef.current.cropPixelsRef.current;

            if (rotate && easyCropRef.current.rotateVal !== INIT_ROTATE) {
                const {naturalWidth: imgWidth, naturalHeight: imgHeight} = imgSource;
                const angle = easyCropRef.current.rotateVal * (Math.PI / 180);

                // get container for rotated image
                const sine = Math.abs(Math.sin(angle));
                const cosine = Math.abs(Math.cos(angle));
                const squareWidth = imgWidth * cosine + imgHeight * sine;
                const squareHeight = imgHeight * cosine + imgWidth * sine;

                canvas.width = squareWidth;
                canvas.height = squareHeight;
                ctx.fillStyle = fillColor;
                ctx.fillRect(0, 0, squareWidth, squareHeight);

                // rotate container
                const squareHalfWidth = squareWidth / 2;
                const squareHalfHeight = squareHeight / 2;
                ctx.translate(squareHalfWidth, squareHalfHeight);
                ctx.rotate(angle);
                ctx.translate(-squareHalfWidth, -squareHalfHeight);

                // draw rotated image
                const imgX = (squareWidth - imgWidth) / 2;
                const imgY = (squareHeight - imgHeight) / 2;
                ctx.drawImage(imgSource, 0, 0, imgWidth, imgHeight, imgX, imgY, imgWidth, imgHeight);

                // crop rotated image
                const imgData = ctx.getImageData(0, 0, squareWidth, squareHeight);
                canvas.width = cropWidth;
                canvas.height = cropHeight;
                ctx.putImageData(imgData, -cropX, -cropY);
            } else {
                canvas.width = cropWidth;
                canvas.height = cropHeight;
                ctx.fillStyle = fillColor;
                ctx.fillRect(0, 0, cropWidth, cropHeight);
                ctx.drawImage(imgSource, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);
            }
            //裁剪之后改变图片大小
            const changeImageSizeAfterCrop = (newFile: RcFile) => {
                return new Promise((resolve) => {
                    const {name, type, uid} = newFile;
                    const {width, height} = fixedCropSize; //固定裁剪大小
                    const changeCanvas = document.createElement('canvas');
                    const changeCtx: CanvasRenderingContext2D = changeCanvas.getContext('2d')!;
                    const img: HTMLImageElement = new Image();
                    img.onload = () => {
                        changeCanvas.width = width;
                        changeCanvas.height = height;
                        changeCtx.drawImage(img, 0, 0, width, height);
                        changeCanvas.toBlob((cBlob: Blob | null) => {
                            let changeFile = Object.assign(new File([cBlob!], name, {type}), {uid}) as RcFile;
                            resolve(changeFile);
                        }, type, quality);
                    };
                    img.onerror = () => {
                        resolve(newFile);
                    };
                    const fileReader = new FileReader();
                    fileReader.onload = () => {
                        img.src = fileReader.result as string;
                    };
                    fileReader.onerror = () => {
                        resolve(newFile);
                    };
                    fileReader.readAsDataURL(newFile);
                });
            };

            // get the new image
            let {type, name, uid} = fileRef.current!;
            if ((/svg/ig).test(type)) { //svg 转为 png
                type = 'image/png';
                let idx = name.lastIndexOf('.');
                if (idx > -1) name = name.substring(0, idx) + '.png';
            }
            //转为blob
            const onBlob = async (blob: Blob | null) => {
                let newFile = Object.assign(new File([blob!], name, {type}), {uid}) as RcFile;
                let changeFile = await changeImageSizeAfterCrop(newFile);

                if (typeof beforeUploadRef.current !== 'function') {
                    return resolveRef.current?.(changeFile);
                }
                const res = beforeUploadRef.current(changeFile, [changeFile]);
                if (typeof res !== 'boolean' && !res) {
                    console.error('beforeUpload must return a boolean or Promise');
                    return;
                }
                if (res === true) return resolveRef.current?.(changeFile);
                if (res === false) return resolveRef.current?.(changeFile, false);
                if (res && res instanceof Promise) {
                    try {
                        const passedFile = await res;
                        if (passedFile instanceof File || passedFile instanceof Blob) {
                            return resolveRef.current?.(passedFile);
                        }
                        resolveRef.current?.(changeFile, passedFile);
                    } catch (err) {
                        rejectRef.current?.(err as Error);
                    }
                }
            };
            canvas.toBlob(onBlob, type, quality);
        }, [fillColor, quality, rotate]);

        //img crop 组件
        const getComponent = (titleOfModal: ReactNode) => (
            <>
                {uploadComponent}
                {image && (
                    <Modal
                        open={true}
                        className={`${PREFIX}-modal`}
                        size={'md'}
                        title={titleOfModal ?? intl({id: 'editImage'})}
                        onOk={onOk}
                        onCancel={onCancel}
                        okText={modalOk}
                        cancelText={modalCancel}
                        contentWidth={modalWidth}
                    >
                        <EasyCrop
                            ref={easyCropRef}
                            cropperRef={ref}
                            image={image}
                            aspect={aspect}
                            shape={shape}
                            grid={grid}
                            zoom={zoom}
                            rotate={rotate}
                            minZoom={minZoom}
                            maxZoom={maxZoom}
                            fixedCropSize={fixedCropSize!}
                            cropperProps={cropperProps!}
                        />
                    </Modal>
                )}
            </>
        );

        return (
            <>
                {getComponent(modalTitle)}
            </>
        );
    })
;

export {ImgCropProps};
export default ImgCrop;
