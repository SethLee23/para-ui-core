/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicSearch = `
import Search from '@para-ui/core/Search';
import ButtonGroup from '@para-ui/core/ButtonGroup';

const [value, setValue] = useState<string>('');
const [size, setSize] = useState<any>('large');

const clickBtnSize = (item: any) => {
    setSize(item.value)
}

const change = (str: any) => {
    console.log(str)
    setValue(str)
}

// 点击右侧按钮
const onClickRightIcon = () => {
    setValue('');
    console.log('onClickRightIcon', value)
}

const onClickBtn = (val: string) => {
    console.log('onClickBtn', val)
}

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
<Search
    size={size}
    value={value}
    onChange={change}
    placeholder="请输入搜索内容"
    onClickRightIcon={onClickRightIcon}
    onClickBtn={onClickBtn}
/>
`;

export const insideSearch = `
import Search from '@para-ui/core/Search';

const change = (str: any) => {
    console.log(str)
    setValue(str)
}

// 点击右侧按钮
const onClickRightIcon = () => {
    console.log('onClickRightIcon', value)
}

const onClickBtn = (val: string) => {
    console.log('onClickBtn', val)
}

<Search
    btnType="inside"
    onChange={change}
    placeholder="请输入搜索内容"
    btnText="搜索"
    onClickRightIcon={onClickRightIcon}
    onClickBtn={onClickBtn}
/>
`;

export const noBtnTextSearch = `

const change = (str: any) => {
    console.log(str)
    setValue(str)
}

// 点击右侧按钮
const onClickRightIcon = () => {
    console.log('onClickRightIcon', value)
}

const onClickBtn = (val: string) => {
    console.log('onClickBtn', val)
}

<Search
    btnType="inside"
    onChange={change}
    placeholder="请输入搜索内容"
    onClickRightIcon={onClickRightIcon}
    onClickBtn={onClickBtn}
/>
`;

export const noBtnSearch = `
import Search from '@para-ui/core/Search';

const change = (str: any) => {
    console.log(str)
    setValue(str)
}

// 点击右侧按钮
const onClickRightIcon = () => {
    console.log('onClickRightIcon', value)
}

const onClickBtn = (val: string) => {
    console.log('onClickBtn', val)
}

<Search
    showBtn={false}
    btnType="inside"
    onChange={change}
    placeholder="请输入搜索内容"
    onClickRightIcon={onClickRightIcon}
    onClickBtn={onClickBtn}
/>
`;

export const customSearch = `
import Search from '@para-ui/core/Search';
import SearchIcon from '@para-ui/icons/Search';

const change = (str: any) => {
    console.log(str)
    setValue(str)
}

// 点击右侧按钮
const onClickRightIcon = () => {
    console.log('onClickRightIcon', value)
}

<Search
    rightIconExist={true}
    showBtn={false}
    rightIcon={<SearchIcon />}
    btnType="inside"
    onChange={change}
    placeholder="请输入搜索内容"
    onClickRightIcon={onClickRightIcon}
/>
`;
