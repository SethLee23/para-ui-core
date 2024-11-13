export const dataTypeSelectList = [
    {
        label: 'string',
        value: 'string'
    },
    {
        label: 'number',
        value: 'number'
    },
    {
        label: 'boolean',
        value: 'boolean'
    },
    {
        label: 'object',
        value: 'object'
    }
];

export type IDataType = 'string' | 'number' | 'boolean' | 'object';
export type IGeneratorData = string | number | boolean | object;

export const defaultInputValueMapping = {
    string: '',
    number: 0,
    boolean: true,
    object: '{}'
};

export const booleanSelectList = [
    {
        label: 'true',
        value: true
    },
    {
        label: 'false',
        value: false
    }
];
