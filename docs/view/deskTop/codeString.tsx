/**
 * @author linhd
 * @date 2022/6/28 5:45 PM
 * @description 文件夹
 */
export const basicDeskTop = `
import Desktop from '@para-ui/core/Desktop';

const [data, setData] = useState<any[]>([]);
const [sort, setSort] = useState(ToObject(localStorage.getItem('testsort'), {}));

useEffect(() => {
    const arr: any = [];
    for (let i = 0; i < 100; i++) {
        arr.push({key: 'app_' + i, name: 'test' + i});
    }
    arr[0].disable = true;
    setData(arr);
}, [])

const onSort = (sort: any) => {
    console.log('onSort', sort);
    localStorage.setItem('testsort', JSON.stringify(sort));
    setSort(sort);
}

<div style={{height: '600px', overflowY: 'auto', overflowX: 'hidden'}}>
    <Desktop data={data} onSort={onSort} sort={sort} />
</div>
`;
