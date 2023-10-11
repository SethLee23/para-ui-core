import React, {FC, useContext, useEffect, useRef, useState} from 'react';
import Global from "../../context/global";
import {RouterConfig} from "../../config/router";
import './index.scss';
import {ArrayToObject} from "@paraview/lib";

interface TitleProps {
    /**
     * 标题名
     */
    name: string;
}

//code box
const Title: FC<TitleProps & { badge?: React.ReactNode }> = (props) => {
    const {name, children} = props;
    const {router, menu} = useContext(Global);
    const [author, setAuthor] = useState<string>('');

    useEffect(() => {
        const menuMapping = ArrayToObject('path', menu);
        const menuItem = menuMapping[router];
        setAuthor(menuItem.author);
    }, [menu, router])

    return (
        <div className={'module-title'}>
            <div className={'module-title-name'}>{name}{author && <span className={'author'} title={'开发人'}>{author}</span>}</div>
            {props.badge}
            <div className={'module-title-sub'}>{children}</div>
        </div>
    );
};

export default Title;
