import { Shape } from "./shape.js";


export class Rectangle extends Shape {
    constructor(width, height) {
        super(width, height);
    }
    calcArea() {
        return this.width * this.height;
    }
    calcPerimeter() {
        return (this.width + this.height) * 2;
    }
    toString() {
        return `width = ${this.width}, height = ${this.height}, area = ${this.calcArea()}, perimeter = ${this.calcPerimeter()}`;
    }
}
