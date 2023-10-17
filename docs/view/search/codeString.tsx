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
        <Search
            size={size}
            value={value}
            onChange={change}
            placeholder="请输入搜索内容"
        />
        <br />
        <br />
        <Search
            size={size}
            value={value}
            onChange={change}
            placeholder="请输入搜索内容"
            radius={true}
        />
    </>
)
`;
