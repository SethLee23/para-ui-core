export const basicTag = `import Tag from "@para-ui/core/Tag";

return (
  <>
    <Tag marginRight='8px'>Tag</Tag>
    <Tag size="small" marginRight='8px'>Tag</Tag>
    <Tag type='outline' marginRight='8px'>Tag</Tag>
    <Tag type='outline' size='small'>Tag</Tag>
  </>
);
`
export const editTag = `import Tag from "@para-ui/core/Tag";

return (
  <>
    <Tag editable marginRight='8px'>Tag</Tag>
    <Tag size="small" editable>Tag</Tag>
  </>
);
`
export const tagWithIcon = `import Tag from "@para-ui/core/Tag";
import Accelerate from "@para-ui/icons/Accelerate";

return (
  <>
    <Tag icon={<Accelerate />} closable marginRight='8px'>
      带图标
    </Tag>
    <Tag size='small' icon={<Accelerate />}>带图标</Tag>
  </>
);
`
export const tagClosable = `import Tag from "@para-ui/core/Tag";
import Accelerate from "@para-ui/icons/Accelerate";

const handleClose = (e: React.MouseEvent) => {
  console.log("Clicked close", e);
};

return (
  <>
    <Tag closable onClose={handleClose} icon={<Accelerate />} marginRight='8px'>
      可关闭
    </Tag>
    <Tag size='small'  closable onClose={handleClose} icon={<Accelerate />}>
        可关闭
    </Tag>
  </>
);
`
export const presetTag = `import Tag from "@para-ui/core/Tag";

return (
  <>
    <Tag color={"red"} marginRight='8px'>red</Tag>
    <Tag color={"blue"} marginRight='8px'>blue</Tag>
    <Tag color={"green"} marginRight='8px'>green</Tag>
    <Tag color={"yellow"}>yellow</Tag>
  </>export const basicTag = \`import Tag from "@para-ui/core/Tag";

return (
  <>
    <Tag marginRight='8px'>Tag</Tag>
    <Tag size="small" marginRight='8px'>Tag</Tag>
    <Tag type='outline' marginRight='8px'>Tag</Tag>
    <Tag type='outline' size='small'>Tag</Tag>
  </>
);
\`
export const editTag = \`import Tag from "@para-ui/core/Tag";

return (
  <>
    <Tag editable marginRight='8px'>Tag</Tag>
    <Tag size="small" editable>Tag</Tag>
  </>
);
\`
export const tagWithIcon = \`import Tag from "@para-ui/core/Tag";
import Accelerate from "@para-ui/icons/Accelerate";

return (
  <>
    <Tag icon={<Accelerate />} closable marginRight='8px'>
      带图标
    </Tag>
    <Tag size='small' icon={<Accelerate />}>带图标</Tag>
  </>
);
\`
export const tagClosable = \`import Tag from "@para-ui/core/Tag";
import Accelerate from "@para-ui/icons/Accelerate";

const handleClose = (e: React.MouseEvent) => {
  console.log("Clicked close", e);
};

return (
  <>
    <Tag closable onClose={handleClose} icon={<Accelerate />} marginRight='8px'>
      可关闭
    </Tag>
    <Tag size='small'  closable onClose={handleClose} icon={<Accelerate />}>
        可关闭
    </Tag>
  </>
);
\`
export const presetTag = \`import Tag from "@para-ui/core/Tag";

return (
  <>
    <Tag color={"red"} marginRight='8px'>red</Tag>
    <Tag color={"blue"} marginRight='8px'>blue</Tag>
    <Tag color={"green"} marginRight='8px'>green</Tag>
    <Tag color={"yellow"}>yellow</Tag>
  </>
);
\`
export const customColor = \`import Tag from "@para-ui/core/Tag";

return (
  <>
    <Tag color={"#3666d6"}>#3666d6</Tag>
  </>
);
\`
export const tagGroupCode = \`import { TagGroup } from "@para-ui/core/Tag";

const tagData = [
  {
    value: "1",
    label: "tag1",
    closable: true,
    onClose: (e: any) => {
      console.log(e);
    },
  },
  {
    value: "2",
    label: "tag2",
  },
];
const tagDataStr = ["a", "b", "c"];

const handleChange = (data: unknown, value: string[]) => {
  console.log("onChange:::", data, value);
};

//对象数组
return (
  <>
    <TagGroup
      data={tagData}
      onChange={handleChange}
      increased
      increasedTag={{ text: "" }}
    />
    <TagGroup
      data={tagDataStr}
      onChange={handleChange}
      increased
      increasedTag={{ text: "请输入" }}
    />
  </>
);
\`

);
`
export const customColor = `import Tag from "@para-ui/core/Tag";

return (
  <>
    <Tag color={"#3666d6"}>#3666d6</Tag>
  </>
);
`
export const tagGroupCode = `import { TagGroup } from "@para-ui/core/Tag";

const tagData = [
  {
    value: "1",
    label: "tag1",
    closable: true,
    onClose: (e: any) => {
      console.log(e);
    },
  },
  {
    value: "2",
    label: "tag2",
  },
];
const tagDataStr = ["a", "b", "c"];

const handleChange = (data: unknown, value: string[]) => {
  console.log("onChange:::", data, value);
};

//对象数组
return (
  <>
    <TagGroup
      data={tagData}
      onChange={handleChange}
      increased
      increasedTag={{ text: "" }}
    />
    <TagGroup
      data={tagDataStr}
      onChange={handleChange}
      increased
      increasedTag={{ text: "请输入" }}
    />
  </>
);
`
