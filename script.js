//1-topshiriq

// function salom() {
//   let ism = prompt("Ism kiriting!");
//   console.log(ism + " salom");
// }
// salom();



function salom(ism1) {
  alert(ism1 + ", salom");
}
let ism = prompt("Ism kiriting!");

salom(ism);



let haftaRaq = prompt("Hafta kunlarini tartib raqamlarini kiriting!")


if(haftaRaq == 1){
    alert("Dushanba");
}

else if (haftaRaq == 2){
    alert("Seshanba");
}

else if (haftaRaq == 3){
    alert("shor");
}

else if (haftaRaq == 4){
    alert("pay");
}

else if (haftaRaq == 5){
    alert("juma");
}

else if (haftaRaq == 6){
    alert("shan");
}

else if  (haftaRaq == 7){
    alert("yak");
}

else{
    alert("Bunday hafta raqami yoq")
}
