-- CreateTable
CREATE TABLE `Appointment` (
    `appointment_id` VARCHAR(191) NOT NULL,
    `patient_id` VARCHAR(191) NOT NULL,
    `doctor_id` VARCHAR(191) NOT NULL,
    `department` VARCHAR(191) NOT NULL,
    `slot_start` DATETIME(3) NOT NULL,
    `slot_end` DATETIME(3) NOT NULL,
    `status` ENUM('SCHEDULED', 'CANCELLED', 'COMPLETED', 'NO_SHOW') NOT NULL,
    `version` INTEGER NOT NULL DEFAULT 1,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `Appointment_doctor_id_slot_start_slot_end_idx`(`doctor_id`, `slot_start`, `slot_end`),
    INDEX `Appointment_patient_id_slot_start_slot_end_idx`(`patient_id`, `slot_start`, `slot_end`),
    PRIMARY KEY (`appointment_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
