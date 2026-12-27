import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DaterangeService {

  // Common Date Formatter (yyyy-MM-dd)
  formatDate(date: Date): string {

    return date.getFullYear() + '-' +
      String(date.getMonth() + 1).padStart(2, '0') + '-' +
      String(date.getDate()).padStart(2, '0');

  }

  // Common Date Method with Leap Year Handling
  getDate(year: number = 0): string {

    let date = new Date();

    // Store original month
    let originalMonth = date.getMonth();

    // Calculate past or future year
    date.setFullYear(date.getFullYear() + year);

    // Handle Leap Year Date Overflow
    if (date.getMonth() !== originalMonth) {

      date.setDate(0);

    }

    return this.formatDate(date);

  }

  // Common Date Range Method
  getDateRange(minYear: number, maxYear: number = 0) {

    return {
      min: this.getDate(minYear),
      max: this.getDate(maxYear)
    };

  }

}