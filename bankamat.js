let balance = 1000000; 
let pin = prompt("PIN kodni kiriting:");

if (pin !== "1234") {
  alert("Noto‘g‘ri PIN kod!");
} 

else {
  let menu = prompt(
`    1 - Pul yechish  
    2 - Hisobni to‘ldirish 
    3 - Balansni ko‘rish`
  ); 

  if (menu === "1") {
    let yechish = Number(prompt("Yechiladigan summani kiriting:"));

    if (yechish > balance) {
      alert("Balans yetarli emas!");
    } 

    else {
      balance -= yechish;
      alert(
        "Pul yechildi: " + yechish + " so‘m "  +
        "Qolgan balans: " + balance + " so‘m "  
      );
    }
  }

   else if (menu === "2") {
    let toldir = Number(prompt("To‘ldiriladigan summani kiriting:"));
    balance += toldir;
    alert("Hisob to‘ldirildi. Yangi balans: " + balance + " so‘m");
  } 

  else if (menu === "3") {
    alert("Balansingiz: " + balance + " so‘m");
  }

   else {
    alert("Noto‘g‘ri tanlov!");
  }
}