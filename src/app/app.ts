import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { BookingList } from './components/booking-list/booking-list';
import { BookingDetail } from './components/booking-detail/booking-detail';
import { Booking } from './models/booking';

@Component({
  selector: 'app-root',
  imports: [BookingList, BookingDetail],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnDestroy {
  selectedBooking = signal<Booking | null>(null);

  heroImages = [
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80',
  ];
  currentSlide = signal(0);
  private intervalId?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.currentSlide.set((this.currentSlide() + 1) % this.heroImages.length);
    }, 4000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  goToSlide(index: number): void {
    this.currentSlide.set(index);
  }

  onBookingSelected(booking: Booking): void {
    this.selectedBooking.set(booking);
  }

  onBackToList(): void {
    this.selectedBooking.set(null);
  }
}