//การใส่ข้อมูลเริ่มต้นลงในฐานข้อมูลตั้งแต่แรก

import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { bookings } from '../src/bookings/bookings.data.js';

/* ถ้าลืมตั้ง DATABASE_URL จะแจ้งข้อความ */
const url = process.env.DATABASE_URL;
if (!url) throw new Error('ต้องกำหนด DATABASE_URL');

/* ใช้ PrismaMariaDb เป็นตัวจัดการการเชื่อมต่อ */
const prisma = new PrismaClient({
  adapter: new PrismaMariaDb(url),
});

try {

  
  await prisma.$transaction(async (tx) => {
    for (const booking of bookings) { /* อ่านข้อมูลทีละรายการ */
      const exists = await tx.booking.findFirst({
        where: { /* หาว่ามีรายการตรงกันหรือไม่ */
          room: booking.room,
          date: booking.date,
          startHour: booking.startHour,
        },
        select: { id: true }, /* ดึงเฉพาะค่า id ของรายการที่เจอ */
      });

      if (!exists) { /* ถ้าไม่พบข้อมูลซ้ำ */

        /* เพิ่มข้อมูลการจองใหม่ลงตาราง */
        await tx.booking.create({
          data: { 
            room: booking.room,
            bookedBy: booking.bookedBy,
            date: booking.date,
            startHour: booking.startHour,
            hours: booking.hours,
          },
        });
      }
    }
  });
  /* แจ้งผลผ่านคอนโซล */
  console.log('ข้อมูลการจองตั้งต้นพร้อมแล้ว', bookings.length, 'รายการ');
} finally {
  
  /* ปิดการเชื่อมต่อ Prisma */
  await prisma.$disconnect();
}