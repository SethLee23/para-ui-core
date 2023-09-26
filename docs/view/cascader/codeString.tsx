/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 级联选择器
 */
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

<Cascader
  value={value}
  options={addressOptions}
  onChange={onChange}
></Cascader>
`;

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


<Cascader
  options={addressOptions}
  optionsTitle={['省','市','区']}
></Cascader>
`;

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


<Cascader
  value={value}
  options={addressOptions}
  onChange={(val: React.SetStateAction<(string | number)[]>) => {
    setDefaultValue(val)
  }}
></Cascader>
`;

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
<Cascader
options={addressOptions}
expandJoin=','
expandIcon={<Alipay/>}
/>
`;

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

<Cascader
  disabled
  options={addressOptions}
></Cascader>
`;

export const loadingCascader = `import Cascader from '@para-ui/core/Cascader';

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
  const [loading, setLoading] = useState(true);
  setTimeout(() => {
    setLoading(false);
  }, 2000);
  const onChange = (value: (string | number)[]) => {
    setValue(value);
  };

  <Cascader
  value={value}
  options={addressOptions}
  loading={loading}
  onChange={onChange}
  >
  </Cascader>
`;

export const triggerCascader = `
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

<Cascader
  options={addressOptions}
  expandTrigger='hover'
></Cascader>
`;

export const downChangeCascader = `
import Cascader from '@para-ui/core/Cascader';
import LoadingOutlined from "@para-ui/icons/LoadingF";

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

  const loadData = (selectedOptions: string | any[]) => {
    const targetOption = selectedOptions[selectedOptions.length - 1];
    targetOption.loading = true;
    // 动态加载下级数据
    setTimeout(() => {
      targetOption.loading = false;
      targetOption.children = [
        {
          label:'动态加载1',
          value: "dynamic1",
          isLeaf: false,
        },
        {
          label: '动态加载2',
          value: "dynamic2",
        },
      ];
      setOptions([...options]);
    }, 500);
  };

<Cascader
  value={value}
  options={options}
  loadingIcon={<LoadingOutlined/>}
  loadData={loadData}
  onChange={onChange}
></Cascader>
`;

export const childrenCascader = `
import Cascader from '@para-ui/core/Cascader';

const [value, setValue] = useState<(string | number)[]>([]);
const onChange = (value: (string | number)[]) => {
  setValue(value);
};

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

<Cascader options={addressOptions} onChange={onChange} value={value}>
<div>这是我得自定义节点</div>
</Cascader>
`;
