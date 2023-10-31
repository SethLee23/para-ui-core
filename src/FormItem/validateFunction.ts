import { FormItemProps } from './index';

/**
* 校验表单字段类型的方法
* @typedef {Function} validateFunctionType
* @param {FormItemProps} item 校验表单项的所有配置信息
* @param {any} val 校验项的值
* @return {boolean | string} 返回校验结果或报错信息
*/
export type validateFunctionType = (item: FormItemProps, val: any,intl:any) => boolean | string;

/**
 * 表单默认的校验方法
 * @type {{[name: string]: validateFunctionType}}
 */
const fixedValidateFunction: { [name: string]: validateFunctionType } = {
    'required': (item: FormItemProps, val: any,intl:any) => {
        const vtype = typeof val;
        const error = item.rules?.message?.required ||  intl({id: 'unEmpty'}, {label:item.label});
        let jude = false;
        switch (vtype) {
            case 'string':
                const disOnlySpace =
                    item.disOnlySpace !== undefined ? item.disOnlySpace : item.rules?.validate?.disOnlySpace;
                if (!disOnlySpace) {
                    jude = !!val;
                } else {
                    const space = /^[\s]+$/;
                    jude = !!val && !space.test(val);
                }
                break;
            case 'number':
                jude = val + 1 > val;
                break;
            case 'object':
                const str = JSON.stringify(val);
                jude = str !== 'null' && str !== '[]' && str !== '{}';
                break;
            case 'boolean':
                jude = val !== undefined;
                break;
            default:
                jude = !!val;
                break;
        }
        return jude || error;
    },
    'maxlength': (item: FormItemProps, val: any,intl:any) => {
        const vtype = typeof val;
        const error = item.rules?.message?.maxlength || intl({id: 'maxLength'}, {len:item.rules?.validate?.maxlength});
        let jude = false;
        if (vtype === 'string' || (vtype === 'number' && val + 1 > val)) {
            jude = !(`${val}`.length > (item.rules?.validate?.maxlength || NaN));
        } else {
            jude = !val;
        }
        return jude || error;
    },
    'minLength': (item: FormItemProps, val: any,intl:any) => {
        const vtype = typeof val;
        const error = item.rules?.message?.minLength || intl({id: 'minLength'}, {len:item.rules?.validate?.minLength});
        let jude = false;
        if (vtype === 'string' || (vtype === 'number' && val + 1 > val)) {
            jude = `${val}`.length >= (item.rules?.validate?.minLength || -1);
        } else {
            jude = !val;
        }
        return jude || error;
    },
    'pattern': (item: FormItemProps, val: any,intl:any) => {
        const testReg = item.rules?.validate?.pattern;
        const error = item.rules?.message?.pattern || intl({id: 'unRule'}, {rule:'' + testReg});
        let jude = !val;
        if (testReg && val && typeof testReg !== 'function') {
            jude = testReg.test(val);
        }
        return jude || error;
    },
    'min': (item: FormItemProps, val: any,intl:any) => {
        const vtype = typeof val;
        const error = item.rules?.message?.min ||  intl({id: 'minValue'}, {val:item.rules?.validate?.min});
        let jude = !val
        if (vtype === 'string' || vtype === 'number') {
            jude = val >= (item.rules?.validate?.min === undefined ? -Infinity : item.rules?.validate?.min);
        }
        return jude || error;
    },
    'max': (item: FormItemProps, val: any,intl:any) => {
        const vtype = typeof val;
        const error = item.rules?.message?.max ||  intl({id: 'maxValue'}, {val:item.rules?.validate?.max});
        let jude = !val
        if (vtype === 'string' || vtype === 'number') {
            jude = val <= (item.rules?.validate?.max === undefined ? Infinity : item.rules?.validate?.max);
        }
        return jude || error;
    }
};
/**
* 表单rules校验方法
* @type {validateFunctionType}
*/
const validate: validateFunctionType = (item: FormItemProps, val: any,intl:any) => {
    const validateObj = item.rules?.validate;
    if (validateObj) {
        const messageObj = item.rules?.message;
        for (const key in validateObj) {
            const tempFuc = validateObj[key];
            let tmsg: string | boolean = '';
            if (typeof tempFuc === 'function') {
                tmsg = tempFuc(item, val,intl);
                if (tmsg === false && messageObj) tmsg = messageObj[key]
            } else if (!!tempFuc && fixedValidateFunction[key]) {
                tmsg = fixedValidateFunction[key](item, val,intl);
            } else if (!tempFuc) {
                tmsg = true;
            } else {
                console.log(`项目: ${item.label}, 自定义校验规则: ${key}, 方法未定义`);
                tmsg = true;
            }
            if (tmsg !== true) return tmsg || '';
        }
    }
    return false;
};

export default validate;
