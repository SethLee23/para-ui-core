/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicForm = `
import Form, {configListProps} from '@para-ui/core/Form';
import Button from '@para-ui/core/Button';
import TextField from '@para-ui/core/Form';

const configList: configListProps = [
    {
        label: '普通输入框',
        name: 'name',
        rules: {
            validate: {
                required: true,
                maxlength: 3,
                minLength: 2,
                /**
                 * 正则
                 */
                pattern: /123/,
            },
            message: {
                required: '这是必填的'
            }
        },
    },
    {
        label: '单选组',
        name: 'type',
        InputType: 'radioGroup',
        list: [
            {
                label: 'radio1',
                name: 'r1'
            },
            {
                label: 'radio2',
                name: 'r2'
            },
        ],
        rules: {
            validate: {
                required: true
            },
            message: {
                required: '必选'
            }
        },
    },
    {
        label: '复选组',
        name: 'type2',
        InputType: 'checkGroup',
        list: [
            {
                label: 'checkGroup1',
                name: 't1'
            },
            {
                label: 'checkGroup2',
                name: 't2'
            },
        ],
    },
    {
        label: '下拉',
        name: 'dir',
        tips: '这个是提示',
        InputType: 'select',
        list: [
            {
                label: '选项1',
                value: 'sel1'
            },
            {
                label: '选项2',
                value: 'sel2'
            },
            {
                label: '选项3',
                value: 'sel3'
            }
        ],
    },
    {
        label: 'switch开关',
        name: 'switch1',
        InputType: 'switch',
    },
    {
        label: '文件类型',
        name: 'projectFile',
        InputType: 'file',
        buttonLabel: '选择文件1',
        rules: {
            validate: {
                required: true
            }
        }
    },
    {
        label: '点我（动态变动选项）',
        name: 'switch2',
        InputType: 'switch',
    },
    {
        label: '普通输入框(动态加的)',
        name: 'name3',
        hide: true,
        rules: {
            validate: {
                required: true,

            },
            message: {
                required: '这是必填的'
            }
        },
    },
    {
        label: '文本域',
        name: 'desc',
        InputType: 'textarea',
        rules: {
            validate: {
                diy1: (item, val) => {
                    console.log(123);
                    return val !== '123' || '值不能为123';
                },
                diy2: (item, val) => {
                    return val !== '123456';
                }
            },
            message: {
                diy2: '值不能为123456'
            }
        }
    },
    {
        label: '自定义类型',
        name: 'diy',
        InputType: (props) => {
            const {setValue, setError} = props
            const [error, setTError] = React.useState<boolean>(false);
            return (
                <TextField
                    error={error}
                    onChange={(e: any) => {
                        const val = e.target.value
                        setValue && setValue('diy', 'value', val);
                        if (val === '123') {
                            setValue && setValue('diy', 'status', false);
                            setError && setError('diy报错123');
                            setTError(true);
                        } else {
                            setValue && setValue('diy', 'status', val);
                            setError && setError(!val && '不能为空');
                            setTError(!val);
                        }
                    }}
                />
            )
        }
    }
]

const [list, setConfigList] = React.useState([...configList]);
/**
 * 表单对象
 */
const formCom = React.useRef<{ [name: string]: any }>({});
/**
 * 校验表单
 */
const submitFuc = () => {
    const formData = formCom.current.check();
    console.log(formData, formCom);
}

return(
    <>
        <div className="para-form-demo-context">
        <Form
            type="horizontal"
            form={formCom}
            configList={list}
            onChange={(name, val) => {
                if (name === 'switch2') {
                    const tArr = [...configList];
                    tArr[7].hide = !val;
                    setConfigList([...tArr]);
                }
            }}
        />
        <Button
            variant="outlined"
            onClick={submitFuc}
        >
        校验表单
        </Button>
        </div>
    </>
)
`;
