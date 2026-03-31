const appName = "ES6 Conversion Lab";
let version = 1;

const add = (a, b) => a + b;

const greet = (name = "Guest") => {
    return `Hello, ${name}! Welcome to ${appName}.`;
};

const user = {
    name: "Lyric",
    age: 25,
    location: "Manila"
};

const hobbies = ["reading", "gaming", "coding"];

const showUserInfo = (
    { name, age, location } = { name: "Unknown", age: 0, location: "N/A" },
    [firstHobby, ...otherHobbies] = []
) => {
    console.log(`Name: ${name}`);
    console.log(`Age: ${age}`);
    console.log(`Location: ${location}`);
    console.log(`First Hobby: ${firstHobby}`);
    console.log(`Other Hobbies: ${otherHobbies.join(", ")}`);
};

console.log("=== ES6 LAB OUTPUT ===");

console.log(`Addition Result: ${add(5, 3)}`);

console.log(greet(user.name));

showUserInfo(user, hobbies);

const users = [
    { name: "Lyric", age: 25 },
    { name: "Alex", age: 30 }
];

console.log("=== User List ===");
users.forEach(({ name, age }) => {
    console.log(`User: ${name}, Age: ${age}`);
});
