
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TripCardComponent } from '../trip-card/trip-card';

import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data';

import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, FormsModule, TripCardComponent],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
  providers: [TripDataService]
})
export class TripListingComponent implements OnInit {
  trips: Trip[] = [];
  filteredTrips: Trip[] = [];
  destinations: string[] = [];

  selectedDestination: string = '';
  priceSortOrder: string = 'default';

  minPrice: number | null = null;
  maxPrice: number | null = null;

  message: string = '';

  constructor(
    private tripDataService: TripDataService,
    private router: Router,
    private authenticationService: AuthenticationService,
    private changeDetectorRef: ChangeDetectorRef
  ) {
    console.log('trip-listing constructor');
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  private getStuff(): void {
    this.tripDataService.getTrips().subscribe({
      next: (value: Trip[]) => {
        this.trips = value;
        this.filteredTrips = [...value];
        this.destinations = this.tripDataService.getDestinations();

        if (value.length > 0) {
          this.message = 'There are ' + value.length + ' trips available.';
        } else {
          this.message = 'There were no trips retrieved from the database.';
        }

        this.changeDetectorRef.detectChanges();
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      }
    });
  }

  public searchByDestination(): void {
    this.updateFilteredTrips();
  }

  public filterByPrice(): void {
    this.updateFilteredTrips();
  }

  public sortByPrice(): void {
    this.updateFilteredTrips();
  }

  private updateFilteredTrips(): void {
    let baseTrips = this.selectedDestination.trim() === ''
      ? [...this.trips]
      : this.tripDataService.findTripsByDestination(
          this.selectedDestination
        );

    if (this.minPrice !== null) {
      baseTrips = baseTrips.filter(
        trip => this.getTripPrice(trip) >= this.minPrice!
      );
    }

    if (this.maxPrice !== null) {
      baseTrips = baseTrips.filter(
        trip => this.getTripPrice(trip) <= this.maxPrice!
      );
    }

    this.filteredTrips = this.applySorting(baseTrips);

    if (
      this.minPrice !== null &&
      this.maxPrice !== null &&
      this.minPrice > this.maxPrice
    ) {
      this.message = 'Minimum price cannot be greater than maximum price.';
      this.filteredTrips = [];
      return;
    }

    this.message = 'Found ' + this.filteredTrips.length +
      ' matching trips.';
  }

  private applySorting(trips: Trip[]): Trip[] {
    if (this.priceSortOrder === 'lowToHigh') {
      return this.mergeSortTripsByPrice(trips, true);
    }

    if (this.priceSortOrder === 'highToLow') {
      return this.mergeSortTripsByPrice(trips, false);
    }

    return [...trips];
  }

  private mergeSortTripsByPrice(
    trips: Trip[],
    ascending: boolean
  ): Trip[] {
    if (trips.length <= 1) {
      return [...trips];
    }

    const middle = Math.floor(trips.length / 2);

    const left = this.mergeSortTripsByPrice(
      trips.slice(0, middle),
      ascending
    );

    const right = this.mergeSortTripsByPrice(
      trips.slice(middle),
      ascending
    );

    return this.mergeTripsByPrice(left, right, ascending);
  }

  private mergeTripsByPrice(
    left: Trip[],
    right: Trip[],
    ascending: boolean
  ): Trip[] {
    const result: Trip[] = [];

    let leftIndex = 0;
    let rightIndex = 0;

    while (
      leftIndex < left.length &&
      rightIndex < right.length
    ) {
      const leftPrice = this.getTripPrice(left[leftIndex]);
      const rightPrice = this.getTripPrice(right[rightIndex]);

      const shouldTakeLeft = ascending
        ? leftPrice <= rightPrice
        : leftPrice >= rightPrice;

      if (shouldTakeLeft) {
        result.push(left[leftIndex]);
        leftIndex++;
      } else {
        result.push(right[rightIndex]);
        rightIndex++;
      }
    }

    return result.concat(
      left.slice(leftIndex),
      right.slice(rightIndex)
    );
  }

  private getTripPrice(trip: Trip): number {
    const price = Number.parseFloat(trip.perPerson);

    return Number.isFinite(price) ? price : 0;
  }

  public clearSearch(): void {
    this.selectedDestination = '';
    this.minPrice = null;
    this.maxPrice = null;

    this.updateFilteredTrips();
  }

  ngOnInit(): void {
    this.getStuff();
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
}
