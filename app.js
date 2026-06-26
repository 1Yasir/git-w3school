const myButton1 = document.getElementById('myButton');
const myButton2 = document.querySelector('.btn');

myButton.addEventListener('click', () => {
    document.body.style.backgroundColor = 'red';
});

mybutton2.addEventListener('click', () => {
    document.body.style.backgroundColor = 'blue';
});

function sum(a,b){
    return a + b;
}

let rsult = sum(1,2);

console.log(rsult);