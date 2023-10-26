import React from 'react';
import Button, { ButtonProps } from '../Button';

export default function PickerButton(props: ButtonProps) {
    return (
        <Button
            {...props}
            size={'small'}
            variant={'contained'}
        />
    );
}
