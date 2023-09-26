import React from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import SelectorPicker from '../../../src/SelectorPicker';
import {sleep} from "../../utils";
import Select from "../../../src/Select";
import {$prefixCls} from "../../../src/GlobalContext/constant";

const data: any = [
    {
        label: '1-11-11-11-11-11-11-11-11-11-11-11-11-11-11-11-11-11-11-1',
        key: '1-1',
        info: '11',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        parentId: '1-1',
        info: '111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-2',
        parentId: '1-1',
        key: '1-1-2',
        info: '112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-3',
        parentId: '1-1',
        key: '1-1-3',
        info: '113',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-3',
        parentId: '1-2',
        key: '1-2-3',
        info: '123',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        parentId: '1-3',
        info: '131',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        parentId: '1-3',
        info: '132',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-3',
        parentId: '1-3',
        key: '1-3-3',
        info: '133',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
];

describe('SelectorPicker Component', () => {
    it('SelectorPicker correctly', async () => {
        const Test = () => {
            return (
                <SelectorPicker
                    defaultValue={{key: '1-1'}}
                    label={'下拉选择器'}
                    placeholder="请选择"
                    selectorProps={{
                        data,
                        fieldConfig: {
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        },
                        breadcrumbsHead: {
                            label: '上海派拉',
                            value: ''
                        }
                    }}
                />
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            const labelDom = screen.getByText('下拉选择器');
            expect(!!labelDom).toBe(true);
        })
    });
    it('SelectorPicker required', async () => {
        const Test = () => {
            return (
                <SelectorPicker
                    required={true}
                    label={'下拉选择器'}
                    placeholder="请选择"
                    selectorProps={{
                        data,
                        fieldConfig: {
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        },
                        breadcrumbsHead: {
                            label: '上海派拉',
                            value: ''
                        }
                    }}
                />
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            const requiredDom = container.querySelector('.label-required');
            expect(requiredDom).toBeInTheDocument();
            const placeholderDom = screen.getByText('请选择');
            expect(!!placeholderDom).toBe(true);
        })
    });
    it('SelectorPicker disabled', () => {
        const Test = () => {
            return (
                <SelectorPicker
                    label="下拉框"
                    placeholder="请选择"
                    disabled={true}
                    disabledTooltip={{title: '禁用提示'}}
                    multiple={true}
                    value={[{key: '1-1'}]}
                    selectorProps={{
                        data,
                        fieldConfig: {
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        },
                        breadcrumbsHead: {
                            label: '上海派拉',
                            value: ''
                        }
                    }}
                />
            )
        }
        render(<Test />);
        const disabledDom = document.querySelector(`.${$prefixCls}-selector-picker-disabled`);
        expect(disabledDom).toBeInTheDocument();
    })
    it('SelectorPicker error', () => {
        const Test = () => {
            return (
                <SelectorPicker
                    label="下拉框"
                    placeholder="请选择"
                    error={true}
                    helperText={'请输入'}
                    multiple={true}
                    value={[{key: '1-1'}]}
                    selectorProps={{
                        data,
                        fieldConfig: {
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        },
                        breadcrumbsHead: {
                            label: '上海派拉',
                            value: ''
                        }
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const errorDom = container.querySelector(`.${$prefixCls}-selector-picker-error`);
        expect(errorDom).toBeInTheDocument();
        const closeDom = container.querySelector('.check-select-content-item svg')!;
        fireEvent.click(closeDom);
    })
    it('SelectorPicker help', () => {
        const Test = () => {
            return (
                <SelectorPicker
                    label="下拉框"
                    placeholder="请选择"
                    labelTooltip={{
                        tooltip: '帮助提示',
                        className: 'help-tooltip'
                    }}
                    selectorProps={{
                        data,
                        fieldConfig: {
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        },
                        breadcrumbsHead: {
                            label: '上海派拉',
                            value: ''
                        }
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const helpDom = container.querySelector(`.${$prefixCls}-help`);
        expect(helpDom).toBeInTheDocument();
    })
    it('SelectorPicker allowClear', () => {
        let val: string = '1-1';
        const Test = () => {
            return (
                <SelectorPicker
                    label="下拉框"
                    placeholder="请选择"
                    allowClear={true}
                    defaultValue={{key: '1-1'}}
                    labelTooltip={{
                        tooltip: '帮助提示',
                        className: 'help-tooltip'
                    }}
                    selectorProps={{
                        data,
                        fieldConfig: {
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        },
                        breadcrumbsHead: {
                            label: '上海派拉',
                            value: ''
                        }
                    }}
                    onChange={(value) => {
                        val = '';
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-selector-picker-clear`);
        expect(!!dom).toBe(true);
        const clearDom = container.querySelector('.selector-picker-clear')!;
        fireEvent.click(clearDom);
        expect(val).toBe('');
    })
    it('SelectorPicker radio onChange', async () => {
        let valCom: any = {};
        const Test = () => {
            const [valueRadio, setValueRadio] = React.useState<any>([]);
            const onChangeRadio = (val: any) => {
                valCom = val;
                setValueRadio(val)
            }
            return (
                <SelectorPicker
                    label="下拉框"
                    placeholder="请选择"
                    value={valueRadio}
                    allowClear={true}
                    defaultValue={{key: '1-1'}}
                    labelTooltip={{
                        tooltip: '帮助提示',
                        className: 'help-tooltip'
                    }}
                    selectorProps={{
                        data,
                        fieldConfig: {
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        },
                        breadcrumbsHead: {
                            label: '上海派拉',
                            value: ''
                        }
                    }}
                    onChange={onChangeRadio}
                />
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            const selectContent = container.querySelector(`.selector-picker-wrapper`)!;
            fireEvent.click(selectContent);
            await sleep(1000);
            const nodeItem = document.querySelector(`.selector-main-list-content-box .${$prefixCls}-selector-node:first-child`)!;
            fireEvent.click(nodeItem);
            await sleep(300);
            expect(valCom.key).toBe('1-1')
        })
    })
    it('SelectorPicker check onChange', async () => {
        let valCom: any = {};
        const Test = () => {
            const [valueCheck, setValueCheck] = React.useState<any>([]);

            const onChangeCheck = (val: any) => {
                valCom = val;
                setValueCheck(val)
            }

            return (
                <SelectorPicker
                    label="下拉框"
                    placeholder="请选择"
                    multiple={true}
                    value={valueCheck}
                    onChange={onChangeCheck}
                    allowClear={true}
                    defaultValue={{key: '1-1'}}
                    labelTooltip={{
                        tooltip: '帮助提示',
                        className: 'help-tooltip'
                    }}
                    selectorProps={{
                        data,
                        fieldConfig: {
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        },
                        breadcrumbsHead: {
                            label: '上海派拉',
                            value: ''
                        }
                    }}
                />
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            const selectContent = container.querySelector(`.selector-picker-wrapper`)!;
            fireEvent.click(selectContent);
            await sleep(1000);
            const nodeItem = document.querySelector(`.selector-main-list-content-box .${$prefixCls}-selector-node:first-child`)!;
            fireEvent.click(nodeItem);
            await sleep(300);
            expect(valCom[0].key).toBe('1-1');
            const allSelect = document.querySelector(`.selector-main-list > .${$prefixCls}-selector-node`)!;
            fireEvent.click(allSelect);
            const checkDom = document.querySelector(`.selector-picker-wrapper-content-check`)!;
            Object.defineProperty(checkDom, 'scrollHeight', {value: 60});
            Object.defineProperty(checkDom, 'clientHeight', {value: 30});
            window.dispatchEvent(new Event('resize'));
            await sleep(300);
        })
    })
});
