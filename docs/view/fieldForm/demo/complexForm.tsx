export const complexForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Select from '@para-ui/core/Select';
import Button from '@para-ui/core/Button';

const onFinish = (values: any) => {
  console.log('Received values of form: ', values);
};

return (
    <FieldForm
        name="complex-form"
        onFinish={onFinish}
    >
        <FieldForm.Item label="Username">
            <div>
                <FieldForm.Item
                    name="username"
                    noStyle
                    rules={[{ required: true, message: 'Username is required' }]}
                >
                    <TextField
                        style={{ width: 160 }}
                        placeholder="Please input"
                    />
                </FieldForm.Item>
                <Button variant="text">Need Help?</Button>
            </div>
        </FieldForm.Item>
        <FieldForm.Item label="Address">
            <div>
                <FieldForm.Item
                    name={['address', 'province']}
                    noStyle
                    rules={[{ required: true, message: 'Province is required' }]}
                >
                    <Select
                        label={'下拉框'}
                        placeholder={'Select province'}
                        list={[
                            {
                                label: 'Zhejiang',
                                value: 'Zhejiang'
                            },
                            {
                                label: 'Jiangsu',
                                value: 'Jiangsu'
                            }
                        ]}
                    />
                </FieldForm.Item>
                <FieldForm.Item
                    name={['address', 'street']}
                    noStyle
                    rules={[{ required: true, message: 'Street is required' }]}
                >
                    <TextField
                        style={{ width: '50%' }}
                        placeholder="Input street"
                    />
                </FieldForm.Item>
            </div>
        </FieldForm.Item>
        <FieldForm.Item
            label="BirthDate"
            style={{ marginBottom: 0 }}
        >
            <FieldForm.Item
                name="year"
                rules={[{ required: true }]}
                style={{ display: 'inline-block', width: 'calc(50% - 8px)' }}
            >
                <TextField placeholder="Input birth year" />
            </FieldForm.Item>
            <FieldForm.Item
                name="month"
                rules={[{ required: true }]}
                style={{ display: 'inline-block', width: 'calc(50% - 8px)', margin: '0 8px' }}
            >
                <TextField placeholder="Input birth month" />
            </FieldForm.Item>
        </FieldForm.Item>
        <FieldForm.Item
            label=" "
            colon={false}
        >
            <Button type="submit">提交</Button>
        </FieldForm.Item>
    </FieldForm>
)`;

export const customizedFormControls = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Select from '@para-ui/core/Select';
import Button from '@para-ui/core/Button';

type Currency = 'rmb' | 'dollar';
const PriceInput = (props: any) => {
    const { id, value = {}, onChange } = props;
    const [number, setNumber] = React.useState<number>(0);
    const [currency, setCurrency] = React.useState<Currency>('rmb');

    const triggerChange = (changedValue: { number?: number; currency?: Currency }) => {
        onChange?.({ number, currency, ...value, ...changedValue });
    };

    const onNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newNumber = parseInt(e.target.value || '0', 10);
        if (Number.isNaN(number)) {
            return;
        }
        if (!('number' in value)) {
            setNumber(newNumber);
        }
        triggerChange({ number: newNumber });
    };

    const onCurrencyChange = (newCurrency: Currency) => {
        if (!('currency' in value)) {
            setCurrency(newCurrency);
        }
        triggerChange({ currency: newCurrency });
    };

    return (
        <span id={id}>
            <TextField
                value={value.number || number}
                onChange={onNumberChange}
                style={{ width: 100 }}
            />
            <Select
                value={value.currency || currency}
                style={{ width: 80, margin: '0 8px' }}
                onChange={onCurrencyChange}
                list={[
                    { label: 'RMB', value: 'rmb' },
                    { label: 'Dollar', value: 'dollar' }
                ]}
            />
        </span>
    );
};

const onFinish = (values: any) => {
    console.log('Received values from form: ', values);
};

const checkPrice = (_: any, value: { number: number }) => {
    if (value.number > 0) {
        return Promise.resolve();
    }
    return Promise.reject(new Error('Price must be greater than zero!'));
};

return (
    <FieldForm
        name="customized_form_controls"
        onFinish={onFinish}
        initialValues={{
            price: {
                number: 0,
                currency: 'rmb'
            }
        }}
    >
        <FieldForm.Item
            name="price"
            label="Price"
            rules={[{ validator: checkPrice }]}
        >
            <PriceInput />
        </FieldForm.Item>
        <FieldForm.Item>
            <Button type="submit">提交</Button>
        </FieldForm.Item>
    </FieldForm>
)`;
