/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicCycleSelector = `
import CycleSelector,{CycleSelectorValueProps} from '@para-ui/core/CycleSelector';

const [val, setVal] = useState<CycleSelectorValueProps>({});

const onChange = (data:CycleSelectorValueProps) => {
    console.log(data)
    setVal(data);
};

return (
    <CycleSelector style={{maxWidth: '550px'}} value={val} onChange={onChange} cRef={cRef}/>
);
`;

export const getTipCycleSelector = `
import CycleSelector,{CycleSelectorValueProps,CycleSelectorRefProps} from '@para-ui/core/CycleSelector';

const [val, setVal] = useState<CycleSelectorValueProps>({});

const cRef = useRef<CycleSelectorRefProps>({
        getTipText: () => {
        }
});

const onChange = (data:CycleSelectorValueProps) => {
    console.log(data)
    // 不传默认用组件的val
    console.log(cRef.current.getTipText(data))
    setVal(data);
};

return (
    <CycleSelector style={{maxWidth: '550px'}} value={val} onChange={onChange} cRef={cRef}/>
);
`;

export const basicCycleSelectorZone = `
import CycleSelector,{CycleSelectorValueProps} from '@para-ui/core/CycleSelector';

const [val, setVal] = useState<CycleSelectorValueProps>({});

const onChange = (data:CycleSelectorValueProps) => {
    console.log(data)
    setVal(data);
};

return (
    <CycleSelector style={{maxWidth: '550px'}} value={val} onChange={onChange} timeType={'zone'}/>
);
`;

export const basicCycleSelectorStamp = `
import CycleSelector,{CycleSelectorValueProps} from '@para-ui/core/CycleSelector';

const [val, setVal] = useState<CycleSelectorValueProps>({});

const onChange = (data:CycleSelectorValueProps) => {
    console.log(data)
    setVal(data);
};

return (
    <CycleSelector style={{maxWidth: '550px'}} value={val} onChange={onChange} timeType={'stamp'}/>
);
`;
