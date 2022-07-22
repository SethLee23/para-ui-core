/**
 * @author linhd
 * @date 2022/7/20 11:22 AM
 * @description 选择器
 */
import React, {FunctionComponent} from 'react';
import BranchNode from "./branchNode";
import LeafNode from "./leafNode";
import SelectorMain from './selectorMain';
import './index.scss';

export interface SelectorProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 布局方式 左右 / 上下 / 无选中数据 */
    layout?: 'lr' | 'tb'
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

const dom = () => {
    return <>
        <BranchNode selectMode={"radio"} img="/asset/62fd7.png" subTitle="(10)" mainTitle="主信息" tag="更新中" detail={true}
            level={true} />
        <BranchNode selectMode={"check"} img="/asset/62fd7.png" subTitle="(10)" mainTitle="主信息" tag="更新中" detail={true}
            level={true} />
        <BranchNode selectMode={"check"} img="/asset/62fd7.png" subTitle="(10)" mainTitle="主信息" tag="更新中" detail={true}
            level={false} useCase={"edit"} />
        <LeafNode selectMode={"radio"} img="/asset/62fd7.png" subTitle="辅助信息" mainTitle="主信息" tag="更新中" detail={true}
            level={true} />
        <LeafNode selectMode={"check"} img={'/asset/62fd7.png'} subTitle="辅助信息" mainTitle="主信息" tag="更新中" detail={true}
            level={true} />
        <LeafNode selectMode={"check"} img={'/asset/62fd7.png'} mainTitle="主信息" tag="更新中" detail={true} level={false}
            useCase={"edit"} />
    </>
}

const Selector: FunctionComponent<SelectorProps> = (props: SelectorProps) => {
    const {
        className,
        style,
        layout = 'lr',
        ctx,
        url,
        data
    } = props

    // 处理className
    const handClass = () => {
        let str: string = 'paraui-selector';
        if (className) str += ' ' + className;
        if (layout) str += ' paraui-selector-' + layout;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            <SelectorMain />
        </div>
    )
}

export default Selector;
