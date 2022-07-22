/**
 * @author linhd
 * @date 2022/7/21 10:13 AM
 * @description 分支节点 存在下级
 */
import React, {FunctionComponent, ReactNode} from 'react';
import Radio from '../../Radio';
import Checkbox from '../../Checkbox';
import Close from "@para-ui/icons/Close";
import './index.scss';

export interface BranchNodeProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 使用场景 列表选择/已选择列表 */
    useCase?: 'view' | 'edit';
    /** 图标地址 string为图标地址 其他为dom */
    img?: ReactNode;
    /** 选择模式 radio单选 check复选 undefined不存在选择 */
    selectMode?: 'radio' | 'check';
    /** 主标题 */
    mainTitle?: ReactNode;
    /** 副标题 */
    subTitle?: ReactNode;
    /** 标签 */
    tag?: ReactNode;
    /** 详情 */
    detail?: boolean;
    /** 是否存在下级 */
    level?: boolean;

    [name: string]: any;
}

const BranchNode: FunctionComponent<BranchNodeProps> = (props: BranchNodeProps) => {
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

    const handSelectDom = () => {
        if (selectMode === 'radio') return <Radio size={"small"} />;
        if (selectMode === 'check') return <Checkbox size={"small"} />;
        return null;
    }

    const handClass = () => {
        let str: string = 'paraui-branch-node';
        if (className) str += ' ' + className;
        str += ' paraui-branch-node-' + useCase;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            <div className="paraui-branch-node-left">
                {handSelectDom()}
                {/* 图片 */}
                {handImg()}
                {mainTitle && <span className="main-title">{mainTitle}</span>}
                {subTitle && <span className="sub-title">{subTitle}</span>}
                {tag && <span className="tag">{tag}</span>}
            </div>
            <div className="paraui-branch-node-right">
                {detail && <span className="detail">详情</span>}
                {detail && level && <span className="line"></span>}
                {level && <span className="lower-level">下级</span>}
                {detail && close && <span className="line"></span>}
                {close && <span className="close"><Close /></span>}
            </div>
        </div>
    )
}

export default BranchNode;
