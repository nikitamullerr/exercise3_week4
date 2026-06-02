//global scope
let globalCount = 0; // Use 'let' to declare a proper global variable

//local scope
// create a function that demonstrates local scope
// local scope: variables declared inside a function are only accessible within that function
function localScope() {
    let localCount = 50; // only lives in this function
    console.log("Inside localScope, localCount:", localCount); // prints 50
}

//modifying variables
// create a function that modifies both variables
function modifyVariables() {
    globalCount = 40; // modifies the global variable
    let localCount = 20; // creates a new local variable
    console.log("Inside modifyVariables, globalCount:", globalCount); // prints 40
    console.log("Inside modifyVariables, localCount:", localCount);   // prints 20
}

//constructor function for creating student objects
function Student(name, age, grade) {
    this.name = name;   // 'this' refers to the new instance being created
    this.age = age;
    this.grade = grade;

    this.greet = function() {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    };
}

// student instances

const student1 = new Student("Nikita", 25, "A");
const student2 = new Student("Adam", 22, "B");
const student3 = new Student("Lily", 20, "C");
const student4 = new Student("Leigh", 20, "C");

// object literal with nested properties and methods

const school = {
    name: "Greenwood High",
    location: {
        city: "Springfield",
        country: "USA",
        zip: "12345"
    },
    students: [student1, student2, student3, student4],
    getStudentCount: function() {
        return this.students.length;
    },
    listStudentNames: function() {
        return this.students.map(s => s.name).join(", ");
    }
};

console.log("demonstration");
localScope(); // Shows local variable
modifyVariables(); // Changes globalCount to 40
console.log("After modifyVariables, globalCount is now:", globalCount); // 40

console.log("\n STUDENT CONSTRUCTOR & INSTANCES ");
console.log(student1.greet());
console.log(student2.greet());
console.log(student3.greet());
console.log(student4.greet());

console.log("\n NESTED OBJECT LITERAL ");
console.log("School name:", school.name);
console.log("Location:", school.location.city + ", " + school.location.country);
console.log("Total students:", school.getStudentCount());
console.log("Student names:", school.listStudentNames());

// Accessing a deeply nested property
console.log("Zip code:", school.location.zip);