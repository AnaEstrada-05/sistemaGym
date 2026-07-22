import { Component, OnInit, inject, signal, output } from '@angular/core';
import { BookingService } from '../../services/booking';
import { Booking } from '../../models/booking';

@Component({
  selector: 'app-booking-list',
  imports: [],
  templateUrl: './booking-list.html',
  styleUrl: './booking-list.scss',
})
export class BookingList implements OnInit {
  private bookingService = inject(BookingService);

  bookingSelected = output<Booking>();

  bookings = signal<Booking[]>([]);
  loading = signal(true);
  error = signal(false);

  ngOnInit(): void {
    this.bookingService.getBookings().subscribe({
      next: (data) => {
        this.bookings.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  selectBooking(booking: Booking): void {
    this.bookingSelected.emit(booking);
  }
}