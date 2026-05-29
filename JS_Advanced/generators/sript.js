// function* listNames() {
//     yield "yasmin";
//     yield "ahmed";
//     yield "muna";
//     yield "nuurto";
//     yield "xamdi";
//     yield "hassan";
// }

// for (let name of listNames()) {
//     console.log(name);
// }
//  function* listNames() {

//     yield "yasmin";
//         yield "munira";
//             yield "nuurto";
//                 yield "nuurto";
//                     yield "hassan";


//  }    

// const names =  listNames(); 
// let gen = listNames();

// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);


  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function* listNames() {
    yield "yasmin";
    yield "munira";
    yield "nuurto";
    yield "nuurto";
    yield "hassan";
}

async function showNames() {
    let gen = listNames();

    console.log(gen.next().value);
    await sleep(3000);

    console.log(gen.next().value);
    await sleep(3000);

    console.log(gen.next().value);
    await sleep(3000);

    console.log(gen.next().value);
    await sleep(3000);

    console.log(gen.next().value);
    await sleep(3000);

    console.log(gen.next().value);
}

showNames();