let a = 5;
let b = 10;

[a, b] = [b, a];

console.log(a);
console.log(b);

/********************************2*************************************/

function getMaxMin(...nums) {
    const max = Math.max(...nums);
    const min = Math.min(...nums);

    return { max, min };
}


let arr = [1, 2, 3, 4, 5, 6, 7];
let result = getMaxMin(...arr);
const { max, min } = result;

console.log("Max:", max);
console.log("Min:", min);

/**********************************3**************************************/

var fruits = ["apple", "strawberry", "banana", "orange", "mango"]

var string = fruits.map((n) => typeof n === "string")
console.log(string);

var startWith = fruits.filter(str => str.startsWith("a"))
console.log(startWith);

var startsWithArr = fruits.filter(str => (str.startsWith("b") || str.startsWith("s")))
console.log(startsWithArr);


var newArray = fruits.map(f => `I like ${(f)}`);
console.log(newArray);

newArray.forEach(element => {
    console.log(element);
});