import { z } from 'zod';

/* กำหนดห้องประชุมที่สามารถจองได้ */
export const BookingRoomSchema = z.enum(['R301', 'R302', 'R401', 'R402']); 

export const BookingDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD')
  .refine(
    (value) => {
      const [yearStr, monthStr, dayStr] = value.split('-');
      const year = Number(yearStr); /* แปลงสตริงให้เป็นตัวเลข */
      const month = Number(monthStr);
      const day = Number(dayStr);

      const parsed = new Date(Date.UTC(year, month - 1, day));
      return (
        parsed.getUTCFullYear() === year &&
        parsed.getUTCMonth() === month - 1 &&
        parsed.getUTCDate() === day
      );
    },
    { message: 'ไม่มีวันที่นี้อยู่จริงในปฏิทิน' },
  );

const BaseBookingObjectSchema = z.object({
  room: BookingRoomSchema,

  bookedBy: z /* จองโดย */
    .string()
    .trim() 
    .min(1, 'bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ')
    .max(80, 'bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ'),
  date: BookingDateSchema,

  startHour: z
    .number()
    .int('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18')
    .min(8, 'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18')
    .max(18, 'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18'),

  hours: z
    .number()
    .int('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4')
    .min(1, 'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4')
    .max(4, 'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4'),
});


 /* สิ้นสุดการจอง */
const hasValidEndHour = (data: { startHour?: number; hours?: number }) =>
  data.startHour !== undefined && data.hours !== undefined
    ? data.startHour + data.hours <= 20
    : true;

export const CreateBookingSchema = BaseBookingObjectSchema.refine(
  (data) => data.startHour + data.hours <= 20,
  {
    message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
    path: ['hours'],
  },
);

export const UpdateBookingSchema = BaseBookingObjectSchema.partial()
  .strict() 
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(hasValidEndHour, {
    message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
    path: ['hours'],
  });

export const QueryBookingsSchema = z.object({
  room: BookingRoomSchema.optional(), /* ครวจว่าตรงกับห้องที่มีมั้ย */
  date: BookingDateSchema.optional(), /* ตรวจความถกต้องของวัน */

  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),

  limit: z.coerce /* จำนวนรายการ */
    .number()
    .int('limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .min(1, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

export const SearchBookingsSchema = z.object({
  q: z /* ตรวจสอบคำค้นหา q */
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;