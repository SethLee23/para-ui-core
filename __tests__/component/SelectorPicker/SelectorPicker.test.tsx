import React from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import SelectorPicker from '../../../src/SelectorPicker';
import {sleep} from "../../utils";
import SingleBox from "../../../src/SingleBox";

describe('SelectorPicker Component', () => {
    it('SelectorPicker correctly', () => {
        const Test = () => {
            return (
                <div></div>
            )
        }
        const {container} = render(<Test />);
    });
});
