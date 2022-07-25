/**
 * @author linhd
 * @date 2022/7/22 3:32 PM
 * @description 选择器主体
 */
import React, {FunctionComponent, ReactNode} from 'react';
import BranchNode from "../branchNode";
import LeafNode from "../leafNode";
import Search from '../../Search';
import Breadcrumbs from "../../Breadcrumbs";
import {SelectorAnyJson, SelectorLeafBranchNodeProps, SelectorMainProps, SelectorNodeProps} from '../interface';
import './index.scss';

const list1 = [
    {
        label: '主页',
    },
    {
        label: '管理',
    },
    {
        label: '新建'
    }
]

const SelectorMain: FunctionComponent<SelectorMainProps> = (props: SelectorMainProps) => {
    const {
        className,
        style,
        nodeMode = 'branch',
        loadMore = false,
        isAllCheck = false,
        list
    } = props

    /** 全选 */
    const handAllCheck = () => {
        if (!isAllCheck) return null;
        return (
            <BranchNode mainTitle={'全选'} selectMode={'check'} />
        )
    }

    /** 查看更多 */
    const handLoadMore = () => {
        if (!loadMore) return null;
        return (
            <div className="paraui-selector-main-list-more">
                <span className="more-btn">查看更多</span>
            </div>
        )
    }

    /** 判断是否是叶子节点 */
    const handNodeDom = (nodeConfig: SelectorLeafBranchNodeProps) => {
        let Dom = LeafNode;
        if (nodeMode === 'branch') {
            Dom = BranchNode;
        }
        // 叶子节点
        if (nodeConfig.isLeaf !== undefined) {
            Dom = nodeConfig.isLeaf ? LeafNode : BranchNode;
        }
        return Dom
    }

    /** 处理每个节点的配置 */
    const handNodeConfig = (item: SelectorAnyJson): SelectorLeafBranchNodeProps => {
        let json = {

        }
        return json;
    }

    /** 处理节点 */
    const handNode = () => {
        return (
            list?.map((item: SelectorAnyJson, index: number) => {
                const _paraui_select_node: SelectorNodeProps = item._paraui_selector_node || {};
                let Dom = handNodeDom(_paraui_select_node);
                return (
                    <Dom
                        key={index}
                        {...handNodeConfig(item)}
                    />
                )
            })
        )
    }

    // 处理class
    const handClass = () => {
        let str: string = 'paraui-selector-main paraui-selector-main-select';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            <Search
                btnType="inside"
            />
            <div className="nav-box">
                <Breadcrumbs list={list1} separator={'-'} />
            </div>
            <div className="paraui-selector-main-list">
                {/* 全选 */}
                {handAllCheck()}
                {/*<LeafNode selectMode={'check'} mainTitle="主要信息" subTitle="辅助信息" tag="标签" level={true} />
                <LeafNode selectMode={'check'} mainTitle="主要信息" subTitle="辅助信息" tag="标签" />
                <BranchNode selectMode={'check'} mainTitle={'主要信息'} subTitle="辅助信息" tag="标签" />
                <LeafNode selectMode={'check'} mainTitle="主要信息" subTitle="辅助信息" tag="标签" />
                <BranchNode selectMode={'check'} mainTitle={'主要信息'} subTitle="辅助信息" tag="标签" />
                <BranchNode selectMode={'check'} mainTitle={'主要信息'} subTitle="辅助信息" tag="标签" />*/}
                {/* 处理节点 */}
                {handNode()}
                {/* 查看更多 */}
                {handLoadMore()}
            </div>
        </div>
    )
}

export default SelectorMain;

