
// Arrays in JavaScript are object and mutable

let heroes = ['Batman', 'Superman', 'Ironman', 'Spiderman', 'Wonderwoman'];
console.log(heroes);
console.log(heroes[3]);
heroes[3] = 'Black Panther';
console.log(heroes[3]); // changed
console.log(heroes[100]); // undefined not error
console.log(heroes.length);
console.log(typeof heroes);

for (let i = 0; i < heroes.length; i++) {
    console.log(heroes[i]);
}


for(let ele of heroes){
    console.log(ele);
}





// Array Methods (some returns new array some change the original array)



// push() - add element at the end of the array
heroes.push('Thor', 'Hulk');
console.log(heroes);


// pop() - remove element from the end of the array
heroes.pop();
console.log(heroes);

// toString() - convert array to string
console.log(heroes.toString());


// concat() - merge two arrays
let villains = ['Joker', 'Thanos', 'Loki'];
let indianHeroes = ['Shaktiman', 'Krrish'];
let characters = heroes.concat(villains, indianHeroes);
console.log(characters);


// unshift() - add element at the beginning of the array
heroes.unshift('Captain America');
console.log(heroes);


// shift() - remove element from the beginning of the array
heroes.shift();
heroes.shift();
console.log(heroes);


//slice() - slice the array
let newHeroes = heroes.slice(1, 2);
console.log(newHeroes);



// splice() - add or remove elements from the array
let serials = ['Breaking Bad', 'Game of Thrones', 'Friends', 'Big Bang Theory'];
serials.splice(1, 0, 'Money Heist', 'Dark');
//splice(startingindex, no of elements to remove, elements to add)
serials.splice(3);// works as slice
console.log(serials);