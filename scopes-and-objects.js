// TODO: Create a global variable called globalCount

var globalCount = "Count"

// TODO: Create a function that demonstrates local scope

function myFunction() {
    let pets = "Dogs";
}

// TODO: Create a function that tries to modify both variables

let a = 9;
let b = 18;

function modifyBoth(x, y) {
    x += 1;
    y *= 2;
    return [x, y];
}

[a, b] = modifyBoth(a, b);

console.log(a)
console.log(b)

// TODO: Create a Student constructor function

class Student {
    constructor (name, surname, age, eyecolour) {
        this.name = name;
        this.surname = surname;
        this.age = age;
        this.eyecolour = eyecolour;
    }
}

// TODO: Create several student instances
 
let student1 = new Student('Chanique', 'Wainwright', 26, 'blue')
let student2 = new Student("Cody", "Ferreira", 26, 'blue')
let student3 = new Student('Clyde', 'Davids', 25, 'brown')

console.log(student1)
console.log(student2)
console.log(student3)

// Create an object literal with nested properties

let student = {
    firstName: "Clyde",
    lastName: "Davids",
    age: 25,
    hairType: "curly",
    favGames: {
        game1: "Uncharted 4: A Thief's End",
        game2: "Ratchet & Clank: A Crack in Time",
        game3: "Cyberpunk 2077"
    }
}