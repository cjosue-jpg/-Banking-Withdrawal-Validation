function theBalance(){
let balance = Number(document.getElementById("balance").value);
let withdrawal = Number(document.getElementById("withdrawal").value);

if (balance <= 0){
    document.getElementById("result").textContent = "The account is Blocked";
}else if(withdrawal > balance){
    document.getElementById("result").textContent = "Deny transaction";
}else{
    document.getElementById("result").textContent = "Approved Transaction";
}
} 