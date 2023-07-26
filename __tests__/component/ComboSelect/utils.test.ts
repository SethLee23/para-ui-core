
import {toArray} from '../../../src/ComboSelect/utils';

describe('test toArray', function() {
    test('toArray converts non-array to array', () => {
        expect(toArray(1)).toEqual([1]);
        expect(toArray('some string')).toEqual(['some string']);
        expect(toArray({})).toEqual([]);
      });
      
      test('toArray leaves array unchanged', () => {
        const arr = [1, 2, 3];
        expect(toArray(arr)).toBe(arr);
      });
      
      test('toArray converts null/undefined to empty array', () => {
        expect(toArray(null)).toEqual([]);
        expect(toArray(undefined)).toEqual([]); 
      });
      
      test('toArray stringifies object to check array-likeness', () => {
        expect(toArray({ 0: 'a', length: 1 })).toEqual([{ 0: 'a', length: 1 }]);
      });

})
