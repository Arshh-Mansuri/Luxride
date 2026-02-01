"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { VEHICLE_CLASSES, BABY_SEAT_TYPES, PRICING } from "@/lib/constants";

export default function Dashboard() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Get addresses from URL
  const pickup = searchParams.get("pickup") || "";
  const dropoff = searchParams.get("dropoff") || "";
  const pickupLat = searchParams.get("pickupLat");
  const pickupLng = searchParams.get("pickupLng");
  const dropoffLat = searchParams.get("dropoffLat");
  const dropoffLng = searchParams.get("dropoffLng");

  // Check if we have booking params
  const hasBookingParams = pickup && dropoff;

  // Form state
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [babySeats, setBabySeats] = useState<Record<string, number>>({});
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [timeError, setTimeError] = useState("");

  // Distance
  const [distanceKm, setDistanceKm] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(true);

  // Checkout loading
  const [loadingVehicle, setLoadingVehicle] = useState<string | null>(null);

  // Calculate distance on load
  useEffect(() => {
    const calculateDistance = async () => {
      if (!pickupLat || !pickupLng || !dropoffLat || !dropoffLng) {
        setIsCalculating(false);
        return;
      }

      try {
        const res = await fetch(
          `/api/distance?originLat=${pickupLat}&originLng=${pickupLng}&destLat=${dropoffLat}&destLng=${dropoffLng}`
        );
        const data = await res.json();
        if (data.distanceKm) {
          setDistanceKm(data.distanceKm);
        }
      } catch (error) {
        console.error("Failed to calculate distance:", error);
      } finally {
        setIsCalculating(false);
      }
    };

    if (hasBookingParams) {
      calculateDistance();
    } else {
      setIsCalculating(false);
    }
  }, [pickupLat, pickupLng, dropoffLat, dropoffLng, hasBookingParams]);

  // Validate booking time whenever date or time changes
  useEffect(() => {
    if (!scheduledDate || !scheduledTime) {
      setTimeError("");
      return;
    }

    const bookingDateTime = new Date(`${scheduledDate}T${scheduledTime}`);
    const now = new Date();
    const minBookingTime = new Date(now.getTime() + 3 * 60 * 60 * 1000);

    if (bookingDateTime < minBookingTime) {
      setTimeError("Booking must be at least 3 hours from now");
    } else {
      setTimeError("");
    }
  }, [scheduledDate, scheduledTime]);

  // Calculate price for a vehicle
  const calculatePrice = (vehicleId: string) => {
    if (!distanceKm) return null;

    const vehicle = VEHICLE_CLASSES.find((v) => v.id === vehicleId)!;
    const basePrice = vehicle.basePrice;
    const distancePrice = distanceKm * vehicle.perKmRate;

    const babySeatsPrice = Object.entries(babySeats).reduce(
      (total, [seatId, qty]) => {
        const seat = BABY_SEAT_TYPES.find((s) => s.id === seatId);
        return total + (seat?.fee || 0) * qty;
      },
      0
    );

    const subtotal = basePrice + distancePrice + babySeatsPrice;
    const gst = subtotal * PRICING.GST_RATE;
    const total = subtotal + gst;

    return { basePrice, distancePrice, babySeatsPrice, subtotal, gst, total };
  };

  const handleBabySeatChange = (seatId: string, delta: number) => {
    setBabySeats((prev) => {
      const current = prev[seatId] || 0;
      const newValue = Math.max(0, Math.min(3, current + delta));
      if (newValue === 0) {
        const { [seatId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [seatId]: newValue };
    });
  };

  const handleSelectVehicle = async (vehicleId: string) => {
    if (!scheduledDate || !scheduledTime) {
      alert("Please select a date and time");
      return;
    }

    if (timeError) {
      alert(timeError);
      return;
    }

    setLoadingVehicle(vehicleId);

    try {
      const price = calculatePrice(vehicleId);
      const vehicle = VEHICLE_CLASSES.find((v) => v.id === vehicleId)!;

      const res = await fetch("/api/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pickup,
          dropoff,
          pickupLat,
          pickupLng,
          dropoffLat,
          dropoffLng,
          distanceKm,
          vehicleId,
          vehicleName: vehicle.name,
          babySeats,
          specialInstructions,
          scheduledDate,
          scheduledTime,
          totalPrice: price?.total,
        }),
      });

      const { url } = await res.json();
      window.location.href = url;
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Failed to create checkout. Please try again.");
    } finally {
      setLoadingVehicle(null);
    }
  };

  const isFormComplete =
    scheduledDate && scheduledTime && distanceKm && !timeError;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border px-4 py-4 md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-4">
            {hasBookingParams && (
              <button
                onClick={() => router.push("/")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-primary/10"
              >
                ←
              </button>
            )}
            <Link href="/" className="text-xl font-bold">
              LUXE<span className="text-primary">RIDE</span>
            </Link>
          </div>
          <UserButton>
            <UserButton.MenuItems>
              <UserButton.Link
                label="Profile Settings"
                labelIcon={<span>⚙️</span>}
                href="/profile"
              />
            </UserButton.MenuItems>
          </UserButton>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 md:px-8">
        {hasBookingParams ? (
          <>
            <h1 className="mb-8 text-2xl font-bold md:text-3xl">
              Complete Your Booking
            </h1>

            {/* Route Summary */}
            <section className="mb-8 rounded-xl border border-border bg-secondary p-6">
              <h2 className="mb-4 text-lg font-semibold">Your Trip</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-3 w-3 rounded-full bg-green-500"></div>
                  <div>
                    <p className="text-sm text-muted">Pickup</p>
                    <p className="font-medium">{pickup}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-3 w-3 rounded-full bg-red-500"></div>
                  <div>
                    <p className="text-sm text-muted">Drop-off</p>
                    <p className="font-medium">{dropoff}</p>
                  </div>
                </div>
                {isCalculating ? (
                  <p className="text-muted">Calculating distance...</p>
                ) : distanceKm ? (
                  <p className="text-muted">
                    Estimated distance:{" "}
                    <span className="font-medium text-foreground">
                      {distanceKm.toFixed(1)} km
                    </span>
                  </p>
                ) : (
                  <p className="text-red-400">Could not calculate distance</p>
                )}
              </div>
            </section>

            {/* Date & Time */}
            <section className="mb-8">
              <h2 className="mb-4 text-lg font-semibold">Schedule Pickup</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-muted">Date</label>
                  <input
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-muted">Time</label>
                  <input
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="input w-full"
                  />
                </div>
              </div>
              {timeError && (
                <p className="mt-2 text-sm text-red-400">{timeError}</p>
              )}
            </section>

            {/* Baby Seats */}
            <section className="mb-8">
              <h2 className="mb-4 text-lg font-semibold">
                Baby Seats{" "}
                <span className="font-normal text-muted">(optional)</span>
              </h2>
              <div className="space-y-3">
                {BABY_SEAT_TYPES.map((seat) => (
                  <div
                    key={seat.id}
                    className="flex items-center justify-between rounded-xl border border-border bg-secondary p-4"
                  >
                    <div>
                      <h3 className="font-medium">{seat.name}</h3>
                      <p className="text-sm text-muted">
                        {seat.description} • +${seat.fee}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleBabySeatChange(seat.id, -1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-primary/10"
                      >
                        −
                      </button>
                      <span className="w-4 text-center">
                        {babySeats[seat.id] || 0}
                      </span>
                      <button
                        onClick={() => handleBabySeatChange(seat.id, 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-primary/10"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Special Instructions */}
            <section className="mb-8">
              <h2 className="mb-4 text-lg font-semibold">
                Special Instructions{" "}
                <span className="font-normal text-muted">(optional)</span>
              </h2>
              <textarea
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="Return trip, flight number, wait time, extra stops, luggage needs..."
                rows={3}
                className="input w-full resize-none"
              />
            </section>

            {/* Vehicle Selection */}
            {isFormComplete ? (
              <section>
                <h2 className="mb-4 text-lg font-semibold">
                  Select Vehicle & Pay
                </h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {VEHICLE_CLASSES.map((vehicle) => {
                    const price = calculatePrice(vehicle.id);
                    return (
                      <button
                        key={vehicle.id}
                        onClick={() => handleSelectVehicle(vehicle.id)}
                        disabled={loadingVehicle !== null}
                        className="rounded-xl border border-border bg-secondary p-4 text-left transition-all hover:border-primary hover:bg-primary/5 disabled:opacity-50"
                      >
                        <div className="mb-3 h-24 w-full overflow-hidden rounded-lg bg-background">
                          <img
                            src={`/vehicles/${vehicle.id}.png`}
                            alt={vehicle.name}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <h3 className="text-lg font-semibold">
                          {vehicle.name}
                        </h3>
                        <p className="mb-3 text-sm text-muted">
                          {vehicle.description}
                        </p>
                        {price && (
                          <p className="text-2xl font-bold text-primary">
                            ${price.total.toFixed(2)}
                          </p>
                        )}
                        <p className="text-xs text-muted">incl. GST</p>
                        {loadingVehicle === vehicle.id && (
                          <p className="mt-2 text-sm text-primary">
                            Redirecting...
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            ) : (
              <section className="rounded-xl border border-dashed border-border p-8 text-center">
                <p className="text-muted">
                  {timeError
                    ? "Please select a valid date and time (at least 3 hours from now)"
                    : "Select date and time to see vehicle pricing"}
                </p>
              </section>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold mb-4">Welcome to LuxeRide</h1>
            <p className="text-muted mb-8">Ready to book your next ride?</p>
            <Link href="/">
              <button className="btn btn-primary px-8 py-3">Book a Ride</button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
