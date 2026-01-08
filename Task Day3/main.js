import { Rectangle } from "./rectangle.js";
import { Circle } from "./circle.js";
import { Square } from "./square.js";

var rect = new Rectangle(5, 6);
var circle = new Circle(7);
var square = new Square(5);

console.log("Area of rect = ", rect.calcArea());
console.log("Perimeter of rect = ", rect.calcPerimeter());
console.log(rect.toString());
console.log("///////////////////////////////////////////////////////");
console.log("Area of circle = ", circle.calcArea());
console.log("Perimeter of circle = ", circle.calcPerimeter());
console.log(circle.toString());
console.log("///////////////////////////////////////////////////////");
console.log("Area of square = ", square.calcArea());
console.log("Perimeter of square = ", square.calcPerimeter());
console.log(square.toString());
