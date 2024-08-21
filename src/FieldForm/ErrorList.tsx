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
    error: ReactNode;
    errorStatus?: ValidateStatus;
    key: string;
}

function toErrorEntity(error: ReactNode, prefix: string, errorStatus?: ValidateStatus, index = 0): ErrorEntity {
    return {
        key: typeof error === 'string' ? error : `${prefix}-${index}`,
        error,
        errorStatus
    };
}

interface ErrorListProps {
    help?: ReactNode;
    helpStatus?: ValidateStatus;
    errors?: ReactNode[];
    warnings?: ReactNode[];
    className?: string;
}

const ErrorList: FC<ErrorListProps> = ({ help, helpStatus, errors = [], warnings = [], className }) => {
    const debounceErrors = useDebounce(errors);
    const debounceWarnings = useDebounce(warnings);

    const fullKeyList = useMemo<ErrorEntity[]>(() => {
        if (help !== undefined && help !== null) {
            return [toErrorEntity(help, 'help', helpStatus)];
        }

        return [
            ...debounceErrors.map((error, index) => toErrorEntity(error, 'error', 'error', index)),
            ...debounceWarnings.map((warning, index) => toErrorEntity(warning, 'warning', 'warning', index))
        ];
    }, [help, helpStatus, debounceErrors, debounceWarnings]);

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
