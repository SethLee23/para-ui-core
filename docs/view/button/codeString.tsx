/**
* @author Hanz
* @date 2022/1/24 下午3:12
* @description
*/
export const btnType = `
const [value, setValue] = useState('');
  const [options, setOptions] = useState<{ value: string }[]>([]);
  const onSearch = (searchText: string) => {
    setOptions(
      !searchText ? [] : [mockVal(searchText), mockVal(searchText, 2), mockVal(searchText, 3)],
    );
  };
<Button variant="contained">新增名单</Button>`

