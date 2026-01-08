let employees=[];

//create employee
exports.addEmployees = (req, res) => {
    const { employeeid, title, firstname,
            middlename, lastname, subsidiary,
            location, department, designation
            } = req.body;

    if( !employeeid || !title || !firstname ||
        !middlename || !lastname || !subsidiary ||
        !location || !department || !designation ) {
            return res.json({
                success: false,
                message: "All fields are required",
            });
        }        

    const newEmployee = {
        id: employees.length + 1,
        employeeid, title, firstname,
        middlename, lastname, subsidiary,
        location, department, designation
    };

    employees.push (newEmployee);

    res.json({
        success: true,
        message: "Employee added successfully",
        data: newEmployee,

    });
    
};

//Read Employee

exports. getEmployee = (req, res) => {
    res.json({
        success: true,
        data: employees,
    });
};

// READ single employee (NEW)
exports.getEmployeeById = (req, res) => {
  const id = parseInt(req.params.id);

  const employee = employees.find(emp => emp.id === id);

  if (!employee) {
    return res.json({
      success: false,
      message: "Employee not found",
    });
  }

  res.json({
    success: true,
    data: employee,
  });
};

// UPDATE Employee
exports.updateEmployee = (req, res) => {
  const id = parseInt(req.params.id);

  const {
    employeeid,
    title,
    firstname,
    middlename,
    lastname,
    subsidiary,
    location,
    department,
    designation,
  } = req.body;

  const employee = employees.find(emp => emp.id === id);

  if (!employee) {
    return res.json({
      success: false,
      message: "Employee not found",
    });
  }

  // Update fields
  employee.employeeid = employeeid;
  employee.title = title;
  employee.firstname = firstname;
  employee.middlename = middlename;
  employee.lastname = lastname;
  employee.subsidiary = subsidiary;
  employee.location = location;
  employee.department = department;
  employee.designation = designation;

  res.json({
    success: true,
    message: "Employee updated successfully",
    data: employee,
  });
};
