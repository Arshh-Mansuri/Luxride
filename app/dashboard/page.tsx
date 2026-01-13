"use client";

import { useState } from "react";
import Link from "next/link";
import PlacesInput from "@/components/PlacesInput";
// TypeScript interface for location data
interface LocationData {
  address: string;
  placeData?: google.maps.places.PlaceResult;
}

export default function Home() {
  // State now stores both address string and place data (contains lat/lng)
  const [pickup, setPickup] = useState<LocationData>({ address: "" });
  const [dropoff, setDropoff] = useState<LocationData>({ address: "" });

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-4 py-4 md:px-8 lg:px-12 border-b border-border">
        <Link href="/" className="text-xl md:text-2xl font-bold">
          LUXE<span className="text-primary">RIDE</span>
        </Link>
        <div className="flex items-center gap-2 md:gap-4">
          <Link href="/login">
            <button className="btn btn-ghost text-muted text-sm md:text-base">
              Login
            </button>
          </Link>
          <Link href="/register">
            <button className="btn btn-primary text-sm md:text-base">
              Sign Up
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-4 md:px-8 lg:px-12 py-12 md:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Hero Text */}
          <div className="text-center lg:text-left">
            <p className="text-primary font-medium mb-4 text-sm md:text-base">
              {/* Tagline */}
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 md:mb-6">
              {/* Main Headline */}
            </h1>
            <p className="text-muted text-base md:text-lg mb-6 md:mb-8">
              {/* Description */}
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6">
              <div className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                <span className="text-sm">{/* Badge 1 */}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                <span className="text-sm">{/* Badge 2 */}</span>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-secondary border border-border rounded-xl p-5 md:p-6 lg:p-8">
            <h2 className="text-lg md:text-xl font-semibold mb-5 md:mb-6">
              {/* Form Title */}
            </h2>

            <div className="space-y-4">
              {/* Pickup - Google Places Autocomplete */}
              <PlacesInput
                label="Pickup Location"
                placeholder="Enter pickup address in Sydney"
                value={pickup.address}
                onChange={(address, placeData) =>
                  setPickup({ address, placeData })
                }
              />

              {/* Dropoff - Google Places Autocomplete */}
              <PlacesInput
                label="Drop-off Location"
                placeholder="Enter drop-off address in Sydney"
                value={dropoff.address}
                onChange={(address, placeData) =>
                  setDropoff({ address, placeData })
                }
              />

              {/* Button only enabled when both places selected from dropdown */}
              <button
                disabled={!pickup.placeData || !dropoff.placeData}
                className="btn btn-primary w-full mt-2"
              >
                Get Quote
              </button>

              <p className="text-xs text-muted text-center pt-2">
                {/* Note */}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 md:px-8 lg:px-12 py-12 md:py-16 lg:py-24 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 md:mb-4">
            {/* Section Title */}
          </h2>
          <p className="text-muted text-center mb-8 md:mb-12 text-sm md:text-base">
            {/* Section Subtitle */}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            {/* Feature 1 */}
            <div className="bg-secondary border border-border rounded-xl p-5 md:p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary text-xl">🚗</span>
              </div>
              <h3 className="font-semibold mb-2">{/* Feature Title */}</h3>
              <p className="text-muted text-sm">{/* Feature Description */}</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-secondary border border-border rounded-xl p-5 md:p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary text-xl">💳</span>
              </div>
              <h3 className="font-semibold mb-2">{/* Feature Title */}</h3>
              <p className="text-muted text-sm">{/* Feature Description */}</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-secondary border border-border rounded-xl p-5 md:p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary text-xl">⏱️</span>
              </div>
              <h3 className="font-semibold mb-2">{/* Feature Title */}</h3>
              <p className="text-muted text-sm">{/* Feature Description */}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 md:px-8 lg:px-12 py-12 md:py-16 border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {/* CTA Title */}
          </h2>
          <p className="text-muted mb-6 md:mb-8">{/* CTA Description */}</p>
          <Link href="/register">
            <button className="btn btn-primary text-base md:text-lg px-8">
              {/* CTA Button Text */}
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 md:px-8 lg:px-12 py-6 md:py-8 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xl font-bold">
            Skyline<span className="text-primary">Limos</span>
          </div>
          <p className="text-sm text-muted">{/* Copyright */}</p>
          <div className="flex gap-4">
            <button className="btn btn-ghost text-sm text-muted py-2 px-3">
              Terms
            </button>
            <button className="btn btn-ghost text-sm text-muted py-2 px-3">
              Privacy
            </button>
            <button className="btn btn-ghost text-sm text-muted py-2 px-3">
              Contact
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
