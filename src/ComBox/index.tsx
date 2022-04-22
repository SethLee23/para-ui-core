/**
 * @author linhd
 * @date 2022/4/22 4:57 PM
 * @description 用来给组件套一层,处理一些公共逻辑
 */
import React, {FunctionComponent} from "react";
import GlobalContext from "@para-ui/core/GlobalContext";

export interface ComBoxProps {
    /** 组件 */
    Com: any;
    /** 组件属性 */
    comProps: any;
    /** 组件名称 */
    comName: string;
}

export const ComBox: FunctionComponent<ComBoxProps> = (props: ComBoxProps) => {
    const {
        Com,
        comProps,
        comName
    } = props;
    const {
        componentsProps
    } = React.useContext(GlobalContext);

    /**
     * 处理组件的props
     * globalProps: 全局provider传入的
     * comProps: 组件自身传入的
     * */
    const handProps = () => {
        const globalProps = componentsProps && componentsProps[comName];
        return {...globalProps, ...comProps};
    }

    return (
        <Com
            {...handProps()}
        />
    )
}

export default ComBox;
