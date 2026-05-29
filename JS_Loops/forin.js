
let person = {
    name: "jasmin haji",
    age: 30,
    city: "new york"
};

for (const key in person) {
    console.log(key + ": " + person[key]);
}