//!  Spread operator
//# Copying the arrays
let breakfast = ["poori", "egg dosa", "vada", "bonda", "pongal", "upma", "ragi java"];
let copiedArray = [...breakfast];
console.log(copiedArray);

//# Merge the arrays
let web = ["html", "css", "js"];
let libraries = ["react", "node"];
let frontend = [...web, ...libraries];
console.log(frontend);


//# Copying objects
let trainer = {
    name: "reshma",
    age: 30
};
let details = { ...trainer };
console.log(details);


//#  Merge the objects
let obj1 = {
    stu_name: "Indu"
};
let obj2 = {
    stu_age: 20
};
let stu_details = { ...obj1, ...obj2 };
console.log(stu_details);


//#  Same properties
let hero1 = {
    name: "Ramcharan"
};
let hero2 = {
    name: "Raviteja"
};
let hero = { ...hero2, ...hero1 };
console.log(hero);

// Rest functions
// let number = [10,20,30,40,50];

// function add(a,b,c,d,e){
//     return a+b+c+d+e
// }
// console.log(add(...number));


//!  Rest parameter
function something(...values){
    console.log(values)
}
something(30, "Monty", "dinesh", 75);

//# Multiply / Sum
function add(...values){
    let sum = 0;

    for(let num of values){
        sum = sum + num;
    }

    console.log(sum);
}
add(10, 30, 60, 70);


//#  Normal parameters
function greet(name, age, ...skills){
    console.log(name);
    console.log(age);
    console.log(skills);
}
greet("Rahul", 30, "html", "css", "js", "react", "node");


//#  Array destructuring
let arr = ["dinesh", "python", "js", 21, true];
let [a, b, ...remaining] = arr;
console.log(remaining);


//#  Object destructuring
let obj3 = {
    name: "Meghana",
    age: 16,
    is_beautiful: true
};
let {name, ...all} = obj3;
console.log(all);