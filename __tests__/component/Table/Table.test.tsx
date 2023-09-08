import React from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import Table from '../../../src/Table';
import {sleep} from "../../utils";
import SingleBox from "../../../src/SingleBox";

describe('Table Component', () => {
    it('Table correctly', () => {
        const Test = () => {
            return (
                <div></div>
            )
        }
        const {container} = render(<Test />);
    });
});
