export const btnType = `import Button from "@para-ui/core/Button";

return (
  <>
    <Button>按钮名称</Button>
    <Button variant="outlined">按钮名称</Button>
    <Button variant="text">更多</Button>
  </>
);
`
export const linkBtnType = `import Button from "@para-ui/core/Button";
import SearchIcon from "@para-ui/icons/Search";

return (
  <>
    <Button
      variant="outlined"
      href={"http://fed.paraview.cn/fed"}
      target={"_blank"}
    >
      链接
    </Button>
    <Button.IconButton
      variant="outlined"
      toolTipTitle={"search"}
      href={"http://fed.paraview.cn/fed"}
    >
      <SearchIcon />
    </Button.IconButton>
  </>
);
`
export const btnWithIcon = `import Button from "@para-ui/core/Button";
import SearchIcon from "@para-ui/icons/Search";

return (
  <>
    <Button variant="contained" startIcon={<SearchIcon />}>
      搜索
    </Button>
    <Button variant="outlined" startIcon={<SearchIcon />}>
      搜索
    </Button>
    <Button.IconButton toolTipTitle={"search"}>
      <SearchIcon />
    </Button.IconButton>
    <Button.IconButton variant={"outlined"} toolTipTitle={"search"}>
      <SearchIcon />
    </Button.IconButton>
    <Button.IconButton variant={"text"} size={"small"} toolTipTitle={"search"}>
      <SearchIcon />
    </Button.IconButton>
  </>
);
`
export const btnSize = `import Button from "@para-ui/core/Button";
import SearchIcon from "@para-ui/icons/Search";

return (
  <>
    <Button variant="contained" size={"large"}>
      按钮名称
    </Button>
    <Button variant="contained" size={"medium"}>
      按钮名称
    </Button>
    <Button.IconButton toolTipTitle={"search"} size={"large"}>
      <SearchIcon />
    </Button.IconButton>
    <Button.IconButton toolTipTitle={"search"} size={"medium"}>
      <SearchIcon />
    </Button.IconButton>
    <Button.IconButton variant={"text"} toolTipTitle={"search"} size={"large"}>
      <SearchIcon />
    </Button.IconButton>
    <Button.IconButton variant={"text"} toolTipTitle={"search"} size={"medium"}>
      <SearchIcon />
    </Button.IconButton>
  </>
);
`
export const btnWithLoading = `import Button from "@para-ui/core/Button";
import Off from "@para-ui/icons/Off";

return (
  <>
    <Button loading>加载中</Button>
    <Button variant={"outlined"} loading>
      加载中
    </Button>
    <Button.IconButton loading>
      <Off />
    </Button.IconButton>
    <Button.IconButton variant={"outlined"} loading>
      <Off />
    </Button.IconButton>
  </>
);
`
export const btnDisabled = `import Button from "@para-ui/core/Button";
import Off from "@para-ui/icons/Off";

return (
  <>
    <Button disabled toolTipTitle={"disabled"}>
      禁用
    </Button>
    <Button.IconButton disabled toolTipTitle={"disabled"}>
      <Off />
    </Button.IconButton>
  </>
);
`

export const btnActivate = `
import Button from '@para-ui/core/Button';
import Plus from "@para-ui/icons/Plus";

const [active, setActive] = React.useState(false)

return (
  <>
    <Button.IconButton variant={active ? 'activate' : 'outlined'} onClick={() => setActive(!active)}>
    <Plus />
    </Button.IconButton>
  </>
);
`
export const btnDanger = `import Button from "@para-ui/core/Button";
import Off from "@para-ui/icons/Off";

return (
  <>
    <Button danger>按钮名称</Button>
    <Button variant={"outlined"} danger>
      按钮名称
    </Button>
    <Button.IconButton danger>
      <Off />
    </Button.IconButton>
    <Button.IconButton variant={"outlined"} danger>
      <Off />
    </Button.IconButton>
  </>
);
`
export const splitButton = `import Button from "@para-ui/core/Button";
return (
  <>
    <Button.SplitButton
      options={[
        {
          value: "1",
          label: "按钮一",
          type: "1",
        },
        {
          value: "2",
          label: "按钮二",
          type: "2",
          disabled: true,
        },
        {
          value: "3",
          label: "按钮三",
          type: "3",
        },
      ]}
      onClick={(option: any, evt?: any) => {
        console.log(option);
      }}
    />
    <Button.SplitButton
      hideStartIcon={true}
      options={[
        {
          value: "1",
          label: "按钮",
          type: "1",
        },
      ]}
      onClick={(option: any, evt?: any) => {
        console.log(option);
      }}
    />
    <Button.SplitButton
      iconButton={true}
      variant="outlined"
      buttonText={<More />}
      options={[
        {
          value: "1",
          label: "按钮",
          type: "1",
        },
      ]}
      onClick={(option: any, evt?: any) => {
        console.log(option);
      }}
    />
    <Button.SplitButton
      variant="text"
      buttonText="更多"
      options={[
        {
          value: "1",
          label: "按钮",
          type: "1",
        },
      ]}
      onClick={(option: any, evt?: any) => {
        console.log(option);
      }}
    />
    <Button.SplitButton
      variant="text"
      buttonText="更多"
      hideStartIcon={true}
      options={[
        {
          value: "1",
          label: "按钮",
          type: "1",
        },
      ]}
      onClick={(option: any, evt?: any) => {
        console.log(option);
      }}
    />
    <Button.SplitButton
      iconButton={true}
      buttonText={<More />}
      options={[
        {
          value: "1",
          label: "按钮",
          type: "1",
        },
      ]}
      onClick={(option: any, evt?: any) => {
        console.log(option);
      }}
    />
  </>
);
`