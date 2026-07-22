import { Component, input, output } from '@angular/core';
import { Booking } from '../../models/booking';

@Component({
  selector: 'app-booking-detail',
  imports: [],
  templateUrl: './booking-detail.html',
  styleUrl: './booking-detail.scss',
})
export class BookingDetail {
  booking = input.required<Booking>();
  back = output<void>();

  reserved = false;

  reserve(): void {
    this.reserved = true;
  }

  goBack(): void {
    this.back.emit();
  }
}