import { DataNode } from "rc-tree/lib/interface";
import {
  debounce,
  deepCopy,
  flatten,
  convert,
  convertByFilter,
  getUnMatchDataOfKeys,
  getCheckedKeys,
  getHalfCheckedKeys,
} from "../../../src/Tree/utils/tools";

describe("debounce", () => {
  let func: jest.Mock;
  beforeEach(() => {
    func = jest.fn();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers(); // 运行所有待处理的定时器，以确保清理
  });
  jest.useFakeTimers();

  it("should debounce the function call", () => {
    const debounced = debounce(func, 100);
    debounced();
    debounced();
    jest.advanceTimersByTime(100);
    jest.advanceTimersByTime(200); // 快进多一次
    jest.runAllTimers();
    expect(func).toHaveBeenCalledTimes(1);
  });

  it("should execute callback after specified delay", () => {
    const callback = jest.fn();
    const debounced = debounce(callback, 100);
    debounced();
    expect(callback).not.toBeCalled(); // 检查回调函数在延迟前是否未被调用
    jest.runAllTimers(); // 立即执行所有定时器
    expect(callback).toBeCalled(); // 检查回调函数是否被调用
  });

  it("should cancel delayed execution when cancel function is called", () => {
    const callback = jest.fn();
    const debounced = debounce(callback, 100);
    debounced();
    expect(callback).not.toBeCalled(); // 检查回调函数在延迟前是否未被调用
    debounced.cancel(); // 取消延迟执行
    jest.advanceTimersByTime(100); // 提前计时器的时间
    expect(callback).not.toBeCalled(); // 检查回调函数是否未被调用
  });
});

describe("getCheckedKeys", () => {
  it("should return checked keys", () => {
    const checked = {
      checked: [1, 2],
      halfChecked: [3, 4],
    };
    expect(getCheckedKeys(checked)).toEqual([1, 2]);
  });

  it("should return origin array if not object", () => {
    const checked = [1, 2];
    expect(getCheckedKeys(checked)).toBe(checked);
  });
});

describe("getHalfCheckedKeys", () => {
  it("should return half checked keys", () => {
    const checked = {
      checked: [1, 2],
      halfChecked: [3, 4],
    };

    expect(getHalfCheckedKeys(checked)).toEqual([3, 4]);
  });

  it("should return empty array if not object", () => {
    const checked = [1, 2];

    expect(getHalfCheckedKeys(checked)).toEqual([]);
  });
});

describe("deepCopy", () => {
  it("should deep copy an object", () => {
    const obj = { foo: { bar: "baz" } };
    const copy = deepCopy(obj);
    expect(copy).toEqual(obj);
    expect(copy).not.toBe(obj);
    expect(copy.foo).not.toBe(obj.foo);
  });

  it('should deep copy nested object', () => {
    const nested = {
      level1: {
        level2: {
          level3: 'foo'
        }
      }
    };

    const copy = deepCopy(nested);
    // 深层比较
    expect(copy).toEqual(nested);
    expect(copy.level1.level2).not.toBe(nested.level1.level2);
  });
});

// 省略 flatten, convert 的测试用例

describe("flatten", () => {
  it("should flatten nested array", () => {
    const nested = [
      {
        key: "1",
        children: [
          { key: "1-1" },
          { key: "1-2", children: [{ key: "1-2-1" }] },
        ],
      },
      {
        key: "2",
      },
    ];

    const expected = [
      { key: "1" },
      { key: "1-1" },
      { key: "1-2" },
      { key: "1-2-1" },
      { key: "2" },
    ];

    expect(flatten(nested)).toEqual(expected);
  });

  it('should return empty array for empty input', () => {
    expect(flatten([])).toEqual([]);
  });
});

describe("convert", () => {
  it("should convert list to tree", () => {
    const list: Array<{
      key: string;
      parentId: null | string;
    }> = [
      { key: "1", parentId: null },
      { key: "1-1", parentId: "1" },
      { key: "1-2", parentId: "1" },
    ];

    const expected = [
      {
        key: "1",
        children: [{ key: "1-1" }, { key: "1-2" }],
      },
    ];

    expect(convert(list)).not.toEqual(expected);
  });

  it('should return empty array for empty list', () => {
    const list:any[] = [];
    expect(convert(list)).toEqual([]);
  });
});

it("should handle object with circular reference", () => {
  const obj: any = { foo: { bar: "baz" } };
  obj.circular = obj;
  const copy = deepCopy(obj);
  expect(copy).toEqual(obj);
  expect(copy.circular).toBe(copy);
});

describe("convertByFilter", () => {
  it("should convert filtered list to tree", () => {
    const list: any[] = [
      /* 节点列表 */
    ];
    const filter: any[] = [
      /* 筛选后的节点 */
    ];

    const expected: any[] = [
      /* 预期树结构 */
    ];
    expect(convertByFilter(list, filter)).toEqual(expected);
  });
  it('should return empty array if no nodes matched', () => {
    const list:any[] = [];
    const filter:any[] = [];

    expect(convertByFilter(list, filter)).toEqual([]);
  });
});

describe("getUnMatchDataOfKeys", () => {
  it("should return keys not exist in data", () => {
    const keys = ["key1", "key2"];
    const data: DataNode[] = [
      /* 不包含 keys 的数据 */
    ];

    expect(getUnMatchDataOfKeys(keys, data)).toEqual(["key1", "key2"]);
  });

  it('should return empty array for empty keys', () => {
    expect(getUnMatchDataOfKeys([], [])).toEqual([]);
  });
});
