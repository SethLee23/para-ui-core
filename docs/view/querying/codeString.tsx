export const basicQuerying = `import Querying from "@para-ui/core/Querying";

return (
  <>
    <Querying />
  </>
);
`
export const sizeQuerying = `import Querying from "@para-ui/core/Querying";

return (
  <>
    <Querying size={"small"} />
    <Querying />
  </>
);
`
export const customQuerying = `import Querying from "@para-ui/core/Querying";

return (
  <>
    <Querying
      image={"https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"}
      description={"自定义描述"}
      size={"small"}
    />
  </>
);
`