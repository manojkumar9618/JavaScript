// !  Creating a Promise
let vams = new Promise((resolve,reject) => {
  let scr = true;
  if (scr) {
    resolve("Login Successfully ......!!!!!!!............")
  }
  else {
    reject("Login Failed Try to Corrrect it")
  }
})

// !  consume the Promises
vams.then((data)=> {
  console.log(data);
})
  .catch((row) => {
    console.log(row);
  })
  .finally((col) => {
    console.log("Hi ra betta");
  })

// !  Promise Chaining
Promise.resolve(20)
  .then((num) => {
  return num * 3
})

  .then((num) => {
  return num-12
  })
 . then((res) => {
    console.log(res);
 })

//  !  Promise Methods
// !  promise.resolve
Promise.resolve("Happy Birthday raaa")
  .then((data) => {
  console.log(data)
  })

// !  promise.reject
  Promise.reject("Happy Birthday raaa vamshi")
  .catch((data) => {
  console.log(data)
  })

// !  promise All
//!  Promise.race()
Promise.race([
    new Promise(resolve => setTimeout(
        () => resolve("First"), 2000
    )),
    new Promise((reject) => setTimeout(
        () => reject("Second"), 3000
    ))
])
.then((data) => {
    console.log(data);
});

//!m Promise.allSettled()
Promise.allSettled([
    Promise.resolve("Good Morning!!!"),
    Promise.reject("Good night!!!")
])
.then((result) => {
    console.log(result);
});

//!  Promise.any()
Promise.any([
    Promise.resolve("Hi"),
    Promise.reject("Hello")
])
.then((result) => {
    console.log(result);
});