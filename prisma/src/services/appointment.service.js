const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const { patientService, doctorService } = require("../utils/apiClient");

exports.bookAppointment = async (data) => {
  const { patient_id, doctor_id, department, slot_start, slot_end } = data;

  // 1️⃣ Validate Patient
  try {
    await patientService.get(`/patients/${patient_id}`);
  } catch (err) {
    throw { code: "PATIENT_NOT_FOUND", message: "Invalid patient" };
  }

  // 2️⃣ Validate Doctor
  let doctor;
  try {
    const res = await doctorService.get(`/doctors/${doctor_id}`);
    doctor = res.data;
  } catch (err) {
    throw { code: "DOCTOR_NOT_FOUND", message: "Invalid doctor" };
  }

  // 3️⃣ Department validation
  if (doctor.department !== department) {
    throw {
      code: "DEPARTMENT_MISMATCH",
      message: "Doctor does not belong to this department",
    };
  }

  // 4️⃣ Lead time check (2 hours)
  const now = new Date();
  const slotTime = new Date(slot_start);

  if (slotTime - now < 2 * 60 * 60 * 1000) {
    throw {
      code: "INVALID_SLOT",
      message: "Minimum 2 hours lead time required",
    };
  }

  // 5️⃣ Conflict check (doctor)
  const doctorConflict = await prisma.appointment.findFirst({
    where: {
      doctor_id,
      status: "SCHEDULED",
      AND: [
        { slot_start: { lt: new Date(slot_end) } },
        { slot_end: { gt: new Date(slot_start) } },
      ],
    },
  });

  if (doctorConflict) {
    throw {
      code: "DOCTOR_SLOT_CONFLICT",
      message: "Doctor already booked for this slot",
    };
  }

  // 6️⃣ Conflict check (patient)
  const patientConflict = await prisma.appointment.findFirst({
    where: {
      patient_id,
      status: "SCHEDULED",
      AND: [
        { slot_start: { lt: new Date(slot_end) } },
        { slot_end: { gt: new Date(slot_start) } },
      ],
    },
  });

  if (patientConflict) {
    throw {
      code: "PATIENT_SLOT_CONFLICT",
      message: "Patient already has appointment in this slot",
    };
  }

  // 7️⃣ Create appointment
  const appointment = await prisma.appointment.create({
    data: {
      patient_id,
      doctor_id,
      department,
      slot_start: new Date(slot_start),
      slot_end: new Date(slot_end),
      status: "SCHEDULED",
    },
  });

  return appointment;
};
