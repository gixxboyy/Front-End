//Arrow Function pada IIFE

let output1 = (() => 'Hello')();
console.log(output1);

//Arrow Function pada callback
let numbers = [1,2,3,4,5]
let output2 = numbers.map((item) => item + 2)
console.log(output2);

//3. Default parameter
const sayGreetings = (fullName, age, address) =>
    'Halo, nama saya '