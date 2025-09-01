const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post("/check-password", (req, res) => {
  const { password } = req.body;
  let score = 0;

  if (!password) return res.json({ strength: "Invalid" });

  // Criteria
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  let strength = "Very Weak";
  if (score === 1) strength = "Weak";
  else if (score === 2) strength = "Medium";
  else if (score === 3) strength = "Strong";
  else if (score >= 4) strength = "Very Strong";

  res.json({ strength });
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`))