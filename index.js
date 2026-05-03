const express = require("express");
const app = express();

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "appointment-service" });
});

// Routes
app.use("/v1/appointments", require("./src/routes/appointment.routes"));
// Start server
const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Appointment Service running on port ${PORT}`);
});
