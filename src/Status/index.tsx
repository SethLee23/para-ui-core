/**
 * @author Hanz
 * @date 2022/11/8 5:53 PM
 * @description 状态组件
 */
import React, { FC, ReactNode } from "react";
import clsx from "clsx";
import { $prefixCls } from "../GlobalContext/constant";
import Error from "@para-ui/icons/CloseCircleF";
import Success from "@para-ui/icons/CheckCircleF";
import "./index.scss";


type iconType = "success" | "error"; //内置图标类型

//状态属性
export interface StatusProps {
  /** 文本 **/
  text?: ReactNode;
  /** 状态 */
  status?: "info" | "success" | "warning" | "error" | "completed";
  /** 自定义状态图标 **/
  icon?: ReactNode | iconType;
  /** cls */
  className?: string;
  /** style */
  style?: React.CSSProperties;
}

//状态
export const Status: FC<StatusProps> = (props) => {
  const { text, status = "info", icon, className, style } = props;

  //cls
  const makeCls = clsx(
    `${$prefixCls}-status`,
    className,
    status && !icon && `${$prefixCls}-status-${status}`
  );

  // render Icon
  const renderIcon = () => {
    if (icon) {
      if (typeof icon === "string") {
        switch (icon) {
          case "success":
            return <Success  className={`status-icon-${icon}`} />;
          case "error":
            return <Error  className={`status-icon-${icon}`} />;
          default:
            return null;
        }
      } else {
        return icon;
      }
    }
  };

  return (
    <span className={makeCls} style={style}>
      {icon ? (
        <span className={`status-icon`}>{renderIcon()}</span>
      ) : (
        <span className={`status-ink`} />
      )}
      <span className={`status-text`}>{text}</span>
    </span>
  );
};

export default Status;
