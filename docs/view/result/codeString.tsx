/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const successResult = `
import Result from '@para-ui/core/Result';
import Button from '@para-ui/core/Button';

return (
    <Result 
        status="success"
        title="标题文案"
        subTitle="内容文案内容文案内容文案内容文案"
        footer={
            <div>
                <Button variant="outlined" style={{marginRight: '16px'}}>次按钮</Button>
                <Button>主按钮</Button>
            </div>
        }
    />
);
`;

export const errorResult = `
import Result from '@para-ui/core/Result';
import Button from '@para-ui/core/Button';

return (
    <Result 
        status="error"
        title="标题文案"
        subTitle="内容文案内容文案内容文案内容文案"
        footer={
            <div>
                <Button variant="outlined" style={{marginRight: '16px'}}>次按钮</Button>
                <Button>主按钮</Button>
            </div>
        }
    />
);
`;

export const loadingResult = `
import Result from '@para-ui/core/Result';
import Button from '@para-ui/core/Button';

return (
    <Result 
        status="loading"
        title="标题文案"
        subTitle="内容文案内容文案内容文案内容文案"
        footer={
            <div>
                <Button variant="outlined" style={{marginRight: '16px'}}>次按钮</Button>
                <Button>主按钮</Button>
            </div>
        }
    />
);
`;

export const iconResult = `
import Result from '@para-ui/core/Result';
import Button from '@para-ui/core/Button';

return (
    <Result 
        icon={
            <div style={{width: '80%',height: '220px', backgroundColor: 'rgba(46,101,230,0.1)'}}></div>
        }
        title="标题文案"
        subTitle="内容文案内容文案内容文案内容文案"
        footer={
            <div>
                <Button variant="outlined" style={{marginRight: '16px'}}>次按钮</Button>
                <Button>主按钮</Button>
            </div>
        }
    />
);
`;

export const timerResult = `
import Result from '@para-ui/core/Result';
import Button from '@para-ui/core/Button';

const [timer, setTimer] = useState<number>(60);
const constData = useRef({timer: null,timerNumber: 60});

useEffect(()=>{
    startTimer();
}, []);

const startTimer = ()=>{
     constData.current.timerNumber = 60;
    constData.current.timer = setInterval(()=>{
        constData.current.timerNumber--;
        setTimer(constData.current.timerNumber);
        if(constData.current.timerNumber === 0) clearInterval(constData.current.timer);
    }, 1000);
};

const handleSubTitle = () => {
    return (
        <span> <span style={{textDecoration: 'underline'}}>{timer}</span> 秒后将自动跳转至XX页面</span>
    );
};

return (
    <Result 
        status="success"
        title="标题文案"
        subTitle={<div>{handleSubTitle()}</div>}
        footer={
            <div>
                <Button variant="outlined" style={{marginRight: '16px'}}>次按钮</Button>
                <Button>主按钮</Button>
            </div>
        }
    />
);
`;
