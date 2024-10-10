/**
 * @author lisq
 * @date 2023/12/27 10:15
 * @description 工具类
 */
import {UploadFile} from "./interface";
import {UUID} from "@paraview/lib";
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

/**
 * 默认文件添加isDefault标示
 * @param defaultFile
 */
export const composeDefaultFile = (defaultFile?: UploadFile) => {
    if(defaultFile) {
        const newDefaultFile = {...defaultFile}
        newDefaultFile.isDefault = true
        if(!newDefaultFile.uid) newDefaultFile.uid = UUID()
        return {
            ...newDefaultFile,
        }
    }
}

/**
 * 组装默认文件，若存在defaultFileList，则defaultFile不生效
 * @param defaultFileList
 * @param defaultFile
 */
export const composeDefaultFileList = (defaultFileList: UploadFile[], defaultFile?: UploadFile) => {
    const newDefaultFile = composeDefaultFile(defaultFile)
    if(defaultFileList?.length) return defaultFileList
    if (newDefaultFile) {
        return [newDefaultFile]
    }
    return []
}

/**
 * 处理上传文件列表
 * @param maxAllowed
 * @param uploadedFiles
 * @param initialDefaultFile
 */
export const processUploadFiles = (maxAllowed: number | undefined, uploadedFiles: UploadFile[], initialDefaultFile?: UploadFile) => {
    let newUploadedFiles = [...uploadedFiles]
    // 如果最大允许数量为1，则只保留最后一个文件
    if (maxAllowed === 1) {
        newUploadedFiles = newUploadedFiles.slice(-1);
    } else if (maxAllowed) {
        // 如果指定了最大数量，则截取前 maxAllowed 个文件
        newUploadedFiles = newUploadedFiles.slice(0, maxAllowed);
    }
    //
    // 组合或创建一个新的默认文件
    const newDefaultFile = composeDefaultFile(initialDefaultFile);

    // 如果有新的默认文件并且上传文件列表中有元素
    if (newDefaultFile && newUploadedFiles.length) {
        // 过滤掉所有标记为默认的文件
        newUploadedFiles = newUploadedFiles.filter(file => !file.isDefault);
    }

    // 如果过滤后上传文件列表为空且存在新默认文件，则添加到列表
    if (!newUploadedFiles.length && newDefaultFile) {
        newUploadedFiles = newUploadedFiles.concat(newDefaultFile);
    }
    return [...newUploadedFiles];
};
