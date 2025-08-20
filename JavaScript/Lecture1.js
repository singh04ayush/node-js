

alert("Hello there !");

let inn = prompt("Enter a number: ");
if(inn%3==0){
    console.log("Number is divisible by 3");
}else{
    console.log("Number is not divisible by 3");
}






console.log('Ayush singh');
console.log("Is a student");
console.log('f');


//variables
// dynamically typed language 
//datatype is infered from the actual value stored in the variable
//we dont have to sepcify the dataype beforehand

age = 24;
fullname = "Ayush singh";
price = 99.99;
console.log(fullname, age, price);
x = null;
y = undefined;
console.log(x, y);
isfollow = false;
console.log(isfollow);

// this is ok but not good practice 
//use let var or cont keyword
// var is depreciated dont use it now becoz of its re-declaring property


//we use ES6 now
//ECMAScript 6th edition 2015 introduced let const destructing classes arrow functions



// var -> can be re-declared & updated, a global variable
// let -> cannot be re-declred but can be updated, a block scope varibale
// const-> cannot br re-declared or updated, a block scope variable

var age = 20;
var age = 22;
var age = 34;
// this is ok np but confusing in big codes we can't do it this with let
console.log(age); //34

let lastName = "Singh";
//let lastName = "Thakur"; not allowed, gives error becoz lastName is already declared
console.log(lastName);

const pi = 3.14;
//generally perferd to write in uppercase 
console.log(pi);
//pi = 3.145633; will give error becoz reassign not allowed







//dataype in javascript

/*
    There are two type:

        primitive(7) --> Number, String, Boolean, Undefined, Null, BigInt, Symbol

        Non-primitive --> Objects, Arrays, Functions
*/ 


console.log(typeof lastName); //String
console.log(typeof age); // Number

//rarely used
let a = BigInt("1234");
let b = Symbol("#^&");
console.log(typeof a);
console.log(typeof b);

console.log('1234' + 56); // '123456'
console.log("abcda" + 342); //'abcda342'








// an object declartion 

const student = {
    fullName:"Ayush Singh",
    age:20,
    cgpa:9.0,
    isPass: true
};

console.log(student);
console.log(typeof student);
// accessing
console.log(student["age"]); // 20
console.log(student.age); // 20
// updating
student.age = student.age + 1;
console.log(student.age); //21

const product = {
    nameOfProduct: "Black ball pen",
    rating: 4.7,
    offer: 5,
    price: 270,
    isDeal: true
};
console.log(product);

