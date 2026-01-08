// When page loads, this function runs
window.onload = function () {
  loadEmployees();
};

function loadEmployees() {
  fetch("http://localhost:3000/api/employee")
    .then((response) => response.json())
    .then((result) => {
      if (result.success) {
        showEmployees(result.data);
      } else {
        alert("Failed to load employees");
      }
    })
    .catch((error) => {
      console.error("Error:", error);
    });
}

function showEmployees(employees) {
  const tableBody = document.getElementById("employeeTableBody");
  tableBody.innerHTML = "";

  employees.forEach((emp) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${emp.employeeid}</td>
      <td>${emp.title}</td>
      <td>${emp.firstname}</td>
      <td>${emp.middlename}</td>
      <td>${emp.lastname}</td>
      <td>${emp.subsidiary}</td>
      <td>${emp.location}</td>
      <td>${emp.department}</td>
      <td>${emp.designation}</td>
      <td>
        <button onclick='editEmployee(${JSON.stringify(emp)})'>Edit</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

function addEmployee() {
  const employeeData = {
    employeeid: document.getElementById("employeeid").value,
    title: document.getElementById("title").value,
    firstname: document.getElementById("firstname").value,
    middlename: document.getElementById("middlename").value,
    lastname: document.getElementById("lastname").value,
    subsidiary: document.getElementById("subsidiary").value,
    location: document.getElementById("location").value,
    department: document.getElementById("department").value,
    designation: document.getElementById("designation").value,
  };

  fetch("http://localhost:3000/api/employee", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employeeData),
  })
    .then((response) => response.json())
    .then((result) => {
      if (result.success) {
        alert("Employee added successfully");
        loadEmployees();
      } else {
        alert(result.message);
      }
    })
    .catch((error) => {
      console.error("Error:", error);
      alert("Server error");
    });
}

// ✅ EDIT EMPLOYEE (ALL FIELDS)
function editEmployee(emp) {
  const title = prompt("Enter Title", emp.title);
  const firstname = prompt("Enter First Name", emp.firstname);
  const middlename = prompt("Enter Middle Name", emp.middlename);
  const lastname = prompt("Enter Last Name", emp.lastname);
  const subsidiary = prompt("Enter Subsidiary", emp.subsidiary);
  const location = prompt("Enter Location", emp.location);
  const department = prompt("Enter Department", emp.department);
  const designation = prompt("Enter Designation", emp.designation);

  if (
    !title || !firstname || !middlename || !lastname ||
    !subsidiary || !location || !department || !designation
  ) {
    alert("All fields are required");
    return;
  }

  fetch(`http://localhost:3000/api/employee/${emp.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      firstname,
      middlename,
      lastname,
      subsidiary,
      location,
      department,
      designation,
    }),
  })
    .then(res => res.json())
    .then(result => {
      if (result.success) {
        alert("Employee updated successfully");
        loadEmployees();
      } else {
        alert(result.message);
      }
    });
}
