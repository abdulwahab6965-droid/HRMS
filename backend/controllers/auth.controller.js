// backend/controllers/auth.controller.js

exports.login = (req, res) => {
  const { email, password } = req.body;

  // Dummy user (for now)
  if (email === "admin@test.com" && password === "1234") {
    return res.json({
      success: true,
      message: "Login successful"
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid credentials"
  });
};
