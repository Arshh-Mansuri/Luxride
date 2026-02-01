"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import PlacesInput from "@/components/PlacesInput";

interface LocationData {
  address: string;
  placeData?: google.maps.places.PlaceResult;
}

export default function Home() {
  const router = useRouter();
  const [pickup, setPickup] = useState<LocationData>({ address: "" });
  const [dropoff, setDropoff] = useState<LocationData>({ address: "" });

  const handleGetQuote = () => {
    if (!pickup.placeData || !dropoff.placeData) return;

    const pickupLat = pickup.placeData.geometry?.location?.lat();
    const pickupLng = pickup.placeData.geometry?.location?.lng();
    const dropoffLat = dropoff.placeData.geometry?.location?.lat();
    const dropoffLng = dropoff.placeData.geometry?.location?.lng();

    const params = new URLSearchParams({
      pickup: pickup.address,
      dropoff: dropoff.address,
      pickupLat: pickupLat?.toString() || "",
      pickupLng: pickupLng?.toString() || "",
      dropoffLat: dropoffLat?.toString() || "",
      dropoffLng: dropoffLng?.toString() || "",
    });

    router.push(`/dashboard?${params.toString()}`);
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-4 py-4 md:px-8 lg:px-12 border-b border-border">
        <Link href="/" className="text-xl md:text-2xl font-bold">
          LUXE<span className="text-primary">RIDE</span>
        </Link>
        <div className="flex items-center gap-2 md:gap-4">
          <SignedOut>
            <Link href="/sign-in">
              <button className="btn btn-ghost text-muted text-sm md:text-base">
                Login
              </button>
            </Link>
            <Link href="/sign-up">
              <button className="btn btn-primary text-sm md:text-base">
                Sign Up
              </button>
            </Link>
          </SignedOut>
          <SignedIn>
            <UserButton>
              <UserButton.MenuItems>
                <UserButton.Link
                  label="Profile Settings"
                  labelIcon={<span>⚙️</span>}
                  href="/profile"
                />
              </UserButton.MenuItems>
            </UserButton>
          </SignedIn>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-4 md:px-8 lg:px-12 py-12 md:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Hero Text */}
          <div className="text-center lg:text-left">
            <p className="text-primary font-medium mb-4 text-sm md:text-base">
              Sydney&apos;s Premium Chauffeur Service
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 md:mb-6">
              Arrive in Style, Every Time
            </h1>
            <p className="text-muted text-base md:text-lg mb-6 md:mb-8">
              Experience luxury transportation with professional chauffeurs who
              know Sydney inside out. From airport transfers to special events,
              travel with comfort and class.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6">
              <div className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                <span className="text-sm">5+ Years Sydney Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                <span className="text-sm">Secure Stripe Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                <span className="text-sm">Free Cancellation Policy</span>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-secondary border border-border rounded-xl p-5 md:p-6 lg:p-8">
            <h2 className="text-lg md:text-xl font-semibold mb-5 md:mb-6">
              Get an Instant Quote
            </h2>

            <div className="space-y-4">
              <PlacesInput
                label="Pickup Location"
                placeholder="Enter pickup address in Sydney"
                value={pickup.address}
                onChange={(address, placeData) =>
                  setPickup({ address, placeData })
                }
              />

              <PlacesInput
                label="Drop-off Location"
                placeholder="Enter drop-off address in Sydney"
                value={dropoff.address}
                onChange={(address, placeData) =>
                  setDropoff({ address, placeData })
                }
              />

              <button
                onClick={handleGetQuote}
                disabled={!pickup.placeData || !dropoff.placeData}
                className="btn btn-primary w-full mt-2"
              >
                Get Quote
              </button>

              <p className="text-xs text-muted text-center pt-2">
                Sydney metropolitan area • Instant pricing • No hidden fees
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 md:px-8 lg:px-12 py-12 md:py-16 lg:py-24 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 md:mb-4">
            Why Choose LuxeRide?
          </h2>
          <p className="text-muted text-center mb-8 md:mb-12 text-sm md:text-base">
            Premium service, transparent pricing, seamless booking
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            <div className="bg-secondary border border-border rounded-xl p-5 md:p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary text-xl">🚗</span>
              </div>
              <h3 className="font-semibold mb-2">Premium Fleet</h3>
              <p className="text-muted text-sm">
                Luxury sedans, SUVs, and vans — all meticulously maintained for
                your comfort.
              </p>
            </div>

            <div className="bg-secondary border border-border rounded-xl p-5 md:p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary text-xl">💳</span>
              </div>
              <h3 className="font-semibold mb-2">Secure Payments</h3>
              <p className="text-muted text-sm">
                Pay safely with Stripe. Your payment details are encrypted and
                never stored.
              </p>
            </div>

            <div className="bg-secondary border border-border rounded-xl p-5 md:p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary text-xl">⏱️</span>
              </div>
              <h3 className="font-semibold mb-2">Always On Time</h3>
              <p className="text-muted text-sm">
                Our experienced Sydney drivers ensure you arrive punctually,
                every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="px-4 md:px-8 lg:px-12 py-12 md:py-16 lg:py-24 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 md:mb-4">
            How It Works
          </h2>
          <p className="text-muted text-center mb-8 md:mb-12 text-sm md:text-base">
            Book your ride in 3 simple steps
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center">
              <div className="w-10 h-10 bg-primary text-black rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">Get a Quote</h3>
              <p className="text-muted text-sm">
                Enter your pickup and drop-off locations to see instant pricing.
              </p>
            </div>

            <div className="text-center">
              <div className="w-10 h-10 bg-primary text-black rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">Choose Your Ride</h3>
              <p className="text-muted text-sm">
                Select your vehicle, add extras like baby seats, and confirm
                details.
              </p>
            </div>

            <div className="text-center">
              <div className="w-10 h-10 bg-primary text-black rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">Pay & Relax</h3>
              <p className="text-muted text-sm">
                Complete secure payment and we&apos;ll handle the rest. Your
                driver will arrive on time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 md:px-8 lg:px-12 py-12 md:py-16 border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Ride in Style?
          </h2>
          <p className="text-muted mb-6 md:mb-8">
            Join thousands of satisfied customers who trust LuxeRide for their
            premium transportation needs.
          </p>
          <Link href="/sign-up">
            <button className="btn btn-primary text-base md:text-lg px-8">
              Book Your First Ride
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 md:px-8 lg:px-12 py-6 md:py-8 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xl font-bold">
            LUXE<span className="text-primary">RIDE</span>
          </div>
          <p className="text-sm text-muted">
            © 2025 LuxeRide. Sydney&apos;s Premium Chauffeur Service.
          </p>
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
