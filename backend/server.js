const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./routes/auth.routes"); /// Login ///
const employeeRoutes = require("./routes/employee.routes"); /// Employee ///

app.use("/api/auth", authRoutes); /// Login ///
app.use("/api", employeeRoutes); /// Employee ///

// Test route
app.get("/", (req, res) => {
  res.send("HRMS Backend is running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});






