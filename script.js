
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    fetch("users.json")
        .then(response => response.json())
        .then(data => {
            let user = data.users.find(u =>
                u.username === username && u.password === password
            );

            if (user) {
                sessionStorage.setItem("name", user.name);
                sessionStorage.setItem("username", user.username);
                window.location.href = "dashboard.html";
            } else {
                document.getElementById("message").textContent =
                    "Invalid username or password";
            }
        })
        .catch(error => {
            document.getElementById("message").textContent =
                "Unable to load user data";
        });
});

