
// comments in Js

console.log("Hello World");
//this code of line prints hello world to console.

/* this will print it in the console
window and even on runing it */







// operators in Js

// 1. Arithmetic operators
console.log(3+3.4);  //add
console.log(7-3);    //sub
console.log(3.2*3);  //mul
console.log(3.3/3);  //div
console.log(14%3);   //mod for remainder
console.log(7**3);   //exponentiation
// unary operators
let z = 65;
console.log(-z);     //negation
console.log(z++);    //post-increment 
console.log(++z);    //pre-increment
console.log(z--);    //post-decrement
console.log(--z);    //pre-decrement







// 2. Assignment operators
let x = 3;
x += 3;
console.log(x);
x -= 4;
console.log(x);
x *= 10;
console.log(x);
x /= 2;
console.log(x);
x %= 2;
console.log(x);
x **= 4;
console.log(x);







// 3. Comparison operators

let m = 45;
let n = 57;
console.log(m==n);  //equal
console.log(m!=n);  //not equal
console.log(m>n);   //greater than
console.log(m<n);   //less than
console.log(m>=n);  //greater than or equal to
console.log(m<=n);  //less than or equal to

//       (IMPORTANT)
let p = '45';
console.log(m==p);  // true
// p->String->Number by js automatically
// but we dont want this 
// so we use strict comparison ===, !==
console.log(m===p); // false
// this will check the type of both also
console.log(m!==p); // true
// this will also check the type of both also







// 4. Logical operators

let r = true;
let s = false;
//AND
console.log(r && s);  // false
// OR
console.log(r || s);  // true
// NOT
console.log(!r);      // false

console.log(r && true && false) // true






// 5. Bitwise operators
let u = 3;
let v = 5;
// AND
console.log(u & v);  // 1
// OR
console.log(u | v);  // 7
// XOR
console.log(u ^ v);  // 6
// NOT
console.log(~u);     // -4
// Left shift
console.log(u << 1); // 6
// Right shift
console.log(u >> 1); // 1
// Zero fill right shift
console.log(u >>> 1); // 1








// 6. Terinary operators (?)
let t = 16;
let result = (t%2==0) ? "Even" : "Odd";
console.log(result);// Even












//           (Conditional Statements)


// 1. if statement
let ageof= 18;
if(ageof>=18){
    console.log("You are eligible for voting");
}


// 2. if-else statement
let mode = 'dark';
if(mode === 'light'){
    console.log("Light mode is on");
}else{
    console.log("Dark mode is on");
} //else cannot be used alone and it is optional



// 3. else-if statement
let time = 14;
if(time>=5 && time<=11){
    console.log("Good Morning");
}
else if(time>=12 && time<=16){
    console.log("Good Afternoon");
}
else{
    console.log("Good Evening");
}



// 4. switch statement
let day = 3;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
}
