/*
  Warnings:

  - You are about to alter the column `room` on the `bookings` table. The data in that column could be lost. The data in that column will be cast from `VarChar(50)` to `VarChar(10)`.
  - Added the required column `hours` to the `bookings` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startHour` to the `bookings` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `bookings` ADD COLUMN `hours` INTEGER NOT NULL,
    ADD COLUMN `startHour` INTEGER NOT NULL,
    MODIFY `room` VARCHAR(10) NOT NULL;
