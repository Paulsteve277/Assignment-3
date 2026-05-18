for (let j = 1; j <=10; j++){
    console.log(j)
}

function greet(firstName, lastName){
    console.log("hello" + " " + firstName + " " + lastName);
    
}

greet("paul", "steve")

const person2 = {
    name: "paul steve",
    age: 3,
    address: {
        street: "Eke awka",
        city: "Awka",
        state: "Anambra",
    },
}

console.log(person2.age);

person2.middleName = "adoniz",
delete person2.age
console.log(person2);

console.log(person2.address.city);

