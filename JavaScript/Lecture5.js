// Functions in Js

// syntax
/* 

function functionName(parameters) {
    code to be executed   
} 

*/

function myFunction() {
    console.log("Hello World!");
    console.log("how are you?");
    // can have any number of statements
}

myFunction();


// function with parameters
function greet(name) { // name here is parameter
    console.log("Hello " + name);
}
greet("John");  // Jhon here is argument 



// function with multiple parameters
function greet2(name, age) {
    console.log("Hello " + name + " you are " + age + " years old");
}
greet2("John", 25);


// function with return value
function add(a, b) {
    //a and b are local variables
    return a + b;
}
console.log(add(5, 10));
//console.log(a); // a is not defined











// Arrow functions
// compact way of writing functions
// syntax
/*

(parameter1, Parameter2, ....) => {
    code to be executed
}

const functionName = (parameter1, parameter2, ...) => {
    code to be executed
}

*/

const mul = (a, b) => {return a*b};
console.log(mul);
console.log(mul(5, 10));







//foreach function
// used to iterate over an array

let arrr = [1, 2, 3, 4, 5];
arrr.forEach(function (value){ //callback function
    console.log(value);
})


// this callback function is genrally passed as an arrow function

arrr.forEach((value) =>{
    console.log(value); 
})


// can take three parameters
// value, index, array
// they are optional

arrr.forEach((value, idx, arrr) =>{
    console.log(value, idx, arrr);
});


//HIGH ORDER FUNCTIONS or Methods
// functions that take other functions as arguments or return functions as output
// example seen above

arrr.forEach((value)=>{
    console.log(value**2);
})









// Array Methods

//1. map takes three parameters
// value, index, array
// the value returned by the callback function is stored in a new array

let newarr = arrr.map((value)=>{
    return value**3;
})
console.log(newarr);


//2. filter
// used to filter out elements from an array based on some condition
// returns a new array
let evenarr = arrr.filter((value)=>{
    return value%2==0;
})
console.log(evenarr);


//3. reduce
// used to reduce an array to a single value
// takes two parameters
// accumulator, value
// accumulator is the value returned by the previous iteration
// value is the current value
// initial value of accumulator is 0

let summ = arrr.reduce((prev, curr)=>{
    return prev+curr;
});
console.log(summ);   