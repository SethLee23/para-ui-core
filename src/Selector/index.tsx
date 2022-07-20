/**
 * @author linhd
 * @date 2022/7/20 11:22 AM
 * @description 选择器
 */
import React, {FunctionComponent} from 'react';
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

    const handClass = () => {
        let str: string = 'paraui-selector';
        return str;
    }

    return (
        <div className={handClass()}>

        </div>
    )
}

export default Selector;
