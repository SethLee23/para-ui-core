import React, { useEffect, useState, useMemo, useContext, useRef } from 'react';
import Button from '../../Button';
import TextField from '../../TextField';
import Label from '../../Label';
import Modal from '../../Modal';
import { Message } from '../../Message';
import useFormatMessage from '../../GlobalContext/useFormatMessage';
import { $prefixCls } from '../../GlobalContext/constant';
import localeJson from '../lang';
import { IObject } from '../../Utils/type';

import './index.scss';

interface IProps {
    /** class */
    className?: string;
    /** 源数据 */
    sourceData?: IObject[];
    /** 校验数据 */
    checkData?: (data: IObject[]) => boolean;
    /** 点击确定回调 */
    onFinish?: (val: IObject[]) => void;
    /** 数据转json 自定义函数 */
    dataToJson?: (data: IObject[]) => string;
    /** json转数据 */
    jsonToData?: (json: string) => IObject[];
}
interface IEditState {
    open: boolean;
    json: string;
}
const BatchEdit = (props: IProps) => {
    const intl = useFormatMessage('Argv', localeJson);
    const { className, sourceData, onFinish, dataToJson, jsonToData } = props;

    const [state, setState] = useState<IEditState>({
        open: false,
        json: ''
    });

    const onHandleClick = () => {
        let jsonStr = '';
        if (!Array.isArray(sourceData)) {
            jsonStr = '';
        } else {
            try {
                if (dataToJson) {
                    jsonStr = dataToJson(sourceData);
                } else {
                    jsonStr = JSON.stringify(sourceData, null, 4);
                }
            } catch (error) {
                console.error(error);
            }
        }

        setState({
            ...state,
            json: jsonStr,
            open: !state.open
        });
    };

    const onCancel = () => {
        setState({
            ...state,
            open: false
        });
    };

    const onOk = (value: string) => {
        let jsonData: IObject[] = [];
        try {
            if (jsonToData) {
                jsonData = jsonToData(value);
            } else {
                jsonData = JSON.parse(value);
            }
        } catch (error) {
            Message.error(intl('formatErrorJson'), 5000);
            return false;
        }
        setState({
            ...state,
            open: false
        });
        onFinish && onFinish(jsonData);
    };

    return (
        <div className={`argv-batch-edit-content ${className}`}>
            <Button
                variant="outlined"
                size="small"
                className="btn-edit"
                onClick={onHandleClick}
            >
                {intl('batchEdit')}
            </Button>
            <EditModal
                open={state.open}
                onCancel={onCancel}
                onOk={onOk}
                json={state.json}
                checkData={props.checkData}
            />
        </div>
    );
};

export default BatchEdit;

interface IEditModalProps {
    open: boolean;
    disabled?: boolean;
    /** 点击确定回调 */
    onOk: (val: string) => void;
    onCancel: () => void;
    json: string;
    /** 校验数据 */
    checkData?: (data: IObject[]) => boolean;
}
const EditModal = (props: IEditModalProps) => {
    const { open, disabled, onCancel, onOk, json, checkData } = props;
    const intl = useFormatMessage('Argv', localeJson);

    const [value, setValue] = useState('');

    useEffect(() => {
        setValue(json || '');
    }, [json]);

    // 校验value是否是json格式
    const check = () => {
        try {
            const jsonValue = JSON.parse(value);
            if (!Array.isArray(jsonValue)) {
                Message.error(intl('formatErrorArrayJson'));
                return false;
            }
            if (checkData && !checkData(jsonValue)) {
                return false;
            }
            return true;
        } catch (error) {
            Message.error(intl('formatErrorJson'));
            return false;
        }
    };

    const onSubmit = () => {
        if (!check()) return;
        try {
            onOk(value);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <Modal
            className={`${$prefixCls}-form`}
            open={open}
            title={intl('batchEdit')}
            onCancel={onCancel}
            onOk={onSubmit}
            maskClosable={true}
            showCancel={false}
            okText={intl('ok')}
        >
            <TextField
                label={'API JSON'}
                placeholder="请输入"
                disabled={disabled}
                multiline={true}
                rows={12}
                value={value || ''}
                onChange={e => setValue(e.target.value)}
            />
        </Modal>
    );
};
