import { z } from 'zod';

export const MenuCategorySchema = z.enum([
  'rice',
  'noodle',
  'drink',
  'dessert',
]);

const OptionalMaxPriceSchema = z.preprocess(
  (v) => (v === '' ? undefined : v),
  z.coerce
    .number()
    .int('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
    .min(0, 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
    .optional(),
);

const BaseMenuObjectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ')
    .max(120, 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ'),

  shop: z
    .string()
    .trim()
    .min(1, 'shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ')
    .max(60, 'shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ'),
  category: MenuCategorySchema,

  price: z
    .number()
    .int('price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500')
    .min(10, 'price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500')
    .max(500, 'price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500'),
  
    spicyLevel: z /* ระดับความเผ็ด */
    .number()
    .int('spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5')
    .min(0, 'spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5')
    .max(5, 'spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5'),
});

const hasValidSpicyLevel = (data: {
  category?: 'rice' | 'noodle' | 'drink' | 'dessert';
  spicyLevel?: number;
}) =>
  (data.category === 'drink' || data.category === 'dessert') &&
  data.spicyLevel !== undefined
    ? data.spicyLevel === 0
    : true;

export const CreateMenuSchema = BaseMenuObjectSchema.refine(
  (data) =>
    data.category === 'drink' || data.category === 'dessert'
      ? data.spicyLevel === 0
      : true,
  {
    message:
      'หาก category เป็น drink หรือ dessert ค่า spicyLevel ต้องเป็น 0 เท่านั้น',
    path: ['spicyLevel'],
  },
);

export const UpdateMenuSchema = BaseMenuObjectSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(hasValidSpicyLevel, {
    message:
      'หาก category เป็น drink หรือ dessert ค่า spicyLevel ต้องเป็น 0 เท่านั้น',
    path: ['spicyLevel'],
  });

export const QueryMenusSchema = z.object({
  category: MenuCategorySchema.optional(),
  shop: z.string().trim().min(1).optional(),
  maxPrice: OptionalMaxPriceSchema,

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

export const SearchMenusSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;