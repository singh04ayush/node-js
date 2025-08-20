
// Loops in JavaScript

// For loop
for (let i = 0; i < 5; i++) {
    console.log('Hello Ayush');
}


// While loop
let jx = 0;
while (jx < 5) {
    console.log(jx);
    jx++;
}


// Do-While loop
let ka = 10;
do {
    console.log(ka);
    ka++;
} while (ka < 15);



// For-of loop
let adresses = "India";
let size = 0;
for (let a of adresses) {
    console.log(a);
    size++;
}
console.log(size);




// For-in loop
const faculty = {
    name: 'Ayush',
    age: 21,
    course: 'B.Tech',
    isPostGraduate: false
};

for(let i in faculty) {
    console.log(`${i} : ${faculty[i]}`);
}






// Strings in Js are immutable
let strr = "Hello Ayush";
console.log(strr);
console.log(strr.length);
console.log(strr[4]);
console.log(strr.indexOf('Ayush'));
console.log(strr.lastIndexOf('h'));
console.log(strr.slice(0, 5));
console.log(strr.replace('Ayush', 'World'));
console.log(strr.toUpperCase());
console.log(strr); // original string is not changed
console.log(strr.toLowerCase());
console.log(strr.charAt(3));
console.log(strr.split(''));
console.log(strr.split(' '));
console.log(strr);
let test1 = "    i am a student           ";
console.log(test1.trim());
// Template literals
let naame = `that Ayush scored`;
console.log(`Info is ${naame} ${25+24+48}`);

// Escape characters
console.log('Hello\nAyush\tsingh');
//escpae charcters are counted only as 1 character
let checkk = 'Hello\njitu';
console.log(checkk.length); // 10 not 11


//More fucntions on strings are:

/*
    concat()
    startsWith()
    endsWith()
    includes()
    repeat()
    substr()
    substring()
    replace()
    replaceAll()
    charCodeAt()
    split()
    trim()
    search()
    toString()
    valueOf()
*/


