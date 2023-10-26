/**
 * @author Hanz
 * @date 2021/11/15 下午2:12
 * @description
 */
import React, { FunctionComponent } from 'react';
import Upload, { UploadProps } from '../index';

export type DraggerProps = Omit<UploadProps, 'type'>;

//Dragger upload
const Dragger: FunctionComponent<DraggerProps> = (props: DraggerProps) => {
    return (
        <Upload
            {...props}
            type={'drag'}
        />
    );
};

export default Dragger;
