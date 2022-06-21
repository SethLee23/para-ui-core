import type {CropperProps} from 'react-easy-crop';

export type {RcFile} from 'rc-upload/lib/interface';

export interface ImgCropProps {
    aspect?: number;
    shape?: 'rect' | 'round';
    grid?: boolean;
    quality?: number;
    fillColor?: string;
    zoom?: boolean;
    rotate?: boolean;
    minZoom?: number;
    maxZoom?: number;
    modalTitle?: React.ReactNode;
    modalWidth?: number | string;
    modalOk?: string;
    modalCancel?: string;
    onModalOk?: (file: void | boolean | string | Blob | File) => void;
    onModalCancel?: () => void;
    beforeCrop?: (file: File, fileList: File[]) => boolean | Promise<boolean>;
    onUploadFail?: (err: Error) => void;
    cropperProps?: Partial<CropperProps>;
    children: JSX.Element;
}
