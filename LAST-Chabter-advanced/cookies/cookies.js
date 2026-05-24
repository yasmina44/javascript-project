// Save cookie (expires after 7 days)
function setCookie() {
    let name = document.getElementById("username").value;

    if (name === "") {
        document.getElementById("result").innerText = "Please enter a name!";
        return;
    }

    let date = new Date();
    date.setTime(date.getTime() + (7 * 24 * 60 * 60 * 1000)); // 7 days

    let expires = "expires=" + date.toUTCString();

    document.cookie = "username=" + name + ";" + expires + ";path=/";

    document.getElementById("result").innerText = "Cookie saved ✔️";
}


// Read cookie (real parser)
function getCookie() {
    let name = "username=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');

    for (let i = 0; i < ca.length; i++) {
        let c = ca[i].trim();

        if (c.indexOf(name) === 0) {
            let value = c.substring(name.length);
            document.getElementById("result").innerText = "Hello " + value + " 👋";
            return;
        }
    }

    document.getElementById("result").innerText = "No cookie found ❌";
}


// Delete cookie
function deleteCookie() {
    document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.getElementById("result").innerText = "Cookie deleted 🗑️";
}