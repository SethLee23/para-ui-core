import React from "react";
import GlobalContext from "@para-ui/core/GlobalContext";

export default function useGlobalProps<T>(comProps: T, comName: string): T {
    const {
        componentsProps
    } = React.useContext(GlobalContext);
    const globalProps: T = componentsProps && componentsProps[comName];
    return {...globalProps, ...comProps};
}
