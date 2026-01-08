const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Load employee data
fetch(`http://localhost:3000/api/employee/${id}`)
  .then(res => res.json())
  .then(result => {
    if (result.success) {
      const e = result.data;
      document.getElementById("employeeid").value = e.employeeid;
      document.getElementById("title").value = e.title;
      document.getElementById("firstname").value = e.firstname;
      document.getElementById("middlename").value = e.middlename;
      document.getElementById("lastname").value = e.lastname;
      document.getElementById("subsidiary").value = e.subsidiary;
      document.getElementById("location").value = e.location;
      document.getElementById("department").value = e.department;
      document.getElementById("designation").value = e.designation;
    }
  });

// Save edited data
document.getElementById("editForm").addEventListener("submit", function (e) {
  e.preventDefault();

  fetch(`http://localhost:3000/api/employee/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      employeeid: employeeid.value,
      title: title.value,
      firstname: firstname.value,
      middlename: middlename.value,
      lastname: lastname.value,
      subsidiary: subsidiary.value,
      location: location.value,
      department: department.value,
      designation: designation.value,
    }),
  })
    .then(res => res.json())
    .then(result => {
      if (result.success) {
        alert("Employee updated successfully");
        window.location.href = "employee.html";
      }
    });
});
