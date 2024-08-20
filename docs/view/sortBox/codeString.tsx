/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicSortBox = `
import SortBox, {SortBoxListItemProps} from '@para-ui/core/SortBox';

const [list, setList] = useState<SortBoxListItemProps[]>([
        {
            render: <div style={{paddingLeft: '20px'}}>1多行的文本示例。多行的文本示例，多行的文本示例</div>
        },
        {
            render: <div style={{paddingLeft: '20px'}}>2多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例</div>
        },
        {
            render: <div style={{paddingLeft: '20px'}}>3多行的文本示例，多行的文本示例，多行的文本示例，多行的文本示例</div>
        }
    ])

 const onSort = (arr: any[]) => {
    setList(arr);
}

return (
    <SortBox type="fill" list={list} onSort={onSort}  />
)
`;

export const borderSortBox = `
import SortBox, {SortBoxListItemProps} from '@para-ui/core/SortBox';

const [list, setList] = useState<SortBoxListItemProps[]>([
        {
            render: <div style={{paddingLeft: '20px'}}>1多行的文本示例。多行的文本示例，多行的文本示例</div>
        },
        {
            render: <div style={{paddingLeft: '20px'}}>2多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例</div>
        },
        {
            render: <div style={{paddingLeft: '20px'}}>3多行的文本示例，多行的文本示例，多行的文本示例，多行的文本示例</div>
        }
    ])

 const onSort = (arr: any[]) => {
    setList(arr);
}

return (
    <SortBox type="border" list={list} onSort={onSort}  />
)
`;

export const noneSortBox = `
import SortBox, {SortBoxListItemProps} from '@para-ui/core/SortBox';

const [list, setList] = useState<SortBoxListItemProps[]>([
        {
            render: <div style={{paddingLeft: '20px'}}>1多行的文本示例。多行的文本示例，多行的文本示例</div>
        },
        {
            render: <div style={{paddingLeft: '20px'}}>2多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例。多行的文本示例，多行的文本示例，多行的文本示例</div>
        },
        {
            render: <div style={{paddingLeft: '20px'}}>3多行的文本示例，多行的文本示例，多行的文本示例，多行的文本示例</div>
        }
    ])

 const onSort = (arr: any[]) => {
    setList(arr);
}

return (
    <SortBox type="none" list={list} onSort={onSort}  />
)
`;
