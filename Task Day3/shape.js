export class Shape {
    constructor(width, height) {
        if (arguments.length == 1) {
            this.width = this.height = width;
        } else {
            this.width = width;
            this.height = height;
        }
    }

    calcArea() {
    }
    calcPerimeter() {
    }
    toString() {
        return `width = ${this.width}, height = ${this.height}, area = ${this.calcArea()}, perimeter = ${this.calcPerimeter()}`;
    }
}

