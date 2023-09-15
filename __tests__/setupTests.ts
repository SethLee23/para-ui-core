import "@testing-library/jest-dom";
import "matchmedia-polyfill";

HTMLCanvasElement.prototype.getContext = (): any => {
    // return whatever getContext has to return
};
