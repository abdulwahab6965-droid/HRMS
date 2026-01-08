const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const button = form.querySelector("button");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Basic frontend validation
  if (!email || !password) {
    message.textContent = "Please fill in all fields";
    message.className = "message error";
    return;
  }

  // Loading state
  button.disabled = true;
  button.textContent = "Logging in...";

  fetch("http://localhost:3000/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        message.textContent = "Login Successful ✔";
        message.className = "message success";

        // Save login state (important later)
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", email);

        // Redirect to dashboard
        setTimeout(() => {
        window.location.href = "../dashboard/dashboard.html";
                        }, 800);
        // Example redirect (later)
        // window.location.href = "dashboard.html";
      } else {
        message.textContent = data.message || "Login failed";
        message.className = "message error";
      }
    })
    .catch(() => {
      message.textContent = "Server error ❌";
      message.className = "message error";
    })
    .finally(() => {
      button.disabled = false;
      button.textContent = "Login";
    });
});
