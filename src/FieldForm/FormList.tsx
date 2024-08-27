import React, { FC, ReactNode } from 'react';
import { List } from 'rc-field-form';
import type { StoreValue, ValidatorRule } from 'rc-field-form/lib/interface';

export interface FormListFieldData {
    name: number;
    key: number;
    error?: any;
}

export interface FormListOperation {
    add: (defaultValue?: StoreValue, insertIndex?: number) => void;
    remove: (index: number | number[]) => void;
    move: (from: number, to: number) => void;
}

export interface FormListProps {
    name: string | number | (string | number)[];
    rules?: ValidatorRule[];
    initialValue?: any[];
    children: (
        fields: FormListFieldData[],
        operation: FormListOperation,
        meta: { errors: ReactNode[]; warnings: ReactNode[] }
    ) => ReactNode;
}

const FormList: FC<FormListProps> = ({ children, ...props }) => {
    return (
        <List {...props}>
            {(fields, operation, meta) => (
                <>
                    {children(
                        fields.map(field => ({ ...field, fieldKey: field.key })),
                        operation,
                        {
                            errors: meta.errors,
                            warnings: meta.warnings
                        }
                    )}
                </>
            )}
        </List>
    );
};

export default FormList;
