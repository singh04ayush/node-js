
// Ques.1 
// Create a H2 element with the text "Hello World" and append "from the students of sharda university" to this text using Js.

let h2 = document.querySelector('h2');
h2.innerText = h2.innerText + " from the students of sharda university";






// Ques.2
// Create 3 divs with common class name - box. Access them and add some unique text to each div.

let divs = document.querySelectorAll('.box');
// divs[0].innerText = "uinque text 1";
// divs[1].innerText = "uinque text 2";
// divs[2].innerText = "uinque text 3";
// not good way 
// use array concept which we learn
let idx =1;
for(div of divs){
    div.innerText = `new uinque value ${idx}`;
    idx++;
}




// Ques.3
// Create a new buuton give it test bc cololr and text color and insert it as the first ele inside body tag.
let quesbtn = document.createElement("button");
quesbtn.innertext = 'click for Ans';
quesbtn.style.color = 'white';
quesbtn.style.backgroundColor = 'red';
document.querySelector('body').prepend(quesbtn);





// Ques.4   
// create a p tag in html, give it a class and some styling. Now create a new class in css and try to append this class to the p element.

let para = document.querySelector('p');
// we cannot use setAttribute here becoz its completely overwrite the class but i want to give it both the class
// so we can use classList
// classList gives us the classes of the element
console.log(para.classList); // content
//lets use this to add new class
para.classList.add('newcontent');
// now both the styling are appearing 








// Ques 5
// create a toogle button that changes the screen to dark mode when clicked and light mode when clicked again
let mode = document.querySelector('#mode');
let currMode = 'light';

mode.addEventListener('click', ()=>{
    if(currMode==='light'){
        currMode = 'dark';
        document.querySelector('body').style.backgroundColor = "black";
    }else{
        currMode = 'light';
        document.querySelector("body").style.backgroundColor = "white";
    }
});
