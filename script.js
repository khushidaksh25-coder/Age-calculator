let date = document.getElementById("dob");
let button = document.getElementById("Btn");
let age = document.getElementById("result");

button.addEventListener("click",function(){
    let userDate = date.value;
    if(userDate === ""){
        age.innerText = "Please enter your date of birth";
        return;
    }
    let birthDate = new Date(userDate);
    let currentDate = new Date();

    let birthYear = birthDate.getFullYear();
    let currentYear = currentDate.getFullYear();
    let finalAge = currentYear-birthYear;
    age.innerText = "Your age is" + finalAge+ "years";
    if(birthDate >currentDate){
        age.innerText = "Invalid Date";
        return;
    }
    let birthMonth = birthDate.getMonth();
    let currentMonth = currentDate.getMonth();
    let birthDay = birthDate.getDate();
    let currentDay = currentDate.getDate();

    if(birthMonth>currentMonth){
        finalAge--;
    }else if(birthMonth === currentMonth && birthDay>currentDay){
            finalAge--;
    }
    age.innerText = "Your age is" + finalAge + " years";
}); 