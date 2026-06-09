// Primitives: number, string, boolean
// More complex types: arrays, objects
// Function types, parameters

export {};

// Primitives

let age: number = 20;
age = 20;

let userName: string | string[];
userName = "F-15E Strike Eagle"

let isInstructor: boolean = true;
isInstructor = false;

// More complex types
let hobbies: string[];
hobbies = ["Sports", "Cooking"];

let person1: {
    name: string,
    age: number
};
person1 = {
    name: "Suzuran",
    age: 12
};

let course: string | number = "Movie";
course = 12345;

type Person = {
    name: string,
    age: number
};
let person2: Person;
let people: Person[];

// Functions and types
function add(a: number, b: number) {
    return a + b;
}

function print(value: any) {
    console.log(value);
}

// Generics
function insertAtBeginning<T>(array: T[], value: T) {
    const newArray = [value, ...array]
    return newArray;
}
const demoArray = [1, 2, 3];
const updatedArray = insertAtBeginning(demoArray, -1);

const stringArray = insertAtBeginning(["a", "b", "c"], "d");