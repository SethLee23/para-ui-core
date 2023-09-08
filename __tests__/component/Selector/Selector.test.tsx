import React from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import Selector from '../../../src/Selector';
import {sleep} from "../../utils";
import SingleBox from "../../../src/SingleBox";

describe('Selector Component', () => {
    it('Selector correctly', () => {
        const Test = () => {
            return (
                <div></div>
            )
        }
        const {container} = render(<Test />);
    });
});
