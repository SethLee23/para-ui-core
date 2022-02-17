/**
 * @author Hanz
 * @date 2022/1/24 下午4:10
 * @description apiTable
 */
import React, {FC, ReactNode} from 'react';
import Table from 'src/Table';
import {Anyjson} from 'src/Table/interface';
import './index.scss';

//api表格属性
interface Props {
    /**
     * 显示标题
     * */
    showApi?: boolean;
    /**
     * 表格数据源
     */
    data: Anyjson[];
    /**
     * 隐藏版本列
     */
    hideVersion?: boolean
    /**
     * 参考链接
     */
    link?: string;
    /**
     * 子标题
     */
    subTitle?: ReactNode
}

//数据字段接口
export type RowsData = Array<{
    name: string;
    desc: string;
    type: string;
    default?: string;
    version?: string;
}>;


//api 表格
const APITable: FC<Props> = (props) => {
    const {data, hideVersion = true, link, subTitle, showApi = true} = props;
    //api 表头
    const defaultHead = [
        {
            name: 'name',
            label: '参数'
        },
        {
            name: 'desc',
            label: '说明'
        },
        {
            name: 'type',
            label: '类型'
        },
        {
            name: 'default',
            label: '默认值'
        },
        {
            name: 'version',
            label: '版本'
        }
    ];
    const [head, setH] = React.useState(defaultHead);

    if (data) {
        data.forEach((_: Anyjson) => {
            if (_.default === undefined)
                _.default = '-';
        });
    }

    React.useEffect(() => {
        if (hideVersion) {
            head.splice(-1, 1);
        }
        setH([...head]);
    }, []);

    return (
        <div className={'api-table'}>
            <h2>
                {showApi && <span>API</span>}
                {link && <a href={link} target="_blank">参考链接</a>}
            </h2>
            {subTitle && <h4>{subTitle}</h4>}
            <Table
                headData={head}
                data={data}
                rowKey={'id'}
                showColumns={false}
                pagination={false}
            />
        </div>
    );
};

export default APITable;
