import React, {useState} from 'react';
import {render, fireEvent, screen} from '@testing-library/react';
import Search from '../../../src/Search';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('Search Component', () => {
    it('Search correctly', () => {
        const Test = () => {
            return (
                <Search
                    placeholder="请输入搜索内容"
                />
            )
        }
        const {container} = render(<Test />);
        const placeholder = screen.getByText('请输入搜索内容');
        expect(placeholder).toBeInTheDocument();
        const inputDom = document.querySelector('input')!;
        fireEvent.change(inputDom, {target: {value: '123'}});
    });
    it('Search radius', () => {
        const Test = () => {
            return (
                <Search
                    placeholder="请输入搜索内容"
                    radius={true}
                    defaultValue={'123'}
                    onClickBtn={()=>{}}
                />
            )
        }
        const {container} = render(<Test />);
        const radius = document.querySelector(`.${$prefixCls}-search-radius`);
        expect(radius).toBeInTheDocument();
        const rightIcon = container.querySelector('.right-icon')!;
        fireEvent.click(rightIcon);
    });
    it('Search onChange', () => {
        let val: string = '';
        const Test = () => {
            const [value, setValue] = useState<string>('');
            const change = (str: string) => {
                val = str;
                setValue(str)
            }
            return (
                <Search
                    placeholder="请输入搜索内容"
                    value={value}
                    onChange={change}
                />
            )
        }
        const {container} = render(<Test />);
        const placeholder = container.querySelector('.text-field-label-placeholder')!;
        fireEvent.click(placeholder);
        const inputDom = document.querySelector('input')!;
        fireEvent.change(inputDom, {target: {value: '123'}});
        const rightIcon = container.querySelector('.right-icon')!;
        fireEvent.click(rightIcon);
        expect(val).toBe('123');
    })
});
