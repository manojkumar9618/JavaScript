// ! Ways of Adding An Array
// @  Array Literals
let arr = ["nithin", "Vamshi Krishana", 22, 23, true, undefined];
console.log(arr);
console.log(typeof arr);


// @  Array Constructor
let arr1 = new Array("Pavan", "Monty", 22, 34, false, undefined)
console.log(arr1);
console.log(typeof arr1);


//@  Accessing individual elements of an array

let food = ["Chicken Lollipop", "Biryani", "Gulab Jamun"];

console.log(food[1]);
console.log(food[10]);
console.log(food[-5]);

//@  Length property

console.log(food.length);
console.log(food[food.length-1]);

//@  Mutable

food[1] = "Panner Biryani";
console.log(food);


//! Methods

//@  Array.isArray()

console.log(Array.isArray([10, 20, 30]));
console.log(Array.isArray("Dhoni"));
console.log(Array.isArray(10));
console.log(Array.isArray([]));
console.log(Array.isArray(new Array(10, 20, 30)));

// @ toString()

let fruits = ["Mango", "Apple", "Banana", "Orange"];

console.log(fruits.toString());
console.log(typeof fruits.toString());

//@  concat(...arr)

let arr5 = [10, 20, 30];
let arr4 = ["Deva", "Monty", "Neeha"];

console.log(arr5.concat(arr4));
console.log(arr4.concat(arr5, 40, 50));

//@  join(separator)

let icecream = ["Chocolate", "Vanilla", "Butterscotch", "Strawberry"];

console.log(icecream.join("🍦"));
console.log(icecream.join());

//@  reverse()

let arrt = ["Monty Python and the holy grail",
           "Avengers",
           "Stranger Things",
           "Game of Thrones",
           "All of Us Are Dead"];

console.log(arrt.reverse());
console.log(arrt);

// @   includes(searchElement, startIndex)

let arr6 = ["Html", "Css", "Js", "React", "Java", "Css", "Sql"];

console.log(arr6.includes("Js"));
console.log(arr6.includes("Python"));
console.log(arr6.includes("Js", 4));
console.log(arr6.includes("Css", 3));
console.log(arr6.includes("React", -5));
console.log(arr6.includes("Java", -500));

//@  indexOf(searchElement, startIndex)

let arr7 = ["Html", "Css", "Js", "React", "Java", "Css", "Sql"];

console.log(arr7.indexOf("Js"));
console.log(arr7.indexOf("Python"));
console.log(arr7.indexOf("Js", 4));
console.log(arr7.indexOf("Css", 3));
console.log(arr7.indexOf("Css", 1));
console.log(arr7.indexOf("React", -5));
console.log(arr7.indexOf("Java", -500));


// @   Slice(startIndex,endIndex)
let arr8 = ["Maroon", "Red", "Green", "Blue", "Yellow"];
console.log(arr8.slice(2));
console.log(arr8.slice(1, 4));
console.log(arr8.slice(2, 3));
console.log(arr8.slice(0, 0));
console.log(arr8.slice(-4, -2));
console.log(arr8.slice(-4, 4));
console.log(arr8.slice(-4, -5));
console.log(arr8.slice(5, 2));


//@   splice(startIndex, deleteCount, ElementsToBeAdded)
let arr9 = ["Poori", "Idli", "Dosa", "Bonda"];

//$ Add
arr9.splice(1, 0, "Upma", "Vada");
console.log(arr9);

//$ Delete
arr9.splice(2, 3);
console.log(arr9);

//$ Replace
arr9.splice(0, 1, "Punugulu", "Poha");
console.log(arr9);

//$ Negative-indexing
arr9.splice(-2, 0, "Oats", "Pancake");
console.log(arr9);

// !  Arrays Higher Order Methods

// #  forEach
let arr10 = [10, 30, 40, 50, 50, 60];
arr10.forEach(function (value) {
  console.log(value)
  
})

// #  map
let res = arr10.map(function (value) {
  return value / 2;
})
console.log(res)

// ! filter()
let marks = [65,35,80,45,49]
let filteredOutput = marks.filter((ele)=>{
   return ele>45
})
console.log(filteredOutput) //[65,80,49]


// !  find()
let names = ["Nithin", "Naveen", "Navi", "Vamshi", "Krishna"]
console.log(names.find(function (name) {
  return name.startsWith("N")
}))

// !  some()
console.log(marks.some(function (mark) {
  return mark > 35;
}))
let someOutput = marks.some((ele)=>{
  return ele>45
})
console.log(someOutput) //true

// !  every()
console.log(marks.every(function (mark) {
  return mark > 65;
}))

let everyOutput = marks.every((ele)=>{
  return ele>45
})
console.log(everyOutput) //false
// !  reduce()
let prices = [500, 700, 600, 504, 650];
console.log(prices.reduce(function (acc, curr)
{
  return acc + curr;
}, 0))

// !  sort()
let trainers = ["Pavan", "Monty", "Deva", "Neeha", "Krishanveni", "Likitha"]
trainers.sort();
console.log(trainers);

let numbers = [10, 98, 56, 1, 105, 32, 20, 45, 7, 18, 455]

// @  Ascending Order

console.log(numbers.sort(function (c, d) {
  return c - d;
}))

// @  Descending Order

console.log(numbers.sort(function (c, d) {
  return d- c;
}))