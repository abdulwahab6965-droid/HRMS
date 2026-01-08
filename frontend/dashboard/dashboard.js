if (!localStorage.getItem("isLoggedIn")) {
  window.location.href = "../login/login.html";
}

// Mock role (later this comes from backend / login)
const userRole = "Admin"; // Admin | Employee | Manager

function openModule(module) {

  // Authorization example
  if (module === "settings" && userRole !== "Admin") {
    alert("Access Denied");
    return;
  }

  alert("Opening " + module + " module");

  // Later:
  // window.location.href = module + ".html";
}
function logout() {
  localStorage.clear();
  window.location.href = "../login/login.html";
}
