import React from "react";

export interface GlobalContextProps {
    [name: string]: any
}

const GlobalContext = React.createContext<GlobalContextProps>({})

export default GlobalContext;
