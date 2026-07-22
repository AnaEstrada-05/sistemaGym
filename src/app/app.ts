import { Component, signal } from '@angular/core';
import { BookingList } from './components/booking-list/booking-list';
import { BookingDetail } from './components/booking-detail/booking-detail';
import { Booking } from './models/booking';

@Component({
  selector: 'app-root',
  imports: [BookingList, BookingDetail],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  selectedBooking = signal<Booking | null>(null);

  onBookingSelected(booking: Booking): void {
    this.selectedBooking.set(booking);
  }

  onBackToList(): void {
    this.selectedBooking.set(null);
  }
}