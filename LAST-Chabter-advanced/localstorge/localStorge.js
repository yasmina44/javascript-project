// Save data
function saveData() {
    let username = document.getElementById("username").value;

    localStorage.setItem("username", username);

    alert("Data Saved!");
}

// Show data
function showData() {
    let storedName = localStorage.getItem("username");

    document.getElementById("result").innerHTML =
        "Stored Name: " + storedName;
}

// Remove data
function removeData() {
    localStorage.removeItem("username");

    document.getElementById("result").innerHTML =
        "Data Removed!";
}

