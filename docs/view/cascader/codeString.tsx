export const basicCascader = `
import Cascader from '@para-ui/core/Cascader';
const addressOptions = [
    {
      label: "福建",
      value: "fj",
      children: [
        {
          label: "福州",
          value: "fuzhou",
          children: [
            {
              label: "马尾",
              value: "mawei",
            },
          ],
        },
        {
          label: "泉州",
          value: "quanzhou",
        },
      ],
    },
    {
      label: "浙江",
      value: "zj",
      children: [
        {
          label: "杭州",
          value: "hangzhou",
          children: [
            {
              label: "余杭",
              value: "yuhang",
            },
          ],
        },
      ],
    },
    {
      label: "北京",
      value: "bj",
      children: [
        {
          label: "朝阳区",
          value: "chaoyang",
        },
        {
          label: "海淀区",
          value: "haidian",
          disabled: true,
        },
      ],
    },
  ];

  const [value, setValue] = useState<(string | number)[]>([]);
  const onChange = (value: (string | number)[]) => {
    setValue(value);
  };

return(
  <>
    <Cascader
      value={value}
      options={addressOptions}
      onChange={onChange}
    ></Cascader>
  </>
)`

export const disableCascader = `
import Cascader from '@para-ui/core/Cascader';
const addressOptions = [
    {
      label: "福建",
      value: "fj",
      disabled:true,
      disableTitle:'禁用原因',
      children: [
        {
          label: "福州",
          value: "fuzhou",
          children: [
            {
              label: "马尾",
              value: "mawei",
            },
          ],
        },
        {
          label: "泉州",
          value: "quanzhou",
        },
      ],
    },
    {
      label: "浙江",
      value: "zj",
      children: [
        {
          label: "杭州",
          value: "hangzhou",
          children: [
            {
              label: "余杭",
              value: "yuhang",
            },
          ],
        },
      ],
    },
    {
      label: "北京",
      value: "bj",
      children: [
        {
          label: "朝阳区",
          value: "chaoyang",
        },
        {
          label: "海淀区",
          value: "haidian",
          disabled: true,
        },
      ],
    },
  ];

  const [value, setValue] = useState<(string | number)[]>([]);
  const onChange = (value: (string | number)[]) => {
    setValue(value);
  };

return(
  <>
    <Cascader
      value={value}
      options={addressOptions}
      onChange={onChange}
    ></Cascader>
  </>
)`

export const titleCascader = `
import Cascader from '@para-ui/core/Cascader';

const addressOptions = [
    {
      label: "福建",
      value: "fj",
      children: [
        {
          label: "福州",
          value: "fuzhou",
          children: [
            {
              label: "马尾",
              value: "mawei",
            },
          ],
        },
        {
          label: "泉州",
          value: "quanzhou",
        },
      ],
    },
    {
      label: "浙江",
      value: "zj",
      children: [
        {
          label: "杭州",
          value: "hangzhou",
          children: [
            {
              label: "余杭",
              value: "yuhang",
            },
          ],
        },
      ],
    },
    {
      label: "北京",
      value: "bj",
      children: [
        {
          label: "朝阳区",
          value: "chaoyang",
        },
        {
          label: "海淀区",
          value: "haidian",
          disabled: true,
        },
      ],
    },
  ];

  const [defaultValue, setDefaultValue] = useState<(string | number)[]>(["fj", "fuzhou", "mawei"]);


return(
  <>
    <Cascader
      options={addressOptions}
      optionsTitle={['省','市','区']}
    ></Cascader>
  </>
)`
export const valueCascader = `
import Cascader from '@para-ui/core/Cascader';

const addressOptions = [
    {
      label: "福建",
      value: "fj",
      children: [
        {
          label: "福州",
          value: "fuzhou",
          children: [
            {
              label: "马尾",
              value: "mawei",
            },
          ],
        },
        {
          label: "泉州",
          value: "quanzhou",
        },
      ],
    },
    {
      label: "浙江",
      value: "zj",
      children: [
        {
          label: "杭州",
          value: "hangzhou",
          children: [
            {
              label: "余杭",
              value: "yuhang",
            },
          ],
        },
      ],
    },
    {
      label: "北京",
      value: "bj",
      children: [
        {
          label: "朝阳区",
          value: "chaoyang",
        },
        {
          label: "海淀区",
          value: "haidian",
          disabled: true,
        },
      ],
    },
  ];

  const [defaultValue, setDefaultValue] = useState<(string | number)[]>(["fj", "fuzhou", "mawei"]);


return(
  <>
    <Cascader
      value={defaultValue}
      options={addressOptions}
      onChange={(val: React.SetStateAction<(string | number)[]>) => {
        setDefaultValue(val)
      }}
    ></Cascader>
  </>
)`
export const customJoinCascader = `
import Cascader from '@para-ui/core/Cascader';
import Alipay from "@para-ui/icons/Alipay";

const data = [
    {
        'label': '福建',
        'value': 'fj',
        'children': [{
            'label': '福州',
            'value': 'fuzhou',
            'children': [{
                'label': '马尾',
                'value': 'mawei',
            }],
        }, {
            'label': '泉州',
            'value': 'quanzhou',
        }],
    }, {
        'label': '浙江',
        'value': 'zj',
        'children': [{
            'label': '杭州',
            'value': 'hangzhou',
            'children': [{
                'label': '余杭',
                'value': 'yuhang',
            }],
        }],
    }, {
        'label': '北京',
        'value': 'bj',
        'children': [{
            'label': '朝阳区',
            'value': 'chaoyang',
        }, {
            'label': '海淀区',
            'value': 'haidian',
        }],
    }
];
const onChange = (value: (string | number)[]) => {
    setValue(value);
};
return(
  <>
    <Cascader
    options={addressOptions}
    expandJoin=','
    expandIcon={<Alipay/>}
    />
  </>
)`
export const disabledCascader = `
import Cascader from '@para-ui/core/Cascader';

const addressOptions = [
    {
      label: "福建",
      value: "fj",
      children: [
        {
          label: "福州",
          value: "fuzhou",
          children: [
            {
              label: "马尾",
              value: "mawei",
            },
          ],
        },
        {
          label: "泉州",
          value: "quanzhou",
        },
      ],
    },
    {
      label: "浙江",
      value: "zj",
      children: [
        {
          label: "杭州",
          value: "hangzhou",
          children: [
            {
              label: "余杭",
              value: "yuhang",
            },
          ],
        },
      ],
    },
    {
      label: "北京",
      value: "bj",
      children: [
        {
          label: "朝阳区",
          value: "chaoyang",
        },
        {
          label: "海淀区",
          value: "haidian",
          disabled: true,
        },
      ],
    },
  ];

  const [value, setValue] = useState<(string | number)[]>([]);
  const onChange = (value: (string | number)[]) => {
    setValue(value);
  };

return(
  <>
    <Cascader
      disabled
      options={addressOptions}
    ></Cascader>
  </>
)`
export const loadingCascader = `import Cascader from '@para-ui/core/Cascader';

const [value, setValue] = useState<(string | number)[]>([]);
const [loading, setLoading] = useState(true);

const addressOptions = [
    {
      label: "福建",
      value: "fj",
      children: [
        {
          label: "福州",
          value: "fuzhou",
          children: [
            {
              label: "马尾",
              value: "mawei",
            },
          ],
        },
        {
          label: "泉州",
          value: "quanzhou",
        },
      ],
    },
    {
      label: "浙江",
      value: "zj",
      children: [
        {
          label: "杭州",
          value: "hangzhou",
          children: [
            {
              label: "余杭",
              value: "yuhang",
            },
          ],
        },
      ],
    },
    {
      label: "北京",
      value: "bj",
      children: [
        {
          label: "朝阳区",
          value: "chaoyang",
        },
        {
          label: "海淀区",
          value: "haidian",
          disabled: true,
        },
      ],
    },
  ];

  const onChange = (value: (string | number)[]) => {
    setValue(value);
  };

  return(
  <>
    <Cascader
      value={value}
      options={addressOptions}
      loading={loading}
      onChange={onChange}
      >
      </Cascader>
  </>
)`
export const triggerCascader = `
import Cascader from '@para-ui/core/Cascader';

const [value, setValue] = useState<(string | number)[]>([]);
const onChange = (value: (string | number)[]) => {
  setValue(value);
};

const addressOptions = [
    {
      label: "福建",
      value: "fj",
      children: [
        {
          label: "福州",
          value: "fuzhou",
          children: [
            {
              label: "马尾",
              value: "mawei",
            },
          ],
        },
        {
          label: "泉州",
          value: "quanzhou",
        },
      ],
    },
    {
      label: "浙江",
      value: "zj",
      children: [
        {
          label: "杭州",
          value: "hangzhou",
          children: [
            {
              label: "余杭",
              value: "yuhang",
            },
          ],
        },
      ],
    },
    {
      label: "北京",
      value: "bj",
      children: [
        {
          label: "朝阳区",
          value: "chaoyang",
        },
        {
          label: "海淀区",
          value: "haidian",
          disabled: true,
        },
      ],
    },
  ];


return(
  <>
    <Cascader
      options={addressOptions}
      expandTrigger='hover'
    ></Cascader>
  </>
)`
export const downChangeCascader = `
import Cascader from '@para-ui/core/Cascader';

const addressOptions = [
    {
      label: "福建",
      value: "fj",
      children: [
        {
          label: "福州",
          value: "fuzhou",
          children: [
            {
              label: "马尾",
              value: "mawei",
            },
          ],
        },
        {
          label: "泉州",
          value: "quanzhou",
        },
      ],
    },
    {
      label: "浙江",
      value: "zj",
      children: [
        {
          label: "杭州",
          value: "hangzhou",
          children: [
            {
              label: "余杭",
              value: "yuhang",
            },
          ],
        },
      ],
    },
    {
      label: "北京",
      value: "bj",
      children: [
        {
          label: "朝阳区",
          value: "chaoyang",
        },
        {
          label: "海淀区",
          value: "haidian",
          disabled: true,
        },
      ],
    },
  ];

  const [value, setValue] = useState<(string | number)[]>([]);
  const [options, setOptions] = useState(addressOptions);
  const onChange = (value: (string | number)[]) => {
    setValue(value);
  };


return(
  <>
    <Cascader
      value={value}
      changeOnSelect
      options={options}
      onChange={onChange}
    ></Cascader>
  </>
)`
export const childrenCascader = `
import Cascader from '@para-ui/core/Cascader';

const [value, setValue] = useState<(string | number)[]>([]);
const onChange = (value: (string | number)[]) => {
  setValue(value);
};

const addressOptions = [
    {
        'label': '福建',
        'value': 'fj',
        'children': [{
            'label': '福州',
            'value': 'fuzhou',
            'children': [{
                'label': '马尾',
                'value': 'mawei',
            }],
        }, {
            'label': '泉州',
            'value': 'quanzhou',
        }],
    }, {
        'label': '浙江',
        'value': 'zj',
        'children': [{
            'label': '杭州',
            'value': 'hangzhou',
            'children': [{
                'label': '余杭',
                'value': 'yuhang',
            }],
        }],
    }, {
        'label': '北京',
        'value': 'bj',
        'children': [{
            'label': '朝阳区',
            'value': 'chaoyang',
        }, {
            'label': '海淀区',
            'value': 'haidian',
        }],
    }
];

return(
  <>
    <Cascader options={addressOptions} onChange={onChange} value={value}>
    <div>这是我得自定义节点</div>
    </Cascader>
  </>
)`