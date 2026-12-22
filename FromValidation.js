let form = document.querySelector("form");

let nameField = document.getElementById("name");
let emailField = document.getElementById("email");
let phoneField = document.getElementById("phone");
let passwordField = document.getElementById("password");
let cpasswordField = document.getElementById("cpassword");

let passwordeye = document.getElementById("password-eye");
let cpasswordeye = document.getElementById("cpassword-eye");

let errorfield = document.getElementById("error-info");

//! Password hiding
//! Password eye

passwordeye.addEventListener("click", () => {
  if (passwordField.type === "password") {
    passwordField.type = "text";
    passwordeye.classList.replace("fa-eye", "fa-eye-slash");
  } else {
    passwordField.type = "password";
    passwordeye.classList.replace("fa-eye-slash", "fa-eye");
  }
});

//! Confirm password eye

cpasswordeye.addEventListener("click", () => {
  if (cpasswordField.type === "password") {
    cpasswordField.type = "text";
    cpasswordeye.classList.replace("fa-eye", "fa-eye-slash");
  } else {
    cpasswordField.type = "password";
    cpasswordeye.classList.replace("fa-eye-slash", "fa-eye");
  }
});

//! Submit form

form.addEventListener("submit", (e) => {

  e.preventDefault();

  let name = nameField.value.trim();
  let email = emailField.value.trim();
  let phone = phoneField.value.trim();
  let password = passwordField.value;
  let cpassword = cpasswordField.value;

  //! Error field

  errorfield.style.color = "red";

  //! Name validation

  if (name.length < 3) {
    errorfield.textContent = "name should contain atleast 3 charcters.";
    return;
  }

  //! Email validation

  if (email === "" || !email.includes("@") || !email.endsWith(".com")) {
    errorfield.textContent = "enter valid email";
    return;
  }

  //! Phone validation

  if (phone.length !== 10 || isNaN(phone)) {
    errorfield.textContent = "Phone number should contain 10 numbers";
    return;
  }

  //! Password validation

  if (password.length < 3 || password.length > 8) {
    errorfield.textContent = "Password should contain characters between 3 to 8";
    return;
  }

  //! Confirm password validation

  if (password !== cpassword) {
    errorfield.textContent = "Enter correct password";
    return;
  }

  errorfield.textContent = "Registeration successful!!";
  errorfield.style.color = "green";

});