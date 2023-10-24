export const iconLabel = `import Label from "@para-ui/core/Label";

return (
  <>
    return(
    <>
      <Label label={"标题"} />
      <br />
      <Label label={"标题"} required={true} />
      <br />
      <Label label={"标题"} tooltip={"帮组提示"} />
      <br />
      <Label label={"标题"} required={true} tooltip={"帮组提示"} />
      <br />
      <Label
        label={"标题"}
        required={true}
        tooltip={"帮组提示"}
        tooltipIcon={<WarningCircle />}
      />
    </>
    );
  </>
);
`
export const lineLabel = `import Label from "@para-ui/core/Label";

return (
  <>
    return(
    <>
      <Label label={"标题"} tooltipType={"line"} />
      <br />
      <Label label={"标题"} required={true} tooltipType={"line"} />
      <br />
      <Label label={"标题"} tooltip={"帮组提示"} tooltipType={"line"} />
      <br />
      <Label
        label={"标题"}
        required={true}
        tooltip={"帮组提示"}
        tooltipType={"line"}
      />
    </>
    );
  </>
);
`