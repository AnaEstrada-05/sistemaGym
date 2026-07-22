import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookingDetail } from './booking-detail';
import { Booking } from '../../models/booking';

describe('BookingDetail', () => {
  let component: BookingDetail;
  let fixture: ComponentFixture<BookingDetail>;

  const mockBooking: Booking = {
    id: 1,
    className: 'Yoga',
    instructor: 'Laura Gómez',
    schedule: 'Lunes 18:00',
    availableSpots: 10,
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(BookingDetail);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('booking', mockBooking);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});