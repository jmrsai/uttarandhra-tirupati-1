import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TempleService, Seva } from '../services/temple.service';

@Component({
  selector: 'app-seva-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bg-[var(--background-color)] min-h-screen py-12">
      <div class="container mx-auto px-4">
        
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-[var(--primary-color)] mb-4 heading-font">Arjitha Seva Booking</h2>
          <div class="w-24 h-1 bg-[var(--secondary-color)] mx-auto themed-rounded"></div>
          <p class="mt-4 text-stone-600 max-w-2xl mx-auto">Participate in the daily and weekly rituals performed to the Lord. Book your Seva tickets in advance.</p>
        </div>

        @if (step() === 'list') {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in">
            @for (seva of templeService.sevas(); track seva.id) {
              <div class="bg-white themed-rounded-lg shadow-lg overflow-hidden border border-stone-200 flex flex-col group hover:shadow-xl transition-shadow">
                <div class="h-48 overflow-hidden relative">
                  <img [src]="seva.imageUrl" [alt]="seva.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                  <div class="absolute top-2 right-2 bg-black/50 text-white text-xs font-bold px-2 py-1 themed-rounded backdrop-blur-sm">{{ seva.day }}</div>
                </div>
                <div class="p-6 flex-grow flex flex-col">
                  <h3 class="text-xl font-bold text-stone-800 mb-2 heading-font">{{ seva.name }}</h3>
                  <p class="text-sm text-stone-600 flex-grow mb-4">{{ seva.description }}</p>
                  <div class="text-sm text-stone-500 mb-4"><strong>Time:</strong> {{ seva.timing }}</div>
                  <div class="flex justify-between items-center mt-auto">
                    <span class="text-2xl font-bold text-[var(--primary-color)] heading-font">₹{{ seva.price }}</span>
                    <button (click)="selectSeva(seva)" class="bg-[var(--secondary-color)] text-white font-bold px-6 py-2 themed-rounded hover:opacity-90 transition-opacity">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            }
          </div>
        } @else if (step() === 'details') {
          <div class="max-w-2xl mx-auto bg-white p-8 themed-rounded-xl shadow-2xl border-t-4 border-[var(--primary-color)] animate-fade-in-up">
            <div class="flex justify-between items-start mb-6">
              <div>
                <h3 class="text-2xl font-bold heading-font text-stone-800">{{ selectedSeva()?.name }}</h3>
                <p class="text-stone-500">Enter details for the seva booking.</p>
              </div>
              <button (click)="step.set('list')" class="text-sm text-stone-500 hover:text-red-600 font-bold">&larr; Back to list</button>
            </div>
            
            <form (submit)="confirmBooking($event)" class="space-y-4">
              <div>
                <label class="block text-sm font-bold text-stone-700 mb-1">Select Date</label>
                <input type="date" [(ngModel)]="bookingDate" name="bookingDate" [min]="minDate" required class="w-full p-3 border border-stone-300 themed-rounded bg-stone-50 focus:ring-1 focus:ring-[var(--secondary-color)] outline-none">
              </div>
              <div>
                <label class="block text-sm font-bold text-stone-700 mb-1">Devotee Name</label>
                <input [(ngModel)]="devoteeName" name="devoteeName" required class="w-full p-3 border border-stone-300 themed-rounded focus:ring-1 focus:ring-[var(--secondary-color)] outline-none" placeholder="Enter full name">
              </div>
               <div>
                <label class="block text-sm font-bold text-stone-700 mb-1">Mobile Number</label>
                <input [(ngModel)]="mobile" name="mobile" required type="tel" class="w-full p-3 border border-stone-300 themed-rounded focus:ring-1 focus:ring-[var(--secondary-color)] outline-none" placeholder="10-digit mobile number">
              </div>

              <div class="pt-4 mt-4 border-t border-stone-200 flex justify-end items-center gap-4">
                <span class="text-xl font-bold heading-font text-stone-800">Total: ₹{{ selectedSeva()?.price }}</span>
                <button type="submit" [disabled]="loading()" class="bg-[var(--primary-color)] text-white font-bold px-8 py-3 themed-rounded hover:opacity-90 transition-opacity disabled:opacity-50">
                  {{ loading() ? 'Processing...' : 'Proceed to Payment' }}
                </button>
              </div>
            </form>
          </div>
        } @else if (step() === 'confirm') {
           <div class="max-w-2xl mx-auto bg-white p-8 themed-rounded-xl shadow-2xl text-center animate-fade-in">
              <div class="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-10 h-10"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 class="text-2xl font-bold heading-font text-stone-800">Booking Successful!</h3>
              <p class="text-stone-600 mt-2 mb-6">Your booking for {{ selectedSeva()?.name }} is confirmed. A confirmation has been sent to your mobile.</p>
              <div class="bg-stone-50 p-4 themed-rounded border border-stone-200 text-left space-y-2">
                <p><strong>Booking ID:</strong> <span class="font-mono">{{ bookingId() }}</span></p>
                <p><strong>Seva:</strong> {{ selectedSeva()?.name }}</p>
                <p><strong>Date:</strong> {{ bookingDate | date:'fullDate' }}</p>
                <p><strong>Devotee:</strong> {{ devoteeName }}</p>
              </div>
              <button (click)="reset()" class="mt-8 bg-stone-800 text-white font-bold px-6 py-2 themed-rounded hover:bg-stone-700 transition-colors">Book Another Seva</button>
           </div>
        }

      </div>
    </div>
  `
})
export class SevaBookingComponent {
  templeService = inject(TempleService);

  step = signal<'list' | 'details' | 'confirm'>('list');
  selectedSeva = signal<Seva | null>(null);
  loading = signal(false);
  
  minDate = this.templeService.getTodayDate();
  bookingDate = this.templeService.getTodayDate();
  devoteeName = '';
  mobile = '';
  bookingId = signal('');

  selectSeva(seva: Seva) {
    this.selectedSeva.set(seva);
    this.step.set('details');
  }

  async confirmBooking(event: Event) {
    event.preventDefault();
    if (!this.devoteeName || !this.bookingDate || !this.mobile) {
      alert('Please fill all details.');
      return;
    }
    this.loading.set(true);

    // Simulate backend call
    const result = await this.templeService.bookSeva(this.selectedSeva()!, this.bookingDate, { name: this.devoteeName, mobile: this.mobile });
    
    if (result.success && result.bookingId) {
      this.bookingId.set(result.bookingId);
      this.step.set('confirm');
    } else {
      alert('Booking failed. Please try again.');
    }
    this.loading.set(false);
  }

  reset() {
    this.step.set('list');
    this.selectedSeva.set(null);
    this.bookingDate = this.templeService.getTodayDate();
    this.devoteeName = '';
    this.mobile = '';
  }
}
