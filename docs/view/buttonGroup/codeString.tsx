export const iconBtnGroup = `import ButtonGroup from "@para-ui/core/ButtonGroup";
import SearchIcon from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";

const handleClick = (data: any, evt: any) => {
  console.log("btn group click::::", data, evt);
};

return (
  <>
    <ButtonGroup
      showToolTip={true}
      data={[
        { icon: <SearchIcon />, text: "搜索" },
        { icon: <Off />, text: "退出" },
        { icon: <Delete />, text: "删除" },
      ]}
      onClick={handleClick}
    />
  </>
);
`
export const btnGroupSize = `import ButtonGroup from "@para-ui/core/ButtonGroup";
import SearchIcon from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";

const handleClick = (data: any, evt: any) => {
  console.log("btn group click::::", data, evt);
};

return (
  <>
  <section className={"btn-size"}>
    <ButtonGroup
      showToolTip={true}
      data={[
        { icon: <SearchIcon />, text: "搜索" },
        { icon: <Off />, text: "退出" },
        { icon: <Delete />, text: "删除" },
      ]}
      onClick={handleClick}
    />
    <ButtonGroup
      showToolTip={true}
      data={[
        { icon: <SearchIcon />, text: "搜索", size: "medium" },
        { icon: <Off />, text: "退出", size: "medium" },
        { icon: <Delete />, text: "删除", size: "medium" },
      ]}
      onClick={handleClick}
    />
    </section>
  </>
);
`
export const splitBtnGroup = `import ButtonGroup from "@para-ui/core/ButtonGroup";
import SearchIcon from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";

return (
  <>
    <ButtonGroup
      mode={"iconSplit"}
      showToolTip={true}
      data={[
        { icon: <SearchIcon />, text: "搜索" },
        { icon: <Off />, text: "退出" },
        { icon: <Delete />, text: "删除" },
      ]}
    />
  </>
);
`
export const textBtnGroup = `import ButtonGroup from "@para-ui/core/ButtonGroup";
import SearchIcon from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";

return (
  <>
    <ButtonGroup
      mode={"text"}
      data={[
        { icon: <SearchIcon />, text: "搜索" },
        { icon: <Off />, text: "退出" },
        { icon: <Delete />, text: "删除" },
      ]}
    />
    <br />
    <ButtonGroup
      mode={"text"}
      showIcon={true}
      data={[
        { icon: <SearchIcon />, text: "搜索" },
        { icon: <Off />, text: "退出" },
        { icon: <Delete />, text: "删除" },
      ]}
    />
  </>
);
`
export const disabledGroup = `import ButtonGroup from "@para-ui/core/ButtonGroup";
import SearchIcon from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";

return (
  <>
    <ButtonGroup
      disabled
      showToolTip={true}
      data={[
        { icon: <SearchIcon />, text: "搜索" },
        { icon: <Off />, text: "退出" },
        { icon: <Delete />, text: "删除" },
      ]}
    />
    <br />
    <br />
    <ButtonGroup
      showToolTip={true}
      data={[
        { icon: <SearchIcon />, text: "搜索" },
        { icon: <Off />, text: "退出", disabled: 'true', toolTipTitle: "禁用" },
        { icon: <Delete />, text: "删除" },
      ]}
    />
    <br />
    <br />
    <ButtonGroup
      showToolTip={true}
      mode={"text"}
      data={[
        { icon: <SearchIcon />, text: "搜索" },
        { icon: <Off />, text: "退出", disabled: 'true', toolTipTitle: "禁用" },
        { icon: <Delete />, text: "删除" },
      ]}
    />
  </>
);
`

export const verticalGroup = `import ButtonGroup from "@para-ui/core/ButtonGroup";
import SearchIcon from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";

return (
  <>
    <ButtonGroup
      layout={"vertical"}
      data={[
        { icon: <SearchIcon />, text: "搜索" },
        { icon: <Off />, text: "退出" },
        { icon: <Delete />, text: "删除" },
      ]}
    />
    <span style={{marginRight: '100px'}}></span>
    <ButtonGroup
      mode={"iconSplit"}
      layout={"vertical"}
      data={[
        { icon: <SearchIcon />, text: "搜索" },
        { icon: <Off />, text: "退出" },
        { icon: <Delete />, text: "删除" },
      ]}
    />
  </>
);
`