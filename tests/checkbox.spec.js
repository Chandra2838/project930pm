// find the min 

,
var number =[23,12,50,44,67,12,90,78,56,34];


number.push(22);// to add any new element at the last  in the array 
console.log(number);

number.pop();// to remove any element from the last 
console.log(number);

number.unshift(102) // how to add any elemennt at the begning
console.log(number);

number.shift() // if we want to remove any element from the begning
console.log(number);

// how to check any soecific elementis avaiable in the array or not 

console.log(number.includes(23));
console.log(number.includes(203));

// if we want to find the index of any element
console.log(number.indexOf(78));

console.log(number[6]);

// how to convert any array into the string 
//console.log(number.join("Y"));

// how to print reverse of any array 

//console.log(number.reverse());

// how to short any array 

// number.sort();
// console.log(number);

// if you want to expract some some elementfrom the array 

let n1= number.slice(0,5);  // 0 , 1 , 2 , 3, 4 
console.log(n1);

// splice 

// splice(startingindex  , how many element we want to remove   n1 , n2 ,n3 ,n4)

number.splice(3 ,1 ,900,300,400,500);

console.log(number);


