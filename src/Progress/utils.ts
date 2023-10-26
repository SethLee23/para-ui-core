/**
 * 判断进度条传的百分比参数是否规范
 * @param {number | undefined} progress 方法入参说明
 * @return {numner} 百分比值
 */
export function validProgress(progress: number | number[] | undefined) {
    if (!progress || progress < 0) {
        return 0;
    }
    if (progress > 100) {
        return 100;
    }
    return progress;
}
