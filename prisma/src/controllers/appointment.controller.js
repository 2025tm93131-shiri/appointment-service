const service = require("../services/appointment.service");

exports.bookAppointment = async (req, res) => {
  try {
    const result = await service.bookAppointment(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({
      code: err.code || "ERROR",
      message: err.message || "Something went wrong",
      correlationId: Date.now().toString(),
    });
  }
};
