// let boyBehaves = true;

// let motherPromise = new Promise((resolve, reject) => {

//     if (boyBehaves) {

//         resolve("Mom bought you a new phone 📱");

//     } else {

//         reject("No phone because you behaved badly 😢");

//     }

// });

// motherPromise
//     .then((message) => {
//         console.log(message);
//     })

//     .catch((error) => {
//         console.log(error);
//     });

let boyBehaves = false;

let motherPromise = new Promise((resolve, reject) => {

    if (boyBehaves) {

        resolve("Mom bought you a new phone 📱");

    } else {

        reject("You did not behave well. No phone for you 😢");

    }

});

motherPromise
    .then((message) => {
        console.log(message);
    })

    .catch((error) => {
        console.log(error);
    });