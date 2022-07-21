/**
 * @author linhd
 * @date 2022/7/20 11:22 AM
 * @description 选择器
 */
import React, {FunctionComponent} from 'react';
import BranchNode from "./branchNode";
import LeafNode from "./leafNode";
import './index.scss';

export interface SelectorProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 请求上下文 */
    ctx?: string;
    /** 请求地址 */
    url?: string;
    /** 本地数据源 */
    data?: any;
    /** 叶子节点是否可选,如用户,默认可选 */
    leafNodeCheck?: boolean;
    /** 分支/层级节点是否可选,如组织,默认可选 */
    branchNodeCheck?: boolean;
}

const Selector: FunctionComponent<SelectorProps> = (props: SelectorProps) => {
    const {
        className,
        style
    } = props


    const handClass = () => {
        let str: string = 'paraui-selector';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            <BranchNode selectMode={"radio"} subTitle="辅助信息" mainTitle="主信息" tag="更新中" detail={true} level={true} />
            <BranchNode selectMode={"check"} subTitle="辅助信息" mainTitle="主信息" tag="更新中" detail={true} level={true} />
            <LeafNode selectMode={"radio"} subTitle="辅助信息" mainTitle="主信息" tag="更新中" detail={true} level={true} />
            <LeafNode selectMode={"check"} subTitle="辅助信息" mainTitle="主信息" tag="更新中" detail={true} level={true} />
        </div>
    )
}

export default Selector;
