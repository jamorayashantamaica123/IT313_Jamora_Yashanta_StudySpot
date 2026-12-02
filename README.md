# StudySpot: A Campus Study-Space Finder & Booking App

## Project Overview

StudySpot is a mobile application that helps students find available campus study spaces, check occupancy information, view amenities, and book available time slots.

The application uses React Native, Expo, TypeScript, and React Navigation.

## Main Features

1. Student Login
   - Enter full name and section.
   - Validate required fields.

2. Explore Study Spaces
   - View available study spaces.
   - Search by space name, building, or floor.
   - Filter by All, Quiet, Group, Open now, and Favorites.
   - View occupancy percentages and status.
   - Refresh the study-space list.

3. Study-Space Details
   - View building and floor information.
   - View space type and seating capacity.
   - View amenities and descriptions.
   - Check available and booked time slots.
   - Add or remove favorites.

4. Booking
   - Select an available time slot.
   - Select group size.
   - Enter the purpose of the booking.
   - Validate booking information.
   - Confirm a reservation.

5. My Bookings
   - View confirmed bookings.
   - Cancel bookings.
   - View an empty state when there are no bookings.

6. Profile
   - View student information.
   - View booking and favorite counts.
   - Enable or disable booking reminders.
   - Log out.

## Navigation Structure

The application uses a native stack navigator and a bottom tab navigator.

Root Stack:
- Login
- Main
- SpaceDetails
- Booking

Main Bottom Tabs:
- Explore
- Bookings
- Profile

## Route Parameters

The SpaceDetails screen receives:

- spaceId: string

The Booking screen receives:

- spaceId: string

These parameters identify the selected study space.

## Innovations

### Best Match

The application recommends an available Quiet study space with the lowest occupancy percentage. If no Quiet space is available, it selects the available space with the lowest occupancy.

### Favorites Filter

Students can mark study spaces as favorites and use the Favorites filter to view only their saved spaces.

### Responsive Layout

The Explore screen displays one column on narrow screens and two columns on wider screens.

## Data Management

The application uses sample study-space data stored locally in:

src/data/spaces.ts

Student information, favorites, and bookings are managed through shared state in App.tsx.

The application does not require a backend server or database for this activity.

## Installation and Running

Install the required packages:

```bash
npm install