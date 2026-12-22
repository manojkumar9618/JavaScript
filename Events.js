// //!  Event Handler
// function msg() {
//   console.log("Hi raa mammaa...🎉 ")
// }

// //$ Ways of adding an event
// //! DOM Property Method

// let button = document.getElementById("btn");
// button.onclick = () => {
//     console.log("Hello Everyone!!!");
// }

// button.onclick = () => {
//     console.log("Bagunnara? Tinnara? Chaduvutunnara?");
// }

// //$  AddEventListener

// button.addEventListener("click", () => {
//     console.log("First Function");
// });

// button.addEventListener("click", () => {
//     console.log("Second Function");
// });

// //$  Mouse Events
// //! 1. Click
// let mouseEvent = document.getElementById("mouse");
// mouseEvent.addEventListener("click", () => {
//     console.log("This is click event");
// });

// //! 2.  DoubleClick
// mouseEvent.addEventListener("dblclick", () => {
//     console.log("You should double click!");
// });

// //! 3. MouseOver
// mouseEvent.addEventListener("mouseover", () => {
//     console.log("Place the cursor on the button!!!");
// });

// //! 4. MouseOut
// mouseEvent.addEventListener("mouseout", () => {
//     console.log("Leave the button");
// });

//$ Input or form events
// !  Input
// let input = document.querySelector("input");
// input.addEventListener("input", (event) => {
//     console.log(event);
//     console.log(event.target);
//     console.log(event.target.value);
//     console.log(event.type);
// });

//!  Change
// input.addEventListener("change", (event) => {
//     console.log(event.target.value);
// });

//!  Focus
// input.addEventListener("focus", () => {
//     console.log("Input is focused!!!");
// });

//!  Blur
// input.addEventListener("blur", () => {
//     console.log("Input lost it's focus!!");
// });

//!  Submit event
// let form = document.querySelector("form");
// form.addEventListener("submit", (event) => {
//     event.preventDefault();
//     console.log("Login Successfull!!!");
// });

//!  Keyboard event
// let textarea = document.querySelector("textarea");

//!  Keydown
// textarea.addEventListener("keydown", (event) => {
//     console.log(event.key);
// });

//!  Keyup
// textarea.addEventListener("keyup", (event) => {
//     console.log(event.key);
// });

// $  Browser Event
//$  DOMContentLoaded

// document.addEventListener("DOMContentLoaded", () => {
//     console.log("DOM is loaded completely!!!");
// });

// document.addEventListener("DOMContentLoaded", () => {
//     let btn = document.querySelector("button");

//     btn.addEventListener("click", () => {
//         console.log("Button is clicked!!!");
//     });
// });

//!  Event Propagation

let outer = document.querySelector("#outer");
let inner = document.querySelector("#inner");

//!  Capturing phase

// outer.addEventListener("click", () => {
//     console.log("Outer is clicked!!!");
// }, true);

// inner.addEventListener("click", () => {
//     console.log("Inner is clicked!!!");
// }, true);

//! Bubbling phase
// outer.addEventListener("click", () => {
//     console.log("Outer is clicked!!!");
// }, false);

// inner.addEventListener("click", (event) => {
//     event.stopPropagation();
//     console.log("Inner is clicked!!!");
// }, false);

//! Event delegation
let order = document.querySelector("#order");
order.addEventListener("click", (event) => {
    console.log(event.target.textContent);
});