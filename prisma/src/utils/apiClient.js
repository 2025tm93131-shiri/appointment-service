const axios = require("axios");

const patientService = axios.create({
  baseURL: "http://localhost:3000", // adjust if needed
});

const doctorService = axios.create({
  baseURL: "http://localhost:3001", // adjust if needed
});

module.exports = {
  patientService,
  doctorService,
};
