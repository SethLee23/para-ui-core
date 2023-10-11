// Empty.test.js

import React from "react";
import {
    act,
    fireEvent,
    render,
    screen,
    waitFor,
} from "@testing-library/react";
import Help from "../../../src/Help";
import { $prefixCls } from "../../../src/GlobalContext/constant";
import { sleep } from "../../utils";

describe("Help", () => {
    test("render", () => {
        render(<Help title="help" />);
        let dom = document.getElementsByClassName(`${$prefixCls}-help`)[0];
        expect(dom).toBeInTheDocument();
    });
});
