import { useContext, ReactNode } from 'react';
import type { ValidateStatus } from '../FieldFormItem';
import { FormItemInputContext } from '../context';

type UseFormItemStatus = () => {
    status?: ValidateStatus;
    errors: ReactNode[];
    warnings: ReactNode[];
};

const useFormItemStatus: UseFormItemStatus = () => {
    const { status, errors = [], warnings = [] } = useContext(FormItemInputContext);

    return { status, errors, warnings };
};

(useFormItemStatus as any).Context = FormItemInputContext;

export default useFormItemStatus;
