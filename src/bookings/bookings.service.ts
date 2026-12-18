import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking, BookingRoom, bookings } from './bookings.data.js';

@Injectable()
export class BookingsService {
    private items: Booking[] = [...bookings];
    private nextId = 11;

    findAll(
        room: BookingRoom | undefined,
        date: string | undefined,
        page: number,
        limit: number,
    ) {
        let filtered = this.items;

        if (room) { /* กรองเงื่อนไขตามห้องที่เลือก */
            filtered = filtered.filter((item) => item.room === room); 
        }
        if (date) {
            filtered = filtered.filter((item) => item.date === date);
        }

        const start = (page - 1) * limit; /* หาตำแหน่งเริ่มต้นของหน้าุ */

        return {
            data: filtered.slice(start, start + limit),  /* ตัดข้อมูลเฉพาะส่วนของหน้านั้น */
            meta: {
                page,
                limit,
                total: filtered.length,
                totalPages: Math.ceil(filtered.length / limit),
            },
        };
    }

    search(keyword: string): Booking[] { 
        const k = keyword.toLowerCase();
        return this.items.filter((item) => item.bookedBy.toLowerCase().includes(k));
    }

    findOne(id: number): Booking { 
        const booking = this.items.find((item) => item.id === id);
        if (!booking) {
            throw new NotFoundException(`ไม่พบการจองห้องประชุมรหัส ${id}`);
        }
        return booking;
    }

    create(input: Omit<Booking, 'id'>): Booking { 
        const booking: Booking = { id: this.nextId++, ...input };
        this.items.push(booking);
        return booking;
    }

    update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking { /* แก้ไขการจอง */
        const booking = this.findOne(id);
        Object.assign(booking, changes);
        return booking;
    }

    remove(id: number): void { 
        const booking = this.findOne(id);
        this.items.splice(this.items.indexOf(booking), 1);
    }
        
}