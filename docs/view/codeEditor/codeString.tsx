import React from "react";

/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicCodeEditor = `
    import CodeEditor,{CodeEditorSnackClassProps} from '@para-ui/core/CodeEditor';
    const [val, setVal] = React.useState<string>('123');

    return (
       <div style={{width: '100%', height: '600px'}}>
            <CodeEditor
                value={val}
                codeSnippet={[
                    {
                        label: '表达式',
                        insertCode: '123123123'
                    }
                ]}
                help={'帮组内容'}
                onMounted={(snackClass: CodeEditorSnackClassProps) => {
                    console.log(snackClass, '用来动态操作编辑器参数')
                }}
                onChange={(str: string) => {
                    setVal(str)
                }}
            />
        </div>
    );
`;
