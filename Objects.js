// let Mounika = {
//   name: mounika,
//   age: 21,
//   is_beautiful: true,
//   boyfrds: none,
//   mobile_no: 98978675645398765n,
//   address: Dilshuknagar,
//   let greet(name) => "Good Morning";


  
// }
// Accessing the properties from an object

// Dot notation

// console.log(Mounika.enemies[1]);
// console.log(Student.greet());
// console.log(Mounika.address.area);
// console.log(Mounika.is_handsome);

// // Bracket notation

// let key = "address";

// console.log(Mounika.key);
// console.log(Mounika[key]);
// console.log(Mounika["address"]["place"]);
// console.log(Mounika["enemies"][0]);

// Objects are mutable

// Add

let fruits = {
    name: "Mango"
};

fruits.type = "Bangenapalli";
fruits.color = "Pasupu";

console.log(fruits);

// Replace

let tourist_places = {
    destination_one: "Meghalaya",
    destination_two: "Gokarna",
    destination_three: "Dhanushkodi"
};

tourist_places.destination_one = "D...";
console.log(tourist_places);

// Delete

let food = {
    food_item: "Biryani",
    price: 250,
    restaurant: "Kritunga"
};

delete food.price;
delete food.restaurant;

console.log(food);


//! Object Methods
//@ Object.keys(obj)
let movies = {
    name: "Singam123",
    hero: "Surya",
    heroine: "Anushka"
};
console.log(Object.keys(movies));
//@ Object.values(obj)
console.log(Object.values(movies));

//@ Object.entries(obj)
let lunch = {
    starter: "Paneer Tikka",
    main_course: "Putton Biryani",
    dessert: "Payasam Pakkam"
};
console.log(Object.entries(lunch));

//@ Object.fromEntries(obj)
let arr = [
    ["stu_name", "Dilshan"],
    ["age", 21]
];
console.log(Object.fromEntries(arr));

//@ Object.freeze()
let A27_juice_center = {
    juice_one: "Badam paalu",
    juice_two: "Nimba Rasam",
    juice_three: "Gold Soda"
};
Object.freeze(A27_juice_center);
A27_juice_center.juice_four = "Orange Juice";
A27_juice_center.juice_three = "Sapota Juice";
delete A27_juice_center.juice_one;
console.log(A27_juice_center);

//@ Object.seal()
let chocolates = {
    c1: "Five Star",
    c2: "Dairy Milk",
    c3: "Kitkat"
};
Object.seal(chocolates);
chocolates.c4 = "Perk";
chocolates.c2 = "American Chocolate";
delete chocolates.c1;
console.log(chocolates);

//@ Object.assign(target, source)
let trainer = {
    name: "Reshma"
};

let details = {
    age: 30
};
console.log(Object.assign({}, trainer, details));

//@ For string
let str = "Manohesh";
console.log(Object.assign({}, str));

//@ For array
let friends = ["Bheem", "Chutki", "Dholu", "Bholu"];
console.log(Object.assign({}, friends));

//@ Combination of array, string and object
console.log(Object.assign({}, trainer, details, friends));

//! Checking property Existence

let breakfast = {
    name: "Egg Dosa",
    price: 60,
    hotel: "Tiffin on Wheels"
};

//@ in operator

console.log("hotel" in breakfast);
console.log("dessert" in breakfast);
console.log("toString" in breakfast);

//@ hasOwnProperty()

console.log(breakfast.hasOwnProperty("price"));
console.log(breakfast.hasOwnProperty("dinner"));
console.log(breakfast.hasOwnProperty("toString"));
