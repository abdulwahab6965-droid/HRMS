const express = require("express");
const router = express.Router();

const employeeController = require("../controllers/employee.controller");
const { route } = require("./auth.routes");

//Add Employee
router.post("/employee", employeeController.addEmployees);

//Get all Employees

//router.get("/employee", employeeController.getEmployee);// Get one employee
router.get("/employee/:id", employeeController.getEmployeeById);


// Edit Employee
router.put("/employee/:id", employeeController.updateEmployee);


module.exports = router;