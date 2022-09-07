import React, { FunctionComponent } from 'react';
import TextEditor from 'src/TextEditor';
import './index.scss';

const ParaEditor: FunctionComponent = () => {
    return <>
        <TextEditor
            label="富文本编辑器"
            placeholder='请输入富文本内容'
            max={1000}
            value="<p>hello</p>"
        />
    </>
}

export default ParaEditor;
