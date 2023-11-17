/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicSelectInput = `
import SelectInput from '@para-ui/core/SelectInput';

const [valueCheck1, setValueCheck1] = useState<any>([]);
const [valueRadio1, setValueRadio1] = useState<any>('');

const changeRadio1 = (val: any, e: any) => {
    setValueRadio1(val);
}

const changeCheck1 = (val: any, e: any) => {
    setValueCheck1(val);
}

const list1: any[] = [
    {
        label: '选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1',
        value: 1
    },
    {
        label: 'casd234',
        value: 'casd234'
    },
    {
        label: 'casd434',
        value: 'casd434'
    },
];

return(
    <>
        <div className="paraui-select-input-demo-item">
            <h3>单选</h3>
            <SelectInput
                label="下拉输入(超出不换行)(输入框在文本框)"
                placeholder="请输入, 回车生成"
                list={list1}
                value={valueRadio1}
                onChange={changeRadio1}
                overLine={false}
                searchModel={"outside"}
            />
            <SelectInput
                label="下拉输入(超出换行)(输入框在文本框)"
                placeholder="请输入, 回车生成"
                list={list1}
                value={valueRadio1}
                onChange={changeRadio1}
                overLine={true}
                searchModel={"outside"}
            />
            <SelectInput
                label="下拉输入(超出不换行)(输入框在浮层)"
                placeholder="请输入, 回车生成"
                list={list1}
                value={valueRadio1}
                onChange={changeRadio1}
                overLine={false}
                searchModel={"inside"}
            />
            <SelectInput
                label="下拉输入(超出换行)(输入框在浮层)"
                placeholder="请输入, 回车生成"
                list={list1}
                value={valueRadio1}
                onChange={changeRadio1}
                overLine={true}
                searchModel={"inside"}
            />
        </div>
        <div className="paraui-select-input-demo-item">
            <h3>多选</h3>
            <SelectInput
                label="下拉输入(输入框在文本框)"
                placeholder="请输入, 回车生成"
                list={list1}
                value={valueCheck1}
                onChange={changeCheck1}
                multiple={true}
                overLine={false}
                searchModel={"outside"}
            />
            <SelectInput
                label="下拉输入(超出换行)(输入框在文本框)"
                placeholder="请输入, 回车生成"
                list={list1}
                value={valueCheck1}
                onChange={changeCheck1}
                multiple={true}
                overLine={true}
                searchModel={"outside"}
            />
            <SelectInput
                label="下拉输入(超出不换行)(输入框在浮层)"
                placeholder="请输入, 回车生成"
                list={list1}
                value={valueCheck1}
                onChange={changeCheck1}
                multiple={true}
                overLine={false}
                searchModel={"inside"}
            />
            <SelectInput
                label="下拉输入(超出换行)(输入框在浮层)"
                placeholder="请输入, 回车生成"
                list={list1}
                value={valueCheck1}
                onChange={changeCheck1}
                multiple={true}
                overLine={true}
                searchModel={"inside"}
            />
        </div>
    </>
)
`;

export const inputSelectInput = `
import SelectInput from '@para-ui/core/SelectInput';

const [valueCheck1, setValueCheck1] = useState<any>([]);
const [valueRadio1, setValueRadio1] = useState<any>('');

const changeRadio1 = (val: any, e: any) => {
    setValueRadio1(val);
}

const changeCheck1 = (val: any, e: any) => {
    setValueCheck1(val);
}

return(
    <>
        <div className="paraui-select-input-demo-item">
            <h3>单选</h3>
            <SelectInput
                label="下拉输入"
                placeholder="请输入, 回车生成"
                value={valueRadio1}
                onChange={changeRadio1}
                showSelect={false}
            />
        </div>
        <div className="paraui-select-input-demo-item">
            <h3>多选</h3>
            <SelectInput
                label="下拉输入"
                placeholder="请输入, 回车生成"
                value={valueCheck1}
                onChange={changeCheck1}
                multiple={true}
                showSelect={false}
            />
        </div>
    </>
)
`;
