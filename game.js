
const button =document.querySelector('button');


 button.onclick=function handle_guess() {
const result =document.getElementById('result');
const input =document.querySelector('input');

var scrt_num = 7;
let message;
    if (Number(input.value )=== scrt_num){
        message = "access granted"

    }
   
    else if (isNaN(input.value)){
        message = "you must enter a number"
    }

     else  {
        message="access denied"
    }
    input.value=""
result.innerHTML=message
console.log(message);
}

