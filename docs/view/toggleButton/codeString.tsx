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
      切换按钮
    </ToggleButton>
  </>
);
`
export const selectedToggleBtn = `import ToggleButton from "@para-ui/core/ToggleButton";

return (
  <>
    <ToggleButton selected>selected</ToggleButton>
  </>
);
`
export const disabledToggleBtn = `import ToggleButton from "@para-ui/core/ToggleButton";

return (
  <>
    <ToggleButton disabled toolTipTitle='disabled'>disabled</ToggleButton>
  </>
);
`
export const toggleBtnGroup = `import { ToggleButtonGroup } from "@para-ui/core/ToggleButton";

const [value, setValue] = React.useState([]);

const data = [
  {
    value: "1",
    label: "toggle1",
  },
  {
    value: "2",
    label: "toggle2",
    disabled: true,
    toolTipTitle: 'disabled'
  },
  {
    value: "3",
    label: "toggle3",
  },
  {
    value: "4",
    label: "toggle4",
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
    label: "toggle1",
  },
  {
    value: "2",
    label: "toggle2",
    disabled: true,
    toolTipTitle: 'disabled'
  },
  {
    value: "3",
    label: "toggle3",
  },
  {
    value: "4",
    label: "toggle4",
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
    label: "toggle1",
  },
  {
    value: "2",
    label: "toggle2",
    disabled: true,
  },
  {
    value: "3",
    label: "toggle3",
  },
  {
    value: "4",
    label: "toggle4",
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