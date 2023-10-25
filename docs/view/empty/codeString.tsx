export const basicEmpty = `import Empty from "@para-ui/core/Empty";

return (
  <>
    <Empty />
  </>
);
`
export const sizeEmpty = `import Empty from "@para-ui/core/Empty";

return (
  <>
    <Empty size={"small"} />
    <Empty />
  </>
);
`
export const customEmpty = `import Empty from "@para-ui/core/Empty";

return (
  <>
    <Empty
      image={"https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"}
      description={"自定义描述"}
      size={"small"}
    />
  </>
);
`
export const refreshEmpty = `import Empty from "@para-ui/core/Empty";

return (
  <>
    <Empty
      size={"small"}
      showRefresh
      onRefresh={() => {
        console.log("refresh");
      }}
    />
  </>
);
`