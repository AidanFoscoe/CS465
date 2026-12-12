import { Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { BROWSER_STORAGE } from '../storage';
import { Trip } from '../models/trip';

@Injectable({
    providedIn: 'root'
})
export class TripDataService {

    private tripsByDestination = new Map<string, Trip[]>();
    private allTrips: Trip[] = [];

    constructor(
        private http: HttpClient,
        @Inject(BROWSER_STORAGE) private storage: Storage
    ) {}

    url = 'http://localhost:3000/api/trips';
    baseUrl = 'http://localhost:3000/api';

    /**
     * Retrieves trips from the API and builds
     * the destination hash map.
     */
    getTrips(): Observable<Trip[]> {
        return this.http.get<Trip[]>(this.url).pipe(
            tap((trips: Trip[]) => {
                this.buildDestinationIndex(trips);
            })
        );
    }

    /**
     * Builds a hash map using the resort field
     * as the destination key.
     *
     * Multiple trips can share one destination.
     */
    private buildDestinationIndex(trips: Trip[]): void {

        this.allTrips = trips ?? [];
        this.tripsByDestination.clear();

        for (const trip of this.allTrips) {

            const destination = this.normalizeDestination(trip.resort);

            if (!destination) {
                continue;
            }

            const destinationTrips =
                this.tripsByDestination.get(destination) ?? [];

            destinationTrips.push(trip);

            this.tripsByDestination.set(
                destination,
                destinationTrips
            );
        }
    }

    /**
     * Retrieves trips using the destination hash map.
     * Average lookup time is O(1), excluding the
     * time needed to return the matching trip records.
     */
    findTripsByDestination(destination: string): Trip[] {

        const key = this.normalizeDestination(destination);

        if (!key) {
            return [...this.allTrips];
        }

        return [...(this.tripsByDestination.get(key) ?? [])];
    }

    /**
     * Returns the available destination keys.
     */
    getDestinations(): string[] {
        return Array.from(this.tripsByDestination.keys()).sort();
    }

    /**
     * Normalizes destination names so searches
     * ignore capitalization and extra spaces.
     */
    private normalizeDestination(destination: string): string {
        return (destination ?? '').trim().toLowerCase();
    }

    addTrip(formData: Trip): Observable<Trip> {
        return this.http.post<Trip>(this.url, formData);
    }

    getTrip(tripCode: string): Observable<Trip[]> {
        return this.http.get<Trip[]>(this.url + '/' + tripCode);
    }

    updateTrip(formData: Trip): Observable<Trip> {
        return this.http.put<Trip>(
            this.url + '/' + formData.code,
            formData
        );
    }

    // Call to our /login endpoint, returns JWT
    login(user: User, passwd: string): Observable<AuthResponse> {
        return this.handleAuthAPICall('login', user, passwd);
    }

    // Call to our /register endpoint, creates user and returns JWT
    register(user: User, passwd: string): Observable<AuthResponse> {
        return this.handleAuthAPICall('register', user, passwd);
    }

    // Helper method to process both login and register methods
    handleAuthAPICall(
        endpoint: string,
        user: User,
        passwd: string
    ): Observable<AuthResponse> {

        const formData = {
            name: user.name,
            email: user.email,
            password: passwd
        };

        return this.http.post<AuthResponse>(
            this.baseUrl + '/' + endpoint,
            formData
        );
    }
}