export const basicInputNumber = `import InputNumber from "@para-ui/core/InputNumber";

const [val, setVal] = useState<number>(15);

const change = (val: any) => {
  console.log(val);
  setVal(val);
};

return (
  <>
        <InputNumber
            label={'数字输入框(上下加减)'}
            placeholder={'请输入'}
            onChange={change}
        />
        <InputNumber
            label={'数字输入框(必填)'}
            placeholder={'请输入'}
            required={true}
            onChange={change}
        />
        <InputNumber
            label={'数字输入框(禁用)'}
            placeholder={'请输入'}
            disabled={true}
            disabledTooltip={{title: '禁用提示'}}
            onChange={change}
        />
        <InputNumber
            label={'数字输入框(禁用加)'}
            placeholder={'请输入'}
            disabledAdd={true}
            disabledTooltipAdd={{title: '禁用提示'}}
            onChange={change}
        />
        <InputNumber
            label={'数字输入框(禁用减)'}
            placeholder={'请输入'}
            disabledReduce={true}
            disabledTooltipReduce={{title: '禁用提示'}}
            onChange={change}
        />
        <InputNumber
            label={'数字输入框(必填)'}
            placeholder={'请输入'}
            required={true}
            onChange={change}
            error={true}
            helperText={'请输入'}
        />
        <InputNumber
            label={'数字输入框'}
            placeholder={'请输入'}
            onChange={change}
            labelTooltip={{tooltip: '帮助提示'}}
        />
       <InputNumber
            label={'数字输入框(前后缀)'}
            placeholder={'请输入'}
            onChange={change}
            addonAfter={'秒'}
            addonBefore={'数字'}
       />
  </>
);
`
export const sizeInputNumber = `import InputNumber from "@para-ui/core/InputNumber";
const [val, setVal] = useState<number>(15);

const change = (val: any) => {
  console.log(val);
  setVal(val);
};

return (
  <>
    <InputNumber label={"数字输入框(大)"} placeholder={'请输入'} size={"large"} onChange={change} />
    <InputNumber label={"数字输入框(中)"} placeholder={'请输入'} size={"medium"} onChange={change} />
  </>
);
`
export const limitInputNumber = `import InputNumber from "@para-ui/core/InputNumber";

const [val, setVal] = useState<number>(15);
const [val1, setVal1] = useState<number>();
const [val2, setVal2] = useState<number>();

const change = (val: any) => {
  console.log(val);
  setVal(val);
};

const change1 = (val: any) => {
  console.log(val);
  setVal1(val);
};

const change2 = (val: any) => {
  console.log(val);
  setVal2(val);
};

return (
  <>
    <InputNumber
      label={"数字输入框(最大)"}
      placeholder={'请输入'}
      value={val}
      max={10}
      onChange={change}
    />
    <InputNumber
      label={"数字输入框(最小)"}
      placeholder={'请输入'}
      value={val1}
      min={1}
      onChange={change1}
    />
    <InputNumber
      label={"数字输入框(最大最小)"}
      placeholder={'请输入'}
      value={val2}
      min={1}
      max={10}
      onChange={change2}
    />
  </>
);
`
