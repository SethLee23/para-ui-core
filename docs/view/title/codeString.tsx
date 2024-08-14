export const basicUsage = `import Title from "@para-ui/core/Title";

return (
  <>
    <Title title={"标题文本"} />
    <Title titleTooltip={"提示"} title={'标题文本'} link={{
        href: "http://fed.paraview.cn/fed/",
        text: "点击跳转",
      }} subTitle={'简短的说明'}/>
  </>
);
`
export const titleWithDesc = `import Title from "@para-ui/core/Title";

return (
  <>
    <Title titleTooltip={"提示"} title={"标题文本"} subTitle={"简短的说明"} />
  </>
);
`
export const titleWithLink = `import Title from "@para-ui/core/Title";

return (
  <>
    <Title
      title={"标题文本"}
      link={{
        href: "http://fed.paraview.cn/fed/",
        text: "点击跳转",
      }}
    />
  </>
);
`
export const titleIcon = `import Title from "@para-ui/core/Title";
import Docker from "@para-ui/icons/Docker";

return (
  <>
    <Title title={"标题文本"} icon={<Docker />} size={"large"} />
    <br />
    <Title title={"标题文本"} icon={<Docker />} />
    <br />
    <Title title={"标题文本"} icon={<Docker />} size={"small"} />
  </>
);
`
export const titleCollapseContentTip = `import Title from "@para-ui/core/Title";
return (
  <>
    <Title
    title={"标题文本"}
    defaultCollapse={true}
    link={{
      href: "http://fed.paraview.cn/fed/",
      text: "点击跳转",
    }}
    >
      <>这里是折叠内容</>
    </Title>
  </>
);
`