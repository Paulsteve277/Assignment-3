const greetBtn = document.getElementById("greetBtn")
const nameinput = document.getElementById("nameinput")
const greeting = document.getElementById("greeting")

greetBtn.addEventListener("click", function(){
    greeting.textContent = "Hello" + " " + nameinput.value
});

//---simple calculator--
const addBtn = document.getElementById("addBtn")
const showresult = document.getElementById("result")

addBtn.addEventListener("click", function(){
    const Number1 = document.getElementById("Num1").value
    const Number2 = document.getElementById("Num2").value

    showresult.textContent = "Result is" + " " + (Number1 + Number2)
})

//---Odd or Even Number
const checkBtn = document.getElementById("checkBtn")
const CheckResult = document.getElementById("checkResult")

checkBtn.addEventListener("click", function(){
    const number = Number(document.getElementById("CheckNumber").value);

    if (number % 2 ===0){
        CheckResult.textContent= "Even Number"
    } else{
        CheckResult.textContent = "Odd Number"
    }
})

//--RANDOM BACKGRPOUND CHECKER

const colorBtn = document.getElementById("colorBtn");

colorBtn.addEventListener("click", function(){
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);

    document.body.style.backgroundColor = randomColor;

});

//---AGE CHECKER

const ageBtn = document.getElementById("CheckAge");
const ageResult = document.getElementById("ageResult");

ageBtn.addEventListener("click", function(){
    const age = Number(document.getElementById("ageInput").value);

    if (age >= 100){
        ageResult.textContent = "you are too old to vote";

    } else if (age ===20){
        ageResult.textContent = "you are an adult and eligible to vote"

    } else{
        ageResult.textContent = "you are a child, go and sleep"
    }
})