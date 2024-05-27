/**
 * @author lisq
 * @date 2023/12/27 10:15
 * @description 工具类
 */
import {UploadFile} from "./interface";
const extname = (url: string = '') => {
    const temp = url.split('/');
    const filename = temp[temp.length - 1];
    const filenameWithoutSuffix = filename.split(/#|\?/)[0];
    return (/\.[^./\\]*$/.exec(filenameWithoutSuffix) || [''])[0];
};

const isImageFileType = (type: string): boolean => type.indexOf('image/') === 0;

export const isImageUrl = (file: UploadFile): boolean => {
    if (file.type && !file.thumbUrl) {
        return isImageFileType(file.type);
    }
    const url: string = (file.thumbUrl || file.url || '') as string;
    const extension = extname(url);
    if (
        /^data:image\//.test(url) ||
        /(webp|svg|png|gif|jpg|jpeg|jfif|bmp|dpg|ico|heic|heif)$/i.test(extension)
    ) {
        return true;
    }
    if (/^data:/.test(url)) {
        // other file types of base64
        return false;
    }
    if (extension) {
        // other file types which have extension
        return false;
    }
    return true;
};

