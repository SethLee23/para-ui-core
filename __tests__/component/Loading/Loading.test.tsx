import React from 'react';
import {render} from '@testing-library/react';
import Loading from '../../../src/Loading';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('Loading Component', () => {
    it('Loading correctly', () => {
        const Test = () => {
            return (
                <div>
                    <p>
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                        载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                        载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                    </p>
                    <Loading className={'loading-demo'}/>
                </div>
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-loading`);
        expect(dom).toBeInTheDocument();
    });
});
