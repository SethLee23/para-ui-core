import React from "react";
import {
    render,
    screen,
    fireEvent,
    waitFor,
    act,
} from "@testing-library/react";
import Carousel from "../../../src/Carousel";
import { $prefixCls } from "../../../src/GlobalContext/constant";
import { sleep } from "../../utils";

describe("Carousel Component", () => {
    // 根据props写用例
    test("variant props", () => {
        render(
            <Carousel
            // prevArrow={<span>123123</span>}
            // arrows={true}
            >
                <div>
                    <h3>1</h3>
                </div>
                <div>
                    <h3>2</h3>
                </div>
                <div>
                    <h3>3</h3>
                </div>
                <div>
                    <h3>4</h3>
                </div>
            </Carousel>
        );
        let dom = document.querySelector(`.${$prefixCls}-carousel`);
        expect(dom).toBeInTheDocument();
    });

    test("goTo method", () => {
        render(<Carousel arrows={true} />);
        setTimeout(() => {
            let btnDom = document.querySelector(`.btn-slick-next`);
            expect(btnDom).toBeInTheDocument();
        }, 100);
    });
});
