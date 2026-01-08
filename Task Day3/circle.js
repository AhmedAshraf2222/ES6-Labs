import { Shape } from "./shape.js";


export class Circle extends Shape {
    constructor(radius) {
        super(radius);
        this.radius = radius;
    }
    calcArea() {
        return Math.PI * Math.pow(this.radius, 2);
    }
    calcPerimeter() {
        return 2 * Math.PI * this.radius;
    }
    toString() {
        return `radius = ${this.radius}  area = ${this.calcArea()}  parimeter = ${this.calcPerimeter()}`
    }
}
