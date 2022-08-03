/**
* @author linhd
* @date 2022/8/3 10:19 AM
* @description 远程数据集合
*/
import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../../components/codeBox';


const SelectorLocal: FunctionComponent = () => {
    const [val, setVal] = useState<any>([]);

    /** 改变 */
    const onchange = (val: any, node: any, rawData: any) => {
        setVal(val);
        console.log(val, node, rawData, 'onchange');
    }

    return (
        <CodeBox
            code={''}
            title={'远程数据集合'}
            description={''}
        >
            <div>
                参考本地数据集合列子
            </div>
        </CodeBox>
    )
}

export default SelectorLocal;

