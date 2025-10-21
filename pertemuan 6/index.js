//Array & Object in JavaScript
//1. Array 
//Cara mendeklarasikan array
//Cara 1. Array literal 

let students = ["jhon", "jack", "peter", "bob"];
let jhon = ["jhon", 30, true, [80, 90, 100]]

//Cara 2. Kata kunci "New"
let employees = new Array("jhon", "jack", "peter", "bob");

//menapilkan semua element array sekaligus
console.log(students(2));
//merubah element array berdasarkan index
jhon[2]=false
console.log(jhon)
//menampilkan element terakhir didalam array
console.log(students.lenght); //panjang array
console.log(students(students.lenght - 1));
//Array method
let array = [1, 2, 3, "Hello", false, true];
//1. tostring() - merubah array menjadi string
console.log(array.toString());
//2. join
console.log(array.join("-"));
console.log(array.join(" "));
console.log(array.join("#"));
//3. pop() - menghapus element terakhir
array.pop();
console.log(array);
//4. push() - tambah element terakhir
array.push();
console.log(array);
//5. shift() - hapus element pertama
array.shift();
console.log(array);
//6. unshift() - tambah element pertama
array.unshift("Selamat datang");
console.log(array);
//7. splice() - tambah/hapus element di tengah
array.splice(3, 0, 4);
console.log(array);
//8. slice()
let numbers = array.slice(1, 3);
console.log(numbers);
//9. contact() - menggambungkan array
let num1 = [1, 2, 3];
let num2 = [4, 5, 6];
let num3 = [7, 8, 9];
let combineNumbers = num1.concat(num2, num3);
console.log(combineNumbers);

//2. Object > memliki property & nilai
let jhonObj = {
    fullName: "jhon doe",
    age: 20,
    isActive: true,
    grade: [80, 90, 100],
    address: {
        street: "jl. karombasan",
        city: "Manado",
        provinsi: "sulut",
    },
    sayHello: function () {
       console.log("Hello nama saya" + this.fullName); 
    },
};
//cara mengakses element dalam object
//cara 1. Dot notation
console.log(jhonObj.fullName);
console.log(jhonObj.grade(1));
console.log(jhonObj.address.street);
jhonObj.sayHello();

//cara 2. bracket notation
console.log(jhonObj["fullname"]);
console.log(jhonObj["grade"][1]);
console.log(jhonObj["address"]["street"]);
jhonObj["saHello"]();

jhonObj.job = "Programer"; //jika property tidak ada maka akan ditambahkan
delete jhonObj.isActive; //hapus poperty dalam object
console.log(jhonObj);