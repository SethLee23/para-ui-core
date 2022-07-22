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
import './index.scss';

export interface SelectorMainProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;

    /** 搜索 */

    [name: string]: any;
}

const list = [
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
    } = props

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
            <div className='nav-box'>
                <Breadcrumbs list={list} separator={'-'}/>
            </div>
            <div className="paraui-selector-main-list">
                <BranchNode mainTitle={'全选'} selectMode={'check'} />
                <LeafNode selectMode={'check'} mainTitle="主要信息" subTitle="辅助信息" tag="标签" />
                <LeafNode selectMode={'check'} mainTitle="主要信息" subTitle="辅助信息" tag="标签" />
                <BranchNode selectMode={'check'} mainTitle={'主要信息'} subTitle="辅助信息" tag="标签" />
                <LeafNode selectMode={'check'} mainTitle="主要信息" subTitle="辅助信息" tag="标签" />
                <BranchNode selectMode={'check'} mainTitle={'主要信息'} subTitle="辅助信息" tag="标签" />
                <BranchNode selectMode={'check'} mainTitle={'主要信息'} subTitle="辅助信息" tag="标签" />
                <div className="paraui-selector-main-list-more">
                    <span className="more-btn">查看更多</span>
                </div>
            </div>
        </div>
    )
}

export default SelectorMain;

