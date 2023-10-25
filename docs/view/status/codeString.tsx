export const basicUsage = `import Status from "@para-ui/core/Status";

return (
  <>
    <Status text={"信息"} status={"info"} />
    <br />
    <Status text={"成功"} status={"success"} />
    <br />
    <Status text={"警告"} status={"warning"} />
    <br />
    <Status text={"失败"} status={"error"} />
    <br />
    <Status text={"完成"} status={"completed"} />
  </>
);
`
export const iconUsage = `import Status from "@para-ui/core/Status";

return (
  <>
    <Status text={"已成功"} icon={<CheckCircleF />} />
    <br />
    <Status text={"失败了"} icon={<CloseCircleF />} />
    <br />
    <Status text={"成功了"} icon={"success"} />
    <br />
    <Status text={"失败了"} icon={"error"} />
  </>
);
`

export const customUsage = `
import Status from '@para-ui/core/Status';

return(
  <>
    <Status text={'已成功'} color='red' />
  </>
)
`;