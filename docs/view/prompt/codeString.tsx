export const basic = `import Help from "@para-ui/core/Help";

return (
  <>
    <Prompt content={"这是内容文案，这是内容文案这是内容文案这是内容"} />
  </>
);
`;
export const title = `import Help from "@para-ui/core/Help";

return (
  <>
    <Prompt title={"标题文本"} content={["这是内容文案这是内容文案这是内容", "这是内容文案，这是内容文案这是内容文案这是内容"]} />
  </>
);
`;

export const border = `import Help from "@para-ui/core/Help";

return (
  <>
    <Prompt content={"这是内容文案，这是内容文案这是内容文案这是内容"} outline />
  </>
);
`;

export const customIcon = `import Help from "@para-ui/core/Help";

return (
  <>
    <Prompt icon={<Help title='帮助' />} content={"这是内容文案，这是内容文案这是内容文案这是内容"} />
  </>
);
`;

export const feedback = `import Help from "@para-ui/core/Help";

return (
  <>
    <Prompt  type="warn" status="feedback" closeIcon content={"这是内容文案，这是内容文案这是内容文案这是内这是内案，这是内容文案这是内容文案这是内容容"} />
  </>
);
`;
