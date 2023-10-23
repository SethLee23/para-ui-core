export const btnType = `import Button from "@para-ui/core/Button";

return (
  <>
    <Button>contained</Button>
    <Button variant="outlined">outlined</Button>
    <Button variant="text">text</Button>
  </>
);
`
export const linkBtnType = `import Button from "@para-ui/core/Button";
import Search from "@para-ui/icons/Search";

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
      <Search />
    </Button.IconButton>
  </>
);
`
export const btnWithIcon = `import Button from "@para-ui/core/Button";
import Search from "@para-ui/icons/Search";

return (
  <>
    <Button variant="contained" startIcon={<Search />}>
      contained
    </Button>
    <Button variant="outlined" startIcon={<Search />}>
      outlined
    </Button>
    <Button.IconButton toolTipTitle={"search"}>
      <Search />
    </Button.IconButton>
    <Button.IconButton variant={"outlined"} toolTipTitle={"search"}>
      <Search />
    </Button.IconButton>
    <Button.IconButton variant={"text"} size={"small"} toolTipTitle={"search"}>
      <Search />
    </Button.IconButton>
  </>
);
`
export const btnSize = `import Button from "@para-ui/core/Button";
import Search from "@para-ui/icons/Search";

return (
  <>
    <Button variant="contained" size={"large"}>
      large
    </Button>
    <Button variant="contained" size={"medium"}>
      medium
    </Button>
    <Button variant="contained" size={"small"}>
      small
    </Button>
    <Button.IconButton toolTipTitle={"search"} size={"large"}>
      <Search />
    </Button.IconButton>
    <Button.IconButton toolTipTitle={"search"} size={"medium"}>
      <Search />
    </Button.IconButton>
    <Button.IconButton toolTipTitle={"search"} size={"small"}>
      <Search />
    </Button.IconButton>
    <Button.IconButton variant={"text"} toolTipTitle={"search"} size={"large"}>
      <Search />
    </Button.IconButton>
    <Button.IconButton variant={"text"} toolTipTitle={"search"} size={"medium"}>
      <Search />
    </Button.IconButton>
    <Button.IconButton variant={"text"} toolTipTitle={"search"} size={"small"}>
      <Search />
    </Button.IconButton>
  </>
);
`
export const btnWithLoading = `import Button from "@para-ui/core/Button";
import Off from "@para-ui/icons/Off";

return (
  <>
    <Button loading>loading</Button>
    <Button variant={"outlined"} loading>
      loading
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
    <Button disabled>disabled</Button>
    <Button disabled toolTipTitle={"disabled"}>
      disabled tip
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
    <Button danger>contained danger</Button>
    <Button variant={"outlined"} danger>
      outlined danger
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
          label: "btn1",
          type: "1",
        },
        {
          value: "2",
          label: "btn2",
          type: "2",
          disabled: true,
        },
        {
          value: "3",
          label: "btn3",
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
          label: "btn1",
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
          label: "btn1",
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
          label: "btn1",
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
          label: "btn1",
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
          label: "btn1",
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