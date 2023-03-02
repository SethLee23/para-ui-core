/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'style',
        desc: 'style',
        type: 'CSSProperties'
    },
    {
        name: 'refresh',
        desc: '刷新',
        type: 'any'
    },
    {
        name: 'width',
        desc: '图片的宽度',
        type: 'number | string'
    },
    {
        name: 'height',
        desc: '图片的高度',
        type: 'number | string'
    },
    {
        name: 'getImgInfo',
        desc: '获取图片接口',
        type: '() => (Promise<DragVerifyImgProps> | DragVerifyImgProps)'
    },
    {
        name: 'verify',
        desc: '提交校验接口 xPos: x轴坐标，imgInfo：图片信息',
        type: '(xPos: number, imgInfo: DragVerifyImgProps) => (Promise<boolean> | boolean)'
    }
];
export default apiData;
