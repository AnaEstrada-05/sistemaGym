import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Booking } from '../models/booking';

const MOCK_BOOKINGS: Booking[] = [
  { id: 1, className: 'Yoga', instructor: 'Laura Gómez', schedule: 'Lunes 18:00', availableSpots: 10 },
  { id: 2, className: 'Crossfit', instructor: 'Martín Díaz', schedule: 'Martes 19:00', availableSpots: 5 },
  { id: 3, className: 'Spinning', instructor: 'Carla Ruiz', schedule: 'Miércoles 20:00', availableSpots: 0 },
];

@Injectable({ providedIn: 'root' })
export class BookingService {

  getBookings(): Observable<Booking[]> {
    return of(MOCK_BOOKINGS).pipe(delay(800));
  }
}