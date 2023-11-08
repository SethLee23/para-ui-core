export const basicToggleBtn = `import ToggleButton from "@para-ui/core/ToggleButton";

const [selected, setSelected] = React.useState(false);

const handleClick = (evt: React.MouseEvent, value: any) => {
  setSelected(!selected);
  console.log(":::", evt, value);
};

return (
  <>
    <ToggleButton
      selected={selected}
      value={"toggle button"}
      onClick={handleClick}
    >
      按钮名称
    </ToggleButton>
  </>
);
`
export const selectedToggleBtn = `import ToggleButton from "@para-ui/core/ToggleButton";

return (
  <>
    <ToggleButton selected>选中</ToggleButton>
  </>
);
`
export const disabledToggleBtn = `import ToggleButton from "@para-ui/core/ToggleButton";

return (
  <>
    <ToggleButton disabled toolTipTitle='disabled'>禁用</ToggleButton>
  </>
);
`
export const toggleBtnGroup = `import { ToggleButtonGroup } from "@para-ui/core/ToggleButton";

const [value, setValue] = React.useState([]);

const data = [
  {
    value: "1",
    label: "按钮名称",
  },
  {
    value: "2",
    label: "按钮名称",
    disabled: true,
    toolTipTitle: 'disabled'
  },
  {
    value: "3",
    label: "按钮名称",
  },
  {
    value: "4",
    label: "按钮名称",
  },
];

const handleChange = (evt: React.MouseEvent, value: any) => {
  setValue(value);
  console.log(":::handleChange", value);
};

return (
  <>
    <ToggleButtonGroup data={data} value={value} onChange={handleChange} />
  </>
);
`
export const exclusiveToggleBtnGroup = `import { ToggleButtonGroup } from "@para-ui/core/ToggleButton";

const [valueE, setValueE] = React.useState([]);

const data = [
  {
    value: "1",
    label: "按钮名称",
  },
  {
    value: "2",
    label: "按钮名称",
    disabled: true,
    toolTipTitle: '禁用'
  },
  {
    value: "3",
    label: "按钮名称",
  },
  {
    value: "4",
    label: "按钮名称",
  },
];

const handleExclusiveChange = (evt: React.MouseEvent, value: any) => {
  setValueE(value);
  console.log(":::handleExclusiveChange", value);
};

return (
  <>
    <ToggleButtonGroup
      data={data}
      value={valueE}
      exclusive
      onChange={handleExclusiveChange}
    />
  </>
);
`
export const exclusiveTextBtnGroup = `import { ToggleButtonGroup } from "@para-ui/core/ToggleButton";

const [valueE, setValueE] = React.useState([]);

const data = [
  {
    value: "1",
    label: "按钮名称",
  },
  {
    value: "2",
    label: "按钮名称",
    disabled: true,
  },
  {
    value: "3",
    label: "按钮名称",
  },
  {
    value: "4",
    label: "按钮名称",
  },
];

const handleExclusiveChange = (evt: React.MouseEvent, value: any) => {
  setValueE(value);
  console.log(":::handleExclusiveChange", value);
};

return (
  <>
    <ToggleButtonGroup
      data={data}
      value={valueE}
      type={"text"}
      onChange={handleExclusiveChange}
    />
  </>
);
`