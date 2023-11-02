import React from 'react';
import { Tag, TagProps } from '../Tag';

export default function PickerTag(props: TagProps) {
    return (
        <Tag
            {...props}
            style={{ cursor: 'pointer' }}
        />
    );
}
