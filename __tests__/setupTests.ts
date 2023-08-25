import "@testing-library/jest-dom";

HTMLCanvasElement.prototype.getContext = (): any => {
  // return whatever getContext has to return
}