
// compile time errors
// run time errors
// IDE intergrted development eviroment
// 1. visual studio code 
// 2. intellij IDE
// 3. sublime text
// 4. Atom
// 5. eclipse
// 6. netbeans
// 7. pycharm
// 8. android studio

try {
    // let firstName = "yasmin";

    // console.log(firstName.toUpperCase());
    // console.log("hello");
    // console.log("hello");
    let dbError = new Error("could not connect to the database")
    throw dbError

} catch (error) {

    console.log("You have an error in your code. Please fix it, I will not crash.");

} finally {

    console.log("This will run regardless of an error.");
// 
}