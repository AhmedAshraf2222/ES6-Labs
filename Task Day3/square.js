import { Shape } from "./shape.js";


export class Square extends Shape {
    constructor(length) {
        super(length);
        this.length = length;
    }
    calcArea() {
        return this.length * this.length;
    }
    calcPerimeter() {
        return 4 * this.length;
    }
    toString() {
        return `length = ${this.length} area = ${this.calcArea()} parimeter = ${this.calcPerimeter()}`
    }
}
