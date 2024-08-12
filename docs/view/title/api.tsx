/**
 * @author Hanz
 * @date 2022/1/24 下午4:32
 * @description button api
 */
import { RowsData } from "../../components/apiTable";

const apiData: RowsData = [
  {
    name: "title",
    desc: "标题",
    type: "ReactNode",
  },
  {
    name: "subTitle",
    desc: "副标题",
    type: "ReactNode",
  },
  {
    name: "icon",
    desc: "自定义图标",
    type: "ReactNode",
  },
  {
    name: "titleTooltip",
    desc: "标题帮住提示",
    type: "ReactNode",
  },
  {
    name: "titoleTooltipIcon",
    desc: "提示信息icon",
    type: "ReactNode",
  },
  {
    name: "placement",
    desc: "帮助提示方向",
    type: `"bottom-end"| "bottom-start"| "bottom"| "left-end"| "left-start"| "left"
        | "right-end"
        | "right-start"
        | "right"
        | "top-end"
        | "top-start"
        | "top"`,
  },
  {
    name: "arrow",
    desc: "提示箭头",
    type: "boolean",
  },
  {
    name: "collapseContent",
    desc: "折叠内容",
    type: "ReactNode",
  },
  {
    name: "link",
    desc: "链接",
    type: `{
        href: string;
        text: ReactNode;
        target?: string;
        onClick?: React.MouseEventHandler<HTMLElement>;
    }`,
  },
  {
    name: "size",
    desc: "尺寸，仅在 icon 存在时有效",
    type: `'small' | 'medium' | 'large'`,
  },
  {
    name: "className",
    desc: "className",
    type: "string",
  },
  {
    name: "style",
    desc: "style",
    type: "React.CSSProperties",
  },
  {
    name: "defaultCollapse",
    desc: "折叠内容默认是否展开",
    type: "boolean",
    default:"false"
  },
];

export default apiData;
