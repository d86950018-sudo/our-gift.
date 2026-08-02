function openGift() {
    let password = document.getElementById("password").value;

    if (password === "1642026") {
        window.location.href = "gift.html";
    } else {
        alert("Wrong password 😢");
    }
}