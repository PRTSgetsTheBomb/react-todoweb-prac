// Primitives: number, string, boolean
// More complex types: arrays, objects
// Function types, parameters
// Primitives
let age = 20;
age = 20;
let userName;
userName = "F-15E Strike Eagle";
let isInstructor = true;
isInstructor = false;
// More complex types
let hobbies;
hobbies = ["Sports", "Cooking"];
let person1;
person1 = {
    name: "Suzuran",
    age: 12
};
let course = "Movie";
course = 12345;
let person2;
let people;
// Functions and types
function add(a, b) {
    return a + b;
}
function print(value) {
    console.log(value);
}
// Generics
function insertAtBeginning(array, value) {
    const newArray = [value, ...array];
    return newArray;
}
const demoArray = [1, 2, 3];
const updatedArray = insertAtBeginning(demoArray, -1);
const stringArray = insertAtBeginning(["a", "b", "c"], "d");
export {};
