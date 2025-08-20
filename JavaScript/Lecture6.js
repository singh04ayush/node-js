// DOM

/*

The window object represents an open window in a browser.
It is browers's object (not JavaScript's object) & is automatically created by the browser.

It is a global object with lots of properties & methods.

*/

// window.console.log("hello world"); 
// works fine
// window.alert("hii bro");



// when a we page is loaded, the browser creates a (DOM) document object model of the page.

/*

            window
               |
            document
               |
              html
              /   \
           head    body
           /       /  \
        meta    div   script
            
    

*/


// console.dir(window); 
//simply to print object 
// to see all the properties of the object


document.body.style.backgroundColor = "pink";

document.body.childNodes[1].innerText = "Hello there!";










// DOM Manipulation


// 1. getElementById()
let msg = document.getElementById("alphabets");
console.log(msg);


// 2. getElementsByClassName()
// gives HTMLCollection
let msgsss = document.getElementsByClassName("string");
console.log(msgsss);
//invlaid classname will result in empty HTMLCollection


// 3. getElementsByTagName()
let para = document.getElementsByTagName("p");
console.log(para);



// Beter way to select elements
// 4. querySelector()
let firstele = document.querySelector("p");
console.log(firstele);

//to select all elemets of tag p
let allpara = document.querySelectorAll('p');
console.dir(allpara);
// reutrns NodeList

// to select class write it with dot
// to select id write it with #


















// Traversing the DOM

console.log(document.body.firstChild);
console.log(document.body.lastChild);
// we are expecting h1 but we get text
// why?
// Because there are thre types of nodes in DOM
// text node, element node, comment node
// element node are important for us 



console.log(document.querySelector("div").children);


// manily used for navigation
















// Properties of DOM elements to get, set or modify the values

// 1. tagName
console.log(firstele.tagName);
// gives the tag name of the element



// 2. innerText
// returns the text content of the element and all its descendants
let divison = document.querySelector("div");
console.log(divison.innerText);



// 3. innerHTML
// returns the plain text or HTML content of the element
console.log(divison.innerHTML);



// 4. textContent
// returns the text content of the element even if it is hidden
divison.innerText = "HEloo hello";
console.log(divison.innerText);
divison.innerHTML = "<h1>HEloo hello</h1>";
console.log(divison.innerHTML);

// lets see how to see hidden 
let head1 = document.querySelector("h1");
console.log(head1.innerText); // gives nothing even it is there but hidden and to access it we use textContent
console.log(head1.textContent); // HEloo hello
