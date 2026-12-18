import { z } from 'zod';

export const EquipmentTypeSchema = z.enum([
  'camera',
  'laptop',
  'sensor',
  'projector',
]);

export const EquipmentStatusSchema = z.enum([
  'available', /* พร้อมใช้งาน */
  'borrowed', /* ถูกยืม */
  'repair', /* กำลังซ่อม */
]);

const BaseEquipmentObjectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ')
    .max(120, 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ'),

  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema,
  pricePerDay: z /* ค่าเช่าต่อวัน */
    .number()
    .int('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000')
    .min(0, 'pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000')
    .max(5000, 'pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000'),

  year: z
    .number()
    .int('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569')
    .min(2550, 'year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569')
    .max(2569, 'year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569'),
});

const hasValidRepairPrice = (data: {
  status?: 'available' | 'borrowed' | 'repair';
  pricePerDay?: number;
}) =>
  data.status === 'repair' && data.pricePerDay !== undefined
    ? data.pricePerDay === 0
    : true;

export const CreateEquipmentSchema = BaseEquipmentObjectSchema.refine(
  (data) => (data.status === 'repair' ? data.pricePerDay === 0 : true),
  {
    message: 'หาก status เป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
    path: ['pricePerDay'],
  },
);

export const UpdateEquipmentSchema = BaseEquipmentObjectSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องส่งข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(hasValidRepairPrice, {
    message: 'หาก status เป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
    path: ['pricePerDay'],
  });

export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .min(1, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

export const SearchEquipmentsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;