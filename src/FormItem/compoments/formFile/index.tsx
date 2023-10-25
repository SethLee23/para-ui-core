import React, {FC, InputHTMLAttributes} from "react";
import ParaDelete from "@para-ui/icons/Delete";
import ParaLinkGroup from "@para-ui/icons/LinkGroup";
import AutoTips from "../../../AutoTips";
import Button, {ButtonProps} from "../../../Button";
import UploadIcon from '@para-ui/icons/UploadFile';
import useFormatMessage from '../../../GlobalContext/useFormatMessage';
import localeJson from '../../lang';
import './index.scss';

export interface FormFileProps {
    /**
     * 禁用
     */
    disabled?: boolean
    /**
     * 文件类型 可接受字符串 或数组
     */
    fileType?: string | Array<string>
    /**
     * 按钮名称 默认 选择文件
     */
    buttonLabel?: string;
    /**
     * 值改变传出
     */
    onChange?: (value: FileList) => any
    /**
     * 默认值
     */
    defaultValue?: string | FileList
    /**
     * input 其他属性
     */
    inputProps?: InputHTMLAttributes<HTMLInputElement>
    /**
     * 按钮配置
     */
    buttonProps?: ButtonProps
}

/**
 * 文件组件
 */
const FormFile: FC<FormFileProps> = (props) => {
    const {fileType = '', defaultValue, onChange, disabled, buttonLabel, inputProps, buttonProps} = props;
    const intl = useFormatMessage('FormFile', localeJson);
    /**
     * 存储文件输入框真实dom
     * @type {HTMLInputElement}
     */
    const inputFileEl = React.useRef<HTMLInputElement | any>(null);
    /**
     * 模拟点击选择文件
     */
    const inputFileClick = () => {
        inputFileEl.current?.click();
    }
    /**
     * 文件改变
     */
    const fileChange = (value?: FileList | null) => {
        const val = value !== undefined ? value : inputFileEl.current.files;
        setSelectedFile(val);
        onChange && onChange(val);
        if (value === null) inputFileEl.current.value = null;
    }
    /**
     * @type {string}
     * 已选择的文件
     */
    const [selectedFile, setSelectedFile] = React.useState<FileList | string | null>();
    /**
     * 初始化操作
     */
    React.useEffect(() => {
        if (defaultValue) {
            if (typeof defaultValue === 'string') {
                setSelectedFile(defaultValue);
            } else {
                setSelectedFile(defaultValue);
            }
        }
    }, [defaultValue])
    return (
        <div className={'form-file'}>
            {!disabled &&
                <Button
                    variant="outlined"
                    {...buttonProps}
                    startIcon={<UploadIcon />}
                    onClick={inputFileClick}
                >
                    {buttonLabel || intl({id:'chooseFile'})}
                </Button>
            }
            <input
                {...inputProps}
                ref={inputFileEl}
                type="file"
                onInput={() => fileChange()}
                hidden={true}
                accept={typeof fileType === 'string' ? fileType : fileType.join(',')}
            />
            {selectedFile && selectedFile[0] &&
                <div className={`file-tips ${(disabled && 'file-tips-disabled') || ''}`}>

                    <div className="file-tips-item">
                        <ParaLinkGroup />
                        <span className="file-tips-context">
                            <AutoTips>
                                {typeof selectedFile === 'string' ? selectedFile : selectedFile[0].name}
                            </AutoTips>
                        </span>
                        {!disabled &&
                            <ParaDelete
                                onClick={() => fileChange(null)}
                            />
                        }
                    </div>
                </div>
            }
        </div>
    )
}

export default FormFile;
