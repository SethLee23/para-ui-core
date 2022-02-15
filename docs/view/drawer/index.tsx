import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Drawer from 'src/Drawer';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {SketchCode,} from './codeString';
import apiData from './api';
import './index.scss';

//drawer
const ParaDrawer: FunctionComponent = () => {
    const [color, setColor] = React.useState<any>({});

    const handleChange = (color: any) => {
        console.log(':::::color picker::::', color);
        setColor({color: color.rgb});
    };

    return (
        <div className={'paraui-drawer-demo'}>
            <Title name={'抽屉'}>代码演示</Title>
            <CodeBox code={SketchCode} title={'基本'} description={'最简单的用法。'}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaDrawer;
