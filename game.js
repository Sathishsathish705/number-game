var input= document.getElementById("num");
const submitButton = document.getElementById("btn");
const mes = document.getElementById("message");
const live = document.getElementById("Lives");
var guessNumber=Math.round(Math.random()*100);
var Lives = 10;
console.log(guessNumber);
 
 function play(){
  let val = input.value;
 
 if(guessNumber == val) {
  window.location.href="./win.html";
 } else if(Lives == 1){
  window.location.href="./loss.html";
 }
 else if (guessNumber > val) {
  mes.innerHTML="your Guess is too Low";
 } else {
   mes.innerHTML="your Guess is too High";
 }
  Lives--;
  live.innerHTML=Lives;
 }

