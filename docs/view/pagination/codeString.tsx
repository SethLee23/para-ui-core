export const basicPagination = `import Pagination from "@para-ui/core/Pagination";

const changePage = (num: number | undefined) => {
  console.log(num);
};
const changeRowsPerPage = (num: number | undefined) => {
  console.log(num);
};

return (
  <>
    <Pagination
      total={100000}
      page={2}
      changePage={changePage}
      changeRowsPerPage={changeRowsPerPage}
    />
  </>
);
`
export const complexPagination = `import Pagination from "@para-ui/core/Pagination";

const changePage = (num: number | undefined) => {
  console.log(num);
};
const skipFunc = (num: number | undefined) => {
  console.log(num);
};
const changeRowsPerPage = (num: number | undefined) => {
  console.log(num);
};

return (
  <>
    <Pagination
      type="complex"
      total={100000}
      page={3}
      changePage={changePage}
      skipFunc={skipFunc}
      changeRowsPerPage={changeRowsPerPage}
    />
  </>
);
`
export const customerPagination = `import Pagination from "@para-ui/core/Pagination";

const changePage = (num: number | undefined) => {
  console.log(num);
};
const skipFunc = (num: number | undefined) => {
  console.log(num);
};
const changeRowsPerPage = (num: number | undefined) => {
  console.log(num);
};

return (
  <>
    <Pagination
        type={['pageRow', 'pager']}
        flippingArrow={['prev', 'next']}
        total={100000}
        page={3}
        changePage={changePage}
        skipFunc={skipFunc}
        pagerType='btn'
        changeRowsPerPage={changeRowsPerPage}
    />
  </>
);
`
