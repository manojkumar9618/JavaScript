// !  async keyword
// async function Man() {
//   return "Hello Mamma....!!"
// }
// Man().then((qsp) => {
//   console.log(qsp)
// }) 

//!  await keyword

function wow() {
    setTimeout(() => {
        console.log("hello");
    }, 3000);
}
function wob() {
    wow();
    console.log("world");
}
wob();


function greet() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Hi Hello");
        }, 3000);
    });
}

async function demo() {
    let result = await greet();

    console.log(result);
    console.log("Namaste");
}

demo();