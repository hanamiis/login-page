document.getElementById("login").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let message = document.getElementById("message");

    if (email === "apake" && password === "yaudahsih") {
        message.style.color = "green";
        message.textContent = "Login berhasil!";
    } else {
        message.style.color = "red";
        message.textContent = "Username atau password salah!";
    }
});
