let allTheFirstWannaBe = document.getElementsByName("wanna-first");

allTheFirstWannaBe[0].style.color = "green";
allTheFirstWannaBe[0].style.fontSize = "50px";


allTheFirstWannaBe[1].style.color = "purple";
allTheFirstWannaBe[1].style.fontSize = "30px";

for (let i = 0; i < 50; i++) {

    let firstH1 = document.createElement("h1");

    // show number correctly
    firstH1.textContent = "hello world! " + i;

    // make text big
    firstH1.style.fontSize = "50px";

    // make text blue
    firstH1.style.color = "blue";

    document.body.appendChild(firstH1);

}