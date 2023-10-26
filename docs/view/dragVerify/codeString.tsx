/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicDragVerify = `
import DragVerify from '@para-ui/core/DragVerify';

let count = 0;

// 获取图片信息
const getImgInfo = async () => {
    const result = await Get({
        url: '/slider',
        ctx: 'demo'
    })
    return result.data.data;
}

// 校验滑块位置是否正确，实际应该是请求接口判断
const verify = () => {
    count++;
    if (count === 3) return true;
    return false;
}

return (
    <div style={{width: '300px'}}>
        <DragVerify getImgInfo={getImgInfo} verify={verify} />
    </div>
)
`;
