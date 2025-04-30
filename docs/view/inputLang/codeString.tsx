export const basicInputLang = `import InputLang from "@para-ui/core/InputLang";

return (
  <>
    <InputLang
        label={'国际化'}
        placeholder={'请输入翻译内容'}
        placeholderKey={'请输入语种'}
    />
    <InputLang
        label={'国际化'}
        required={true}
        placeholder={'请输入翻译内容'}
        placeholderKey={'请输入语种'}
    />
    <InputLang
        label={'国际化'}
        disabled={true}
        disabledTooltip={{title: '禁用提示'}}
        placeholder={'请输入翻译内容'}
        placeholderKey={'请输入语种'}
    />
    <InputLang
        label={'国际化'}
        error={true}
        helperText={'请输入'}
        placeholder={'请输入翻译内容'}
        placeholderKey={'请输入语种'}
    />
    <InputLang
        label={'国际化'}
        labelTooltip={{tooltip: '帮助提示'}}
        placeholder={'请输入翻译内容'}
        placeholderKey={'请输入语种'}
        limitLength={10}
    />
  </>
);
`
export const sizeInputLang = `import InputLang from "@para-ui/core/InputLang";

return (
  <>
    <InputLang
      label={"国际化(大)"}
      size={"large"}
      placeholder={"请输入翻译内容"}
      placeholderKey={"请输入语种"}
    />
    <InputLang
      label={"国际化(中)"}
      size={"medium"}
      placeholder={"请输入翻译内容"}
      placeholderKey={"请输入语种"}
    />
  </>
);
`
export const customInputLang = `import InputLang from "@para-ui/core/InputLang";
const [val, setValue] = useState<any>({ zh: "输入框" });

const change = (val: any) => {
  setValue(val);
};

return (
  <>
    <InputLang
      value={val}
      label={"国际化"}
      langList={[
        { label: "中文", value: "zh" },
        { label: "英文", value: "en" },
      ]}
      placeholder={"请输入翻译内容"}
      placeholderKey={"请输入语种"}
      onChange={change}
    />
  </>
);
`

export const customOutputInputLang = `import InputLang from "@para-ui/core/InputLang";
const [val, setValue] = useState<any>('{"zh":"555","en":"y","_i18n":1}');

const change = (val: any) => {
  setValue(val);
};

return (
  <>
    <InputLang
      value={val}
      label={"国际化"}
      langList={[
        { label: "中文", value: "zh" },
        { label: "英文", value: "en" },
      ]}
      placeholder={"请输入翻译内容"}
      placeholderKey={"请输入语种"}
      typeOutput={'string'}
      onChange={change}
    />
  </>
);
`
