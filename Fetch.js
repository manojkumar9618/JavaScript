// let rom = async() =>{
//   try{
//     let response = await fetch("https://dummyjson.com/recipes");
//     let { recipes } = await response.json();
//     console.log(recipes);
//     let data = document.querySelector("#tbody");
//     recipes.forEach((item) => {
//       data.innerHTML += `
//       <tr>
//       <td>${item.id}</td>
//       <td>${item.name}</td>
//       <td>${item.cuisine}</td>
//       <td>${item.ingredients}</td>
//       <td>${item.instructions}</td>
//       <td><img src="${item.image}" alt="${item.name}" height=100 width= 100></td>
//       </tr>`
//     });
//   }
//   catch(error){
//     console.log(error);
//   }
//   finally {
//   console.log("Fetch Operation is completed")
// }
// }
// rom();

// !  Example 2
let fetchdata = async () => {
  let response = await fetch("https://fakestoreapi.com/products");
  let products = await response.json();
  console.log(products);

  let tbody = document.querySelector("#tbody2");
  products.forEach((item) => {
    tbody.innerHTML += `
    <tr>
      <td>${item.id}</td>
      <td>${item.title}</td>
      <td>${item.price}</td>
      <td>${item.category}</td>
      <td><img src="${item.image}" alt="${item.name}" height=100 width= 100></td>
      </tr>`
  });
}
fetchdata();

//!  POST ==> to add the data

let addData = async () => {
    let response = await fetch('https://fakestoreapi.com/products',
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "samsung A21S",
                price: 20000,
                category: "samsung Mobile phone",
                image: "https://images.samsung.com/is/image/samsung/p6pim/in/sm5s948bzvcins/gallery/in-galaxy-s26-ultra-s948-604494-sm5s948bzvcins-thumb-554331459"
            })
        }
    );

    let output = await response.json();
    console.log(output);

    let tbody2 = document.querySelector("#tbody2");

    tbody2.innerHTML += `
        <tr>
            <td>${output.id}</td>
            <td>${output.title}</td>
            <td>${output.price}</td>
            <td>${output.category}</td>
            <td><img src="${output.image}" alt="${output.title}" height=100 width=100></td>
        </tr>
    `
}
addData();

//!  PUT ==> to update existing resource

let updateData = async () => {
    let response = await fetch('https://fakestoreapi.com/products/21', {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: "IQ Z-11",
            price: 25000,
            category: "Android 15",
          image: "https://th.bing.com/th/id/OIP.e5NoCR9G04TFy0FRJorA8QAAAA?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
        })
    })

    let output = await response.json();
    console.log(output);
    let tbody2 = document.querySelector("#tbody2");
      tbody2.innerHTML += `
          <tr>
              <td>${output.id}</td>
              <td>${output.title}</td>
              <td>${output.price}</td>
              <td>${output.category}</td>
              <td><img src="${output.image}" alt="${output.title}" height=100 width=100></td>
          </tr>
      `
  }
updateData();

// PATCH ==> update specific property

let updateData1 = async () => {
    let response = await fetch('https://fakestoreapi.com/products/21', {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: "One Plus 15"
        })
    })

    let output = await response.json();
    console.log(output);
}

updateData1();

// DELETE ==> delete the existing data

let deleteData = async () => {
    let response = await fetch('https://fakestoreapi.com/products/15', {
        method: "DELETE"
    })

    let output = await response.json();
    console.log("deleted product:", output);

    let data = await fetch('https://fakestoreapi.com/products'); // gets all products
    let check = await data.json();

    let filteredData = check.filter((item) => {
        return item.id !== 15;
    })

    console.log("RemainingProducts:", filteredData);
    // Check the id's 15 will not be there

    // Displaying remaining data
    let tbody = document.querySelector("#tbody2");
    tbody.innerHTML = ""; // clears all the existing rows

    filteredData.forEach((item) => {
        tbody.innerHTML += `
            <tr>
                <td>${item.id}</td>
                <td>${item.title}</td>
                <td>${item.price}</td>
                <td>${item.category}</td>
                <td><img src="${item.image}" alt="${item.title}" height=200 width=200></td>
            </tr>
        `;
    })
}

deleteData();


