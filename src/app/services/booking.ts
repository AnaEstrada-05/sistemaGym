import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';
import { Booking } from '../models/booking';

const MOCK_BOOKINGS: Booking[] = [
  {
    id: 1,
    className: 'Yoga',
    instructor: 'Laura Gómez',
    schedule: 'Lunes 18:00',
    availableSpots: 10,
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80',
  },
  {
    id: 2,
    className: 'Crossfit',
    instructor: 'Martín Díaz',
    schedule: 'Martes 19:00',
    availableSpots: 5,
    imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80',
  },
  {
    id: 3,
    className: 'Spinning',
    instructor: 'Carla Ruiz',
    schedule: 'Miércoles 20:00',
    availableSpots: 0,
    imageUrl: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&q=80',
  },
];

@Injectable({ providedIn: 'root' })
export class BookingService {

  getBookings(): Observable<Booking[]> {
    return of(MOCK_BOOKINGS).pipe(delay(800));
  }

  getBookingsWithError(): Observable<Booking[]> {
    return throwError(() => new Error('No se pudieron cargar las reservas')).pipe(delay(800));
  }

}