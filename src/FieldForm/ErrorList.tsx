/**
 * @author yaoxue
 * @date 2024/08/21
 * @description 错误列表
 */
import React, { FC, ReactNode, useMemo } from 'react';
import HelperText from '../HelperText';
import type { ValidateStatus } from './FieldFormItem';
import useDebounce from './hooks/useDebounce';

interface ErrorEntity {
    error: ReactNode; // 错误信息
    errorStatus?: ValidateStatus; // 错误状态
    key: string; // 错误唯一标识
}

/**
 * 错误信息
 * @param error 错误信息
 * @param prefix 错误前缀
 * @param errorStatus 错误状态
 * @param index 错误索引
 */
function toErrorEntity(error: ReactNode, prefix: string, errorStatus?: ValidateStatus, index = 0): ErrorEntity {
    return {
        key: typeof error === 'string' ? error : `${prefix}-${index}`,
        error,
        errorStatus
    };
}

export interface ErrorListProps {
    helperText?: ReactNode; // 帮助信息
    helpStatus?: ValidateStatus; // 帮助状态
    errors?: ReactNode[]; // 错误信息
    warnings?: ReactNode[]; // 警告信息
    className?: string; // 自定义类名
}

const ErrorList: FC<ErrorListProps> = ({ helperText, helpStatus, errors = [], warnings = [], className }) => {
    const debounceErrors = useDebounce(errors); // 错误信息
    const debounceWarnings = useDebounce(warnings); // 警告信息

    /**
     * 错误列表
     */
    const fullKeyList = useMemo<ErrorEntity[]>(() => {
        if (helperText !== undefined && helperText !== null) {
            return [toErrorEntity(helperText, 'help', helpStatus)];
        }

        return [
            ...debounceErrors.map((error, index) => toErrorEntity(error, 'error', 'error', index)),
            ...debounceWarnings.map((warning, index) => toErrorEntity(warning, 'warning', 'warning', index))
        ];
    }, [helperText, helpStatus, debounceErrors, debounceWarnings]);

    return (
        <div className={className}>
            {Array.isArray(fullKeyList) && fullKeyList.length
                ? fullKeyList.map(entity => (
                      <div
                          key={entity.key}
                          className={`is-${entity.errorStatus}`}
                      >
                          <HelperText
                              error={true}
                              helperText={entity.error}
                          />
                      </div>
                  ))
                : null}
        </div>
    );
};

export default ErrorList;
