/*
  Warnings:

  - You are about to drop the column `bookedDate` on the `bookings` table. All the data in the column will be lost.
  - You are about to drop the column `code` on the `bookings` table. All the data in the column will be lost.
  - You are about to drop the column `customer` on the `bookings` table. All the data in the column will be lost.
  - You are about to drop the column `quantity` on the `bookings` table. All the data in the column will be lost.
  - You are about to drop the column `roomOrItem` on the `bookings` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `bookings` table. All the data in the column will be lost.
  - You are about to drop the column `totalPrice` on the `bookings` table. All the data in the column will be lost.
  - Added the required column `bookedBy` to the `bookings` table without a default value. This is not possible if the table is not empty.
  - Added the required column `date` to the `bookings` table without a default value. This is not possible if the table is not empty.
  - Added the required column `room` to the `bookings` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `bookings_code_key` ON `bookings`;

-- AlterTable
ALTER TABLE `bookings` DROP COLUMN `bookedDate`,
    DROP COLUMN `code`,
    DROP COLUMN `customer`,
    DROP COLUMN `quantity`,
    DROP COLUMN `roomOrItem`,
    DROP COLUMN `status`,
    DROP COLUMN `totalPrice`,
    ADD COLUMN `bookedBy` VARCHAR(120) NOT NULL,
    ADD COLUMN `date` VARCHAR(20) NOT NULL,
    ADD COLUMN `room` VARCHAR(50) NOT NULL;
