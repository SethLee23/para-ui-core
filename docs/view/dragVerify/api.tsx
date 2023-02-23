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
        name: 'getImgInfo',
        desc: '获取图片接口',
        type: '() => (Promise<{ data?: DragVerifyImgProps, err?: any }> | { data?: DragVerifyImgProps, err?: any })'
    },
    {
        name: 'verifyData',
        desc: '提交校验接口 xPos: x轴坐标，imgInfo：图片信息',
        type: '(xPos: number, imgInfo: DragVerifyImgProps) => (Promise<{ err?: any, data?: any }> | { err?: any, data?: any })'
    },
    {
        name: 'finishVerify',
        desc: '完成校验事件 bol: true通过 result: 提交校验事件返回值',
        type: '(bol: boolean, result: { err?: any, data?: any }) => void'
    }
];
export default apiData;
