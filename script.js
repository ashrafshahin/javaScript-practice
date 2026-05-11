// sum only numbers...
const arr = [2, 4, 6, 8]
const sum = () => {
    return arr.reduce((acc, val) => acc + val, 0)
};
console.log(sum(), "arr er result 20 hobe");

// number and string merge together...
const arr1 = ['shahin', '-', 200, '-', 'homa', '-', 500, '+', 400]
const demo1 = () => {
    return arr1.reduce((acc, val) => acc + val)
};
console.log(demo1(), "arr1 result");

// number nibo...
const arr2 = ['shahin', 200, 'homa', 400, 800]
const demo2 = () => {
    const num = Number => isNaN(Number) ? 0 : Number;
    return arr2.reduce((a, b) => num(a) + num(b));

};
console.log(demo2(), "arr2 result...");

// String nibo... number akta string hoye gese...
const arr3 = ['shahin', 300, 'homa', 600, 900]
const demo3 = () => {
    const str = String => isNaN(String) ? '' : String;
    return arr3.reduce((acc, val) => str(acc) + str(val));
};
console.log(demo3(), "arr3 result...");


// String and numbersob chole asche...
const arr4 = ['shahin', 300, 'homa', 600, 900]
const demo4 = () => {
    
    return arr4.filter((acc, val) => acc + val);
};
console.log(demo4(), "arr4 result...");

// terminal - hit this --- node script.js
// 20 arr er result 20 hobe
// shahin - 200 - homa - 500 + 400 arr1 result
// 1400 arr2 result...
// 300600900 arr3 result...
// ['shahin', 300, 'homa', 600, 900] arr4 result...


// form validation Work
// document.getElementById('loginForm').addEventListener('submit', function (event) {
    
//     event.preventDefault();

//     // 1. Get field values
//     const email = document.getElementById('email').value.trim();
//     const password = document.getElementById('password').value.trim();

//     // 2. Clear previous errors
//     document.getElementById('emailError').innerText = "";
//     document.getElementById('passError').innerText = "";

//     // 3. Show success message on the page
//     const message = document.getElementById("successMessage");
//     message.style.display = "block";
//     message.innerHTML = "Success! You have logged in.";

// })