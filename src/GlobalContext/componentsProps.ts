import {SelectProps} from "../Select";
import {TextFieldProps} from "../TextField";

interface ComponentsProps {
    Select?: Partial<SelectProps>;
    TextField?: Partial<TextFieldProps>;

    [name: string]: any;
}

export default ComponentsProps;
