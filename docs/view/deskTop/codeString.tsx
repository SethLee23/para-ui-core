export const basicDeskTop = `
import Desktop from '@para-ui/core/Desktop';
import {ToObject} from "@paraview/lib";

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

return(
<>
    <div style={{height: '600px', overflowY: 'auto', overflowX: 'hidden'}}>
    <Desktop data={data} onSort={onSort} sort={sort} />
    </div>
</>)`