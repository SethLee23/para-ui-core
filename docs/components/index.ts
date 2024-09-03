/**
 * @author lisq
 * @date 2024/9/3 11:30
 * @description 引入项目
 */
import * as ParaComponents from '../../src/index';
import * as ParaIcons from '@para-ui/icons';
// 单独导入 SketchPicker
import SketchPicker from "../../src/ColorPicker";
import Dragger from "../../src/Upload/Dragger";
import ImageUpload from "../../src/Upload/ImageUpload";
import PageHeader from "../../src/PageHeader";

const MergedModules: any = {};

// 合并 ParaComponents
Object.keys(ParaComponents).forEach(key => {
    if (key !== 'default') {
        // @ts-ignore
        MergedModules[key] = ParaComponents[key];


    } else {
        // @ts-ignore
        console.log("ParaComponents[key]", ParaComponents[key])
    }
});

// 合并 ParaIcons
Object.keys(ParaIcons).forEach(key => {
    if (key !== 'default') {
        // @ts-ignore
        if(!MergedModules[key]) MergedModules[key] = ParaIcons[key];
        // @ts-ignore
        MergedModules[key + "Icon"] = ParaIcons[key];
    } else {
        // @ts-ignore
        console.log("ParaComponents[key] icons", ParaComponents[key])
    }
});

export default {
    ...MergedModules,
    SketchPicker,
    Dragger,
    ImageUpload,
    PageHeader,
};
