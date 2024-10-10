import React, { useEffect, useState, useMemo, useRef, ReactNode } from 'react';
import TextField from '../../TextField';
import Select from '../../Select';
import { IDataType, IGeneratorData, booleanSelectList, dataTypeSelectList, defaultInputValueMapping } from './config';
import ExpandPart from '@para-ui/icons/ExpandPart';
import InputNumber from '../../InputNumber';
import Modal from '../../Modal';
import { Message } from '../../Message';
import useFormatMessage from '../../GlobalContext/useFormatMessage';
import localeJson from '../lang';
import { UUID } from '@paraview/lib';

import './index.scss';

export interface IDataGeneratorValue {
    dataType: IDataType;
    data: string | number | boolean;
}
interface IConstDataRef {
    dataMapping: Record<IDataType, string | number | boolean>;
    uuid: string;
}
interface IProps {
    defaultValue?: IDataGeneratorValue;
    value?: IDataGeneratorValue;
    disabled?: boolean;
    onChange?: (val: IDataGeneratorValue) => void;
    /** 是否显示错误 */
    error?: boolean;
    /** 错误提示 */
    helperText?: ReactNode;
    /** 输入框提示 */
    placeholderTextField?: ReactNode;
}
const DataGenerator = (props: IProps) => {
    const { defaultValue, value, disabled, onChange, error, helperText, placeholderTextField } = props;
    const intl = useFormatMessage('Argv', localeJson);
    const [valueCom, setValueCom] = useState<IDataGeneratorValue>({ dataType: 'string', data: '' });
    const [editorShow, setEditorShow] = useState(false);
    const [code, setCode] = useState('');

    const constData = useRef<IConstDataRef>({
        dataMapping: { ...defaultInputValueMapping },
        uuid: UUID()
    });

    useEffect(() => {
        if (defaultValue !== undefined) setValueCom(defaultValue);
    }, []);

    useEffect(() => {
        if (value !== undefined) setValueCom(value);
    }, [value]);

    const onSelectChange = (value: IDataType) => {
        if (value !== valueCom.dataType) {
            const dataMapping = constData.current.dataMapping;
            const defaultInputValue = dataMapping[value] ?? '';
            const val = {
                ...valueCom,
                dataType: value,
                data: defaultInputValue
            };
            setValueCom(val);
            onChange && onChange(val);
        }
    };

    const onChangeValue = (value: string) => {
        const val = {
            ...valueCom,
            data: value
        };
        setValueCom(val);
        onChange && onChange(val);
        const dataType = valueCom.dataType;
        const dataMapping = constData.current.dataMapping;
        dataMapping[dataType] = value;
    };

    const inputMemo = useMemo(() => {
        const { dataType, data } = valueCom;
        if (dataType === 'number') {
            const val = Number(data);
            return (
                <InputNumber
                    placeholder={placeholderTextField}
                    disabled={disabled}
                    className="data-input"
                    value={val}
                    onChange={onChangeValue}
                    error={error}
                    helperText={helperText}
                />
            );
        }
        if (dataType === 'boolean') {
            return (
                <Select
                    disabled={disabled}
                    className="data-input"
                    list={booleanSelectList}
                    value={data}
                    onChange={onChangeValue}
                    error={error}
                    helperText={helperText}
                />
            );
        }
        return (
            <TextField
                placeholder={placeholderTextField}
                className="data-input"
                multiline={true}
                value={data as string}
                rightIcon={<ExpandPart />}
                onClickIcon={() => {
                    setEditorShow(true);
                    setCode(data as string);
                }}
                onChange={e => onChangeValue(e.target.value)}
                rows={1}
                resize={false}
                error={error}
                helperText={helperText}
            />
        );
    }, [valueCom, onChangeValue, error, helperText]);

    const onOk = () => {
        if (valueCom.dataType === 'string') {
            onChangeValue(code);
            setEditorShow(false);
        }
        if (valueCom.dataType === 'object') {
            try {
                const val = JSON.parse(code);
                onChangeValue(code);
                setEditorShow(false);
            } catch (error) {
                Message.warn(intl('formatErrorJson'));
            }
        }
    };

    return (
        <div className="argv-data-generator">
            <div className="data-generator-content">
                <Select
                    disabled={disabled}
                    className="datatype-select"
                    list={dataTypeSelectList}
                    value={valueCom?.dataType}
                    onChange={onSelectChange}
                />
                {inputMemo}
            </div>
            <Modal
                open={editorShow}
                hideHeader={true}
                size="auto"
                onCancel={() => setEditorShow(false)}
                onOk={onOk}
            >
                <div style={{ width: '600px', height: 'auto', paddingTop: '20px' }}>
                    <TextField
                        disabled={disabled}
                        multiline={true}
                        rows={12}
                        value={code || ''}
                        onChange={e => setCode(e.target.value)}
                    />
                </div>
            </Modal>
        </div>
    );
};

export default DataGenerator;

// 校验数据是否正确
export const checkGeneratorData = (data: IDataGeneratorValue): boolean => {
    const { dataType, data: value } = data;
    switch (dataType) {
        case 'number':
            return !isNaN(Number(value));
        case 'boolean':
            return true;
        case 'string':
            return true;
        case 'object':
            try {
                JSON.parse(value as string);
                return true;
            } catch (error) {
                return false;
            }
        default:
            return false;
    }
};

// 将生成器数据格式化为数据
export const formatGeneratorToData = (data: IDataGeneratorValue): IGeneratorData => {
    if (!data) return '';
    const { dataType, data: value } = data;
    switch (dataType) {
        case 'number':
            return Number(value);
        case 'boolean':
            return !!value;
        case 'string':
            return value;
        case 'object':
            try {
                const val = JSON.parse(value as string);
                return val;
            } catch (error) {
                return {};
            }
        default:
            return value;
    }
};

// 将数据格式化为生成器数据
export const formatDataToGenerator = (data: IGeneratorData): IDataGeneratorValue => {
    if (typeof data === 'number') {
        return {
            dataType: 'number',
            data: data
        };
    }
    if (typeof data === 'boolean') {
        return {
            dataType: 'boolean',
            data: data
        };
    }
    if (typeof data === 'string') {
        return {
            dataType: 'string',
            data: data
        };
    }
    if (typeof data === 'object') {
        return {
            dataType: 'object',
            data: JSON.stringify(data)
        };
    }
    return {
        dataType: 'string',
        data: ''
    };
};
