// DOM part 2

//Attributes

let div = document.querySelector('div');
console.log(div.getAttribute('id'));
console.log(div.getAttribute('name'));


// Set attribute
div.setAttribute('name', 'Singh');
console.log(div.getAttribute('name'));


// style
// node.style

console.log(div.style); //gives inline style
div.style.backgroundColor = 'aqua';
console.log(div.style);




// Adding new element to wepage uisng only Js

let newbtn = document.createElement('button');
newbtn.innerText = 'click me';
console.log(newbtn.innerText);
// to display it on webpage we need to add this element in the DOM tree
// there are 4 ways to do this

// 1. append
//adds at the end of node (inside)
div.append(newbtn);


// 2. prepend
//adds at the start of node (inside)
div.prepend(newbtn);


// 3. before
//adds before the node
let h4 = document.querySelector('h4');
h4.before(newbtn);


// 4. after
//adds after the node
h4.after(newbtn);


// 5. remove
// removes the node
newbtn.remove();

// Read about AppendChild and RemoveChild