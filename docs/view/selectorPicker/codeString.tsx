/**
 * @author Hanz
 * @date 2022/1/24 下午3:12
 * @description
 */
export const basicPicker = `
import SelectorPicker from '@para-ui/core/SelectorPicker';

const data: any = [
    {label: '1-11-11-11-11-11-11-11-11-11-11-11-11-11-11-11-11-11-11-1',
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

const [size, setSize] = useState<any>('large');
const [allowClear, setAllowClear] = useState<boolean>(false);

const clickBtnClean = (item: any) => {
    setAllowClear(item.value === 'true' ? true : false)
}

const clickBtnSize = (item: any) => {
    setSize(item.value)
}

return(
    <>
        <div style={{marginBottom: '20px'}}>
            <ButtonGroup
                mode={'text'}
                onClick={clickBtnSize}
                data={[
                    {
                        text: '小(small)',
                        value: 'small'
                    },
                    {
                        text: '中(medium)',
                        value: 'medium'
                    },
                    {
                        text: '大(large)',
                        value: 'large'
                    },
                ]}
            />
        </div>
        <div style={{marginBottom: '20px'}}>
            <ButtonGroup
                mode={'text'}
                onClick={clickBtnClean}
                data={[
                    {
                        text: '清空',
                        value: 'true'
                    },
                    {
                        text: '无清空',
                        value: 'false'
                    }
                ]}
            />
        </div>
        <div className="paraui-select-demo-item">
            <h3>单选</h3>
            <SelectorPicker
                label={'下拉选择器（超出不换行）'}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器（超出换行）'}
                overLine={true}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器（必填）'}
                required={true}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器（禁用）'}
                disabled={true}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器（错误）'}
                error={true}
                helperText={'请选择'}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器'}
                labelTooltip={{
                    tooltip: '帮助提示'
                }}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器'}
                labelTooltip={{
                    tooltip: '帮助提示',
                    tooltipType: 'line'
                }}
                size={size}
                allowClear={allowClear}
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
        </div>
        <div className="paraui-select-demo-item">
            <h3>多选</h3>
            <SelectorPicker
                label={'下拉选择器（超出不换行）'}
                multiple={true}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器（超出换行）'}
                multiple={true}
                overLine={true}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器（必填）'}
                multiple={true}
                required={true}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器（禁用）'}
                multiple={true}
                disabled={true}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器（错误）'}
                multiple={true}
                error={true}
                helperText={'请选择'}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器'}
                multiple={true}
                labelTooltip={{
                    tooltip: '帮助提示'
                }}
                size={size}
                allowClear={allowClear}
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
            <SelectorPicker
                label={'下拉选择器'}
                multiple={true}
                labelTooltip={{
                    tooltip: '帮助提示',
                    tooltipType: 'line'
                }}
                size={size}
                allowClear={allowClear}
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
        </div>
    </>
)
`;

export const controlPicker = `
import SelectorPicker from '@para-ui/core/SelectorPicker';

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

const [valueCheck, setValueCheck] = React.useState<any>([]);
const [valueRadio, setValueRadio] = React.useState<any>([]);

const onChangeCheck = (val: any) => {
    setValueCheck(val)
}

const onChangeRadio = (val: any) => {
    setValueRadio(val)
}

return (
    <>
        <div className="paraui-select-demo-item">
            <h3>单选</h3>
            <SelectorPicker
                label={'下拉选择器'}
                value={valueRadio}
                onChange={onChangeRadio}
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
        </div>
        <div className="paraui-select-demo-item">
            <h3>多选</h3>
            <SelectorPicker
                label={'下拉选择器'}
                multiple={true}
                value={valueCheck}
                onChange={onChangeCheck}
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
        </div>
    </>
)
`;


