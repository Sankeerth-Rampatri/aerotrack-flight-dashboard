import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, effect, inject } from '@angular/core';
import * as L from 'leaflet';
import { FlightService } from '../../services/flight.service';
import { Flight } from '../../models/flight.model';

@Component({
  selector: 'app-flight-map',
  standalone: true,
  template: `<div #host class="flight-map-host"></div>`,
})
export class FlightMapComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) host!: ElementRef<HTMLDivElement>;
  private svc = inject(FlightService);
  private map?: L.Map;
  private flightLayer?: L.LayerGroup;
  private routeLayer?: L.LayerGroup;

  constructor() {
    effect(() => {
      this.svc.filtered();
      this.svc.selectedId();
      this.draw();
    });
  }

  ngAfterViewInit(): void {
    this.map = L.map(this.host.nativeElement, {
      center: [20, 0], zoom: 2, minZoom: 2, worldCopyJump: true, zoomControl: true,
    });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap, © CARTO', subdomains: 'abcd', maxZoom: 19,
    }).addTo(this.map);
    this.flightLayer = L.layerGroup().addTo(this.map);
    this.routeLayer = L.layerGroup().addTo(this.map);
    setTimeout(() => this.map?.invalidateSize(), 50);
    this.draw();
  }

  ngOnDestroy(): void { this.map?.remove(); }

  private planeIcon(color: string, rotation: number) {
    const html = `<div class="plane-marker" style="transform:rotate(${rotation}deg)">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="${color}"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>
    </div>`;
    return L.divIcon({ html, className: '', iconSize: [22, 22], iconAnchor: [11, 11] });
  }

  private colorFor(f: Flight): string {
    switch (f.status) {
      case 'Active': return '#16a34a';
      case 'Delayed': return '#d97706';
      case 'Arrived': return '#3b82f6';
      case 'Cancelled': return '#dc2626';
      default: return '#64748b';
    }
  }

  private draw() {
    if (!this.map || !this.flightLayer || !this.routeLayer) return;
    this.flightLayer.clearLayers();
    this.routeLayer.clearLayers();
    const selectedId = this.svc.selectedId();
    const flights = this.svc.filtered();

    flights.forEach((f) => {
      const isSel = f.id === selectedId;
      const color = this.colorFor(f);
      const marker = L.marker([f.currentPosition.lat, f.currentPosition.lng], {
        icon: this.planeIcon(color, f.heading), title: `${f.flightNumber} ${f.callsign}`,
      });
      marker.on('click', () => this.svc.select(f.id));
      marker.bindTooltip(`<strong>${f.flightNumber}</strong> · ${f.origin.code} → ${f.destination.code}`, { direction: 'top' });
      marker.addTo(this.flightLayer!);

      if (isSel) {
        L.polyline([[f.origin.lat, f.origin.lng], [f.currentPosition.lat, f.currentPosition.lng]], { color, weight: 2.5, opacity: 0.9 }).addTo(this.routeLayer!);
        L.polyline([[f.currentPosition.lat, f.currentPosition.lng], [f.destination.lat, f.destination.lng]], { color, weight: 2, opacity: 0.6, dashArray: '6 6' }).addTo(this.routeLayer!);
        L.circleMarker([f.origin.lat, f.origin.lng], { radius: 4, color, fillColor: '#fff', fillOpacity: 1 }).addTo(this.routeLayer!);
        L.circleMarker([f.destination.lat, f.destination.lng], { radius: 4, color, fillColor: '#fff', fillOpacity: 1 }).addTo(this.routeLayer!);
        this.map!.flyTo([f.currentPosition.lat, f.currentPosition.lng], 4, { duration: 0.8 });
      }
    });
  }
}
