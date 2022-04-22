import {SelectProps} from "../index";

interface ComponentsProps {
    Select?: Partial<SelectProps>;

    [name: string]: any;
}

export default ComponentsProps;
