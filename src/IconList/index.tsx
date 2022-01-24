/**
 * @author linhd
 * @date 2021/8/12 15:01
 * @description 图标demo
 */
import React, {FunctionComponent, useState, useRef} from "react";
import * as iconList from "@para-ui/icons";
import {Tooltip} from '@material-ui/core';
import {Message} from '../Message';
import {makeStyles, createStyles} from "@material-ui/core/styles";

interface IconListProps {

}

const useStyles: any = makeStyles(() =>
    createStyles({
        "icon-list": {
            position: 'relative',
            "& > div": {
                display: "inline-block",
                margin: "5px",
                cursor: 'pointer'
            },
            '& > .icon-list-input': {
                position: 'absolute',
                zIndex: -1,
                opacity: 0
            },
        },
        iconItem: {
            padding: '12px',
            textAlign: 'center',
            fontSize: '12px'
        }
    })
);

export const IconList: FunctionComponent<IconListProps> = (props: IconListProps) => {
    const classes: any = useStyles();
    const [iconJson] = useState<any>(iconList || {});
    const inputDom = useRef<any>();

    /* copy */
    const copyToClip = (content: string) => {
        var aux: any = inputDom && inputDom.current;
        aux.setAttribute("value", content);
        aux.select();
        document.execCommand("copy");
    }

    /**
     * 点击复制图标
     * @param key {string} 名称
     */
    const clickIcon = (key: string) => () => {
        copyToClip(`import ${key} from "@para-ui/icons/${key}";`);
        Message.success({text: '复制成功,请前往粘贴'});
    }

    return (
        <div className={classes["icon-list"]}>
            {
                Object.keys(iconJson).map((item: any, index: number) => {
                    return (
                        <Tooltip title={item} key={index}>
                            <div onClick={clickIcon(item)}>
                                <div className={classes.iconItem}>
                                    {iconJson[item]()}
                                    <div>{item}</div>
                                </div>
                            </div>
                        </Tooltip>
                    )
                })
            }
            <input type="text" className="icon-list-input" ref={inputDom}/>
        </div>
    );
};

export default IconList;
