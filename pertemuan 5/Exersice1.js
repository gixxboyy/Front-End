//1. IIFE
function hitungBMI(berat, tinggi) {
    return berat /(tinggi ** 2);
}

//2. Callback Function
(function(berat, tinggi, callback){
    let hasil = callback(berat, tinggi)
    console.log("BMI Kamu: " + hasil)
})(80, 1.65, hitungBMI);