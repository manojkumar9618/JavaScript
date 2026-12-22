// ! 1. Write a function named bike that prints "Royal Enfield" when it is called.

function Bike() {
  console.log("Royal Enfield .................")
}
Bike();

//! 1. Write a function that accepts a student's name as an argument and displays "Welcome Rahul". Pass the name while calling the function.

function welcome(name) {
    console.log("Welcome " + name);
}

welcome("Rahul");


// ! 3. Write a function named add that accepts two numbers and prints their sum. Pass 25 and 35 as arguments.

function add(a, b) {
    console.log("Sum = " + (a + b));
}

add(25, 35);

// ! 4. Write a function named calculate that accepts two numbers and prints their multiplication. Call the function by passing only one argument.

function calculate(a, b) {
    console.log("Multiplication = " + (a * b));
}

calculate(10);

// ! 5. Write a function that accepts a name and a city as parameters and displays both details in a single sentence.

function details(name, city) {
    console.log("My name is " + name + " and I am from " + city);
}

details("Manoj", "Hyderabad");

// ! 6. Write a function named square that accepts a number and returns its square. Print the returned value.

function square(num) {
    return num * num;
}

let res = square(5);
console.log(res);

// ! 7. Write a function named getCourse that returns "Full Stack Development". Display the returned value.

function getCourse() {
    return "Full Stack Development";
}

console.log(getCourse());

// ! 8. Create a function expression that prints "JavaScript Training" when called.

let training = function() {
    console.log("JavaScript Training");
};

training();

// ! 9. Create a function expression that accepts an employee's name and displays "Employee Name: Arjun".
let employee = function(name) {
    console.log("Employee Name: " + name);
};

employee("Arjun");

// ! 10. Create a function expression that accepts two numbers, returns their average, and displays the result.


let average = function(a, b) {
    return (a + b) / 2;
};

let result = average(20, 40);
console.log("Average = " + result);

// ! 11. Create an arrow function that prints "Welcome to QSpiders".

let welcome1 = () => {
    console.log("Welcome to QSpiders");
};

welcome1();

// ! 12. Create an arrow function that accepts two numbers and returns their product.

let product = (a, b) => {
    return a * b;
};

console.log(product(10, 5));

// ! 13. Create an arrow function that accepts two numbers and returns their remainder.

let remainder = (a, b) => {
    return a % b;
};

console.log(remainder(25, 4));

// ! 14. Create an arrow function that accepts one number and returns its cube. Use the shortest possible syntax.

let cube = n => n * n * n;

console.log(cube(5));

// ! 15. Write an IIFE that directly prints "JavaScript is Interesting" without calling the function separately.

(function() {
    console.log("JavaScript is Interesting");
})();

// ! 16. Write an IIFE that accepts a city name as an argument and displays "Welcome to Hyderabad".

(function(city) {
    console.log("Welcome to " + city);
})("Hyderabad");

// ! 17. Write an IIFE that accepts two numbers, returns their difference, and stores the returned value in a variable. Print the variable.

let resu = (function(a, b) {
    return a - b;
})(50, 20);

console.log(resu);


