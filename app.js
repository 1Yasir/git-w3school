<<<<<<< HEAD
function isPrime(num) {
  if (num < 0) num = -num;

  if (num == 2 || num == 3) return true;
  for (let i = 4; i < num - 1; i++) {
    if (num % i == 0) return false;
  }

  return true;
}


let result = isPrime(-12);

if(result){
    console.log("Number is prime");
}else{
    console.log("number is comoposit");
}
=======
const myButton = document.getElementById('myButton');

myButton.addEventListener('click', () => {
    document.body.style.backgroundColor = 'red';
});
>>>>>>> bfddbe71b06fccaf6eabacbe01320fb24ce7f3c4
