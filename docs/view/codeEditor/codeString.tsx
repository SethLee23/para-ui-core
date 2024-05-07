import {SnackSDK} from "@para-snack/core";
import {Context} from "@paraview/lib";
import React from "react";
import ReactDOM from "react-dom";

/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicCodeEditor = `
const [snackModule, setSnackModule] = useState<any>();
    const [loading, setLoading] = useState<boolean>(true);
    const [value, setValue] = useState<string>('123');
    const constData = useRef<{ snackClass?: any }>({});

    useEffect(() => {
        init();
    }, []);
    
    const onChange = (val: string) => {
        console.log(val)
        setValue(val);
        constData.current.snackClass.setValue(val);
    };

    const init = async () => {
        const sdk = new SnackSDK({
            service: Context.get('snackbar'),
            importMaps: {
                react: React,
                'react-dom': ReactDOM
            },
            runtime: true
         });
        
        setLoading(true);
        const SnackClass = await sdk.createModule(
            {name: 'codeeditornew', type: 'code-editor'},
            {
                value,
                onChange,
                codeSnippet: [
                    {
                        label: '表达式',
                        insertCode: '123123123'
                    }
                ],
                help: '帮组'
            }
        );
        setLoading(false);
        
        if (!SnackClass) {
            Message.error('加载代码编辑器失败');
            return;
        }
        const Com: any = () => SnackClass.FC();
        setSnackModule(<Com />);
        constData.current.snackClass = SnackClass;
    };

    return (
        <div style={{width: '100%', height: '600px'}}>
            {loading && <Loading />}
            {snackModule}
        </div>
    );
`;
