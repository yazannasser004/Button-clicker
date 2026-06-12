function toggleLogin(element) {
    if (element.innerText === "Login") {
        element.innerText = "Logout";
    } else {
        element.innerText = "Login";
    }
}

function removeButton(element) {
    element.remove();
}


function alertLike() {
    alert("Ninja was liked");
}