export const basicToggleBtn = `import ToggleButton from "@para-ui/core/ToggleButton";
import Delete from "@para-ui/icons/Delete";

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
      className={"mr-24"}
    >
      按钮名称
    </ToggleButton>
    <ToggleButton
      type='icon'
      selected={selected}
      value={"toggle button"}
      onClick={handleClick}
    >
      <Delete />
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
    <ToggleButton disabled toolTipTitle='disabled' className={"mr-24"}>禁用</ToggleButton>
    <ToggleButton disabled selected toolTipTitle='disabled'>禁用</ToggleButton>
    <br />
    <br />
    <ToggleButton type='icon' disabled toolTipTitle='disabled' className={"mr-24"}><Delete /></ToggleButton>
    <ToggleButton type='icon' selected disabled toolTipTitle='disabled'><Delete /></ToggleButton>
  </>
);
`
export const toggleBtnGroup = `import { ToggleButtonGroup } from "@para-ui/core/ToggleButton";
import SearchIcon from '@para-ui/icons/Search';
import Off from '@para-ui/icons/Off';
import User from "@para-ui/icons/User";

const [value, setValue] = React.useState([]);

const data = [
  {
    value: "1",
    label: "按钮名称",
    icon: <Delete />,
  },
  {
    value: "2",
    label: "按钮名称",
    disabled: true,
    toolTipTitle: 'disabled',
    icon: <SearchIcon />,
  },
  {
    value: "3",
    label: "按钮名称",
    icon: <Off />,
  },
  {
    value: "4",
    label: "按钮名称",
    icon: <User />,
  },
];

const handleChange = (evt: React.MouseEvent, value: any) => {
  setValue(value);
  console.log(":::handleChange", value);
};

return (
  <>
    <ToggleButtonGroup data={data} value={value} onChange={handleChange} />
    <br />
    <ToggleButtonGroup type='icon' data={data} value={value} onChange={handleChange} />
  </>
);
`
export const exclusiveToggleBtnGroup = `import { ToggleButtonGroup } from "@para-ui/core/ToggleButton";
import SearchIcon from '@para-ui/icons/Search';
import Off from '@para-ui/icons/Off';
import User from "@para-ui/icons/User";

const [valueE, setValueE] = React.useState([]);

const data = [
  {
    value: "1",
    label: "按钮名称",
    icon: <Delete />,
  },
  {
    value: "2",
    label: "按钮名称",
    disabled: true,
    toolTipTitle: '禁用',
    icon: <SearchIcon />,
  },
  {
    value: "3",
    label: "按钮名称",
    icon: <Off />,
  },
  {
    value: "4",
    label: "按钮名称",
    icon: <User />,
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
    <br />
    <ToggleButtonGroup
      type='icon'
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