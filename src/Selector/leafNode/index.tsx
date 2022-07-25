/**
 * @author linhd
 * @date 2022/7/21 10:13 AM
 * @description 叶子节点 最后一层
 */
import React, {FunctionComponent, ReactNode} from 'react';
import Radio from "../../Radio";
import Checkbox from "../../Checkbox";
import Close from "@para-ui/icons/Close";
import {SelectorLeafBranchNodeProps} from '../interface';
import './index.scss';

const LeafNode: FunctionComponent<SelectorLeafBranchNodeProps> = (props: SelectorLeafBranchNodeProps) => {
    const {
        className,
        style,
        useCase = 'view',
        img,
        selectMode,
        mainTitle,
        subTitle,
        tag,
        detail,
        level,
        close
    } = props

    // 处理头像
    const handImg = () => {
        if (!img) return null;
        let imgDom: ReactNode = img;
        if (typeof img === "string") imgDom = <img src={img} />
        return (
            <span className="node-img">{imgDom}</span>
        )
    }

    // 处理 选择框
    const handSelectDom = () => {
        if (selectMode === 'radio') return <Radio size={"small"} />;
        if (selectMode === 'check') return <Checkbox size={"small"} />;
        return null;
    }

    const handClass = () => {
        let str: string = 'paraui-leaf-node';
        if (className) str += ' ' + className;
        str += ' paraui-leaf-node-' + useCase;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            <div className="paraui-leaf-node-left">
                {/* 选择框 */}
                {handSelectDom()}
                {/* 图片 */}
                {handImg()}
                <div className="title-box">
                    <div className="main-title-box">
                        {mainTitle && <span className="main-title">{mainTitle}</span>}
                        {tag && <span className="tag">{tag}</span>}
                    </div>
                    {subTitle && <div className="sub-title">{subTitle}</div>}
                </div>
            </div>
            <div className="paraui-leaf-node-right">
                {detail && <span className="detail">详情</span>}
                {detail && level && <span className="line"></span>}
                {level && <span className="lower-level">下级</span>}
                {detail && close && <span className="line"></span>}
                {close && <span className="close"><Close /></span>}
            </div>
        </div>
    )
}

export default LeafNode;
