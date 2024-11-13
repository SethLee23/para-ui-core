/**
 * @author linhd
 * @date 2024/7/29 10:31
 * @description 范围输入框
 */
export const basicRangeInput = `
import RangeInput from '@para-ui/core/RangeInput';

const [val, setVal] = useState<[number | null, number | null]>([null, null]);

const changeValue = (val:[number | null, number | null], index:number) => {
    setVal(val);
}

return (
    <>
        <RangeInput 
            label="范围输入框"
            placeholder="请输入" 
        />
        <RangeInput 
            label={"范围输入框（value）"}
            placeholder={['请输入', '请输入']} 
            value={val} 
            onChange={changeValue}
        />
        <RangeInput 
            label="范围输入框（自定义间隔符）"
            placeholder="请输入" 
            separator='-'
        />
        <RangeInput
            label="范围输入框（禁用）"
            value={[1, 100]}
            disabled={true}
            disabledTooltip={{ title: "禁用提示" }}
        />
        <RangeInput
            label="范围输入框（禁用前）"
            value={[1, 100]}
            disabled={[true, false]}
            disabledTooltip={[{ title: "禁用提示" }, {}]}
        />
        <RangeInput
            label="范围输入框（禁用后）"
            value={[1, 100]}
            disabled={[false, true]}
            disabledTooltip={[{}, {title: "禁用提示"}]}
        />
        <RangeInput 
            label={"范围输入框"} 
            placeholder={"请输入"} 
            required={true} 
        />
         <RangeInput
             label="范围输入框"
             placeholder="请输入"
             error={true}
             helperText="请输入"
        />
        <RangeInput
             label="范围输入框"
             placeholder="请输入"
             labelTooltip={{
                tooltip: "帮助提示",
             }}
        />
        <RangeInput 
            label="范围输入框（单位）"
            placeholder="请输入" 
            unit='次'
        />
    </>
)
`;

export const sizeRangeInput = `
import RangeInput from '@para-ui/core/RangeInput';

return (
    <>
        <RangeInput 
            size='small'
            label="范围输入框"
            placeholder="请输入" 
            unit='次'
        />
        <RangeInput 
            size='large'
            label="范围输入框"
            placeholder="请输入" 
            unit='次'
        />
    </>
)
`;

export const warningRangeInput = `
import RangeInput from '@para-ui/core/RangeInput';

return (
    <RangeInput  
        label="范围输入框"
        placeholder="请输入" 
        warningMessage="范围中后面的数字不能小于前面的"
    />
)
`;
