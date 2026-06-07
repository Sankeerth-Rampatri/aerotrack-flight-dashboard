# Aerotrack – Flight Tracking & Operations Dashboard

## Overview

Aerotrack is a responsive Flight Tracking and Operations Dashboard built using Angular and Leaflet Maps. The application enables aviation operations teams to monitor flights, visualize routes, and access operational information through an intuitive dashboard interface.

## Features

### Interactive Flight Map

* Leaflet map integration
* 20 mock flight markers
* Flight information popups
* Real-time flight visualization

### Flight Route Visualization

* Route highlighting on flight selection
* Polyline rendering between origin and destination
* Automatic map centering

### Flight Details Panel

* Flight Number
* Callsign
* Aircraft Type
* Origin and Destination
* Flight Status
* Estimated Departure Time
* Estimated Arrival Time

### Operations Dashboard

* Total Flights KPI
* Active Flights KPI
* Delayed Flights KPI
* Arrived Flights KPI

### Search & Filters

* Search by Callsign
* Filter by Status
* Filter by Origin Airport
* Filter by Destination Airport

### Responsive Design

* Desktop optimized layout
* Tablet responsive layout
* Accessibility-focused design

## Tech Stack

* Angular 18
* TypeScript
* RxJS
* Reactive Forms
* Angular Routing
* Bootstrap 5
* Leaflet Maps

## Installation

1. Clone the repository

git clone [repository-url]

2. Install dependencies

npm install

3. Run development server

ng serve

4. Open browser

http://localhost:4200

## Project Structure

src/
├── components/
├── pages/
├── services/
├── models/
├── data/
└── assets/

## Assumptions

* All flight information is generated using mock JSON data.
* No backend API integration is included.
* Flight locations are simulated for demonstration purposes.

## Future Improvements

* Live API integration
* Flight playback animation
* Weather overlays
* Marker clustering
* Dark mode
* Unit testing

## Author

Sankeerth Rampatri
