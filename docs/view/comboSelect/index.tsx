import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import ComboSelect from 'src/ComboSelect';
import {SelectedOptions} from 'src/ComboSelect/interface';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicHelp} from './codeString';
import apiData from './api';
import './index.scss';

//comboSelect
const ParaComboSelect: FunctionComponent = () => {
    const [value, setValue] = React.useState<SelectedOptions[]>([]);

    const onChange = (opts: any) => {
        console.log('onChange:::', opts)
        setValue(opts);
    };

    const getTableData = () => {
        const data = [];
        for (let i = 0; i < 10; i++) {
            data.push({title: `para-ui-${i}`, address: '上海', key: i + ''});
        }
        return data;
    };

    const tableProps: any = {
        headData: [
            {
                name: 'title',
                label: '名称',
                selected: true,
                width: '200px',
            },
            {
                name: 'address',
                label: '地址',
                selected: true,
                width: '200px',
            }
        ],
        check: true,
        data: getTableData(),
        showColumns: 'inside',
    };

    return (
        <div className={'paraui-comboSelect-demo'}>
            <Title name={'组合选择器'}>代码演示</Title>
            <CodeBox code={basicHelp} title={'表格用法'} description={'数据以表格形式显示。'}>
                <ComboSelect
                    maxCount={6}
                    mode={'table'}
                    onChange={onChange}
                    value={value}
                    TableProps={tableProps}
                />
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaComboSelect;
