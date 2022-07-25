/**
 * @author linhd
 * @date 2022/7/22 3:32 PM
 * @description 选择器右侧
 */
import React, {FunctionComponent, ReactNode} from 'react';
import BranchNode from "../branchNode";
import LeafNode from "../leafNode";
import Close from "@para-ui/icons/Close";
import './index.scss';

export interface SelectorDataProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 布局方式 标签 / 节点 */
    layout?: 'tag' | 'node'

    [name: string]: any;
}

const dom = () => {
    return <>
        <BranchNode img="/asset/62fd7.png" subTitle="(10)" mainTitle="主信息" tag="更新中" detail={true}
            level={false} useCase={"edit"} close={true} />
        <BranchNode img="/asset/62fd7.png" subTitle="(10)" mainTitle="主信息" tag="更新中" detail={true}
            level={false} useCase={"edit"} close={true} />
        <BranchNode img="/asset/62fd7.png" subTitle="(10)" mainTitle="主信息" tag="更新中" detail={true}
            level={false} useCase={"edit"} close={true} />
        <LeafNode img="/asset/62fd7.png" subTitle="辅助信息" mainTitle="主信息" tag="更新中" detail={true}
            level={false} useCase={"edit"} close={true} />
        <LeafNode img={'/asset/62fd7.png'} subTitle="辅助信息" mainTitle="主信息" tag="更新中" detail={true}
            level={false} useCase={"edit"} close={true} />
        <LeafNode img={'/asset/62fd7.png'} mainTitle="主信息" tag="更新中" detail={true} level={false}
            useCase={"edit"} close={true} />
    </>
}

const SelectorData: FunctionComponent<SelectorDataProps> = (props: SelectorDataProps) => {
    const {
        className,
        layout = 'node',
        style,
    } = props

    // 处理节点内容
    const handContentNode = () => {
        return (
            <div className="paraui-selector-data-node-box">
                <div className="title">
                    <span className="title-tip">已选:</span>
                    <span className="title-content">1个组织</span>
                </div>
                <div className="content">
                    {dom()}
                </div>
            </div>
        )
    }

    // 处理tag内容
    const handContentTag = () => {
        return (
            <div className="paraui-selector-data-tag-box">
                <div className="title">
                    <span className="title-tip">已选:</span>
                    <span className="title-content">1个组织</span>
                </div>
                <div className="content">
                    <span className='content-tag'>
                        <span>主要信息</span>
                        <Close/>
                    </span>
                    <span className='content-tag'>
                        <span>主要信息</span>
                        <Close/>
                    </span>
                    <span className='content-tag'>
                        <span>主要信息</span>
                        <Close/>
                    </span>
                    <span className='content-tag'>
                        <span>主要信息</span>
                        <Close/>
                    </span>
                    <span className='content-tag'>
                        <span>主要信息</span>
                        <Close/>
                    </span>
                    <span className='content-tag'>
                        <span>主要信息</span>
                        <Close/>
                    </span>
                    <span className='content-tag'>
                        <span>主要信息</span>
                        <Close/>
                    </span>
                </div>
            </div>
        )
    }

    const handClass = () => {
        let str: string = 'paraui-selector-data';
        if (layout) str += ' paraui-selector-data-' + layout;
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            {layout === 'node' ? handContentNode() : handContentTag()}
        </div>
    )
}

export default SelectorData;

