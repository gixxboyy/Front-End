//JavaScript Function
//Cara.1 Function declaration
//function greetings(babi){
    //console.log(babi)
//}
//greetings(pepe)//call function

//Cara.2 Function expression
//const greetings2 = function (){
    //console.log ("Hello world")
//}
//greetings2()//call function2

//Function with input (argument & parameter)

//Cara 1
//function greetings(fullName){
    //return "Hello" + fullName
//}

//argument
//let ouput = greetings("John doe")
//console.log(ouput)

//cara2
//const greetings2 = function (fullName){
    //return "Hello"+fullName
//}
//let ouput2 = greetings2 ("Jane doe")
//console.log(ouput2)

//Global, local, Block scope variable
// let x = 10 //global variable
// console.log(x)//10
// function func1(){
//     let y = 20
//     console.log(x)//10
//     console.log(y)//20
//     if(true){
//         let z = 30 //block variable
//         console.log(x)//10
//         console.log(y)//20
//         console.log(z)//30

//     }
// }
// func1()

//Mini exercise
//Modifikasi mini exercise terkhir ttg menghitung BMI
//dengan menggunakan function dimana berat & tinggi
//sebagai argument (input) dan BMI sebagai ouput

function BMI(Whight, height){
    return Whight /(height ** 2)
}
console.log(BMI(95,1.8));