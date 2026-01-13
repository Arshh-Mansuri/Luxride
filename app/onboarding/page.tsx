"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const { user } = useUser();
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Basic Australian phone validation
    const cleanPhone = phone.replace(/\s/g, "");
    const phoneRegex = /^(\+61|0)[2-9]\d{8}$/;

    if (!phoneRegex.test(cleanPhone)) {
      setError("Please enter a valid Australian phone number");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clerkId: user?.id,
          email: user?.primaryEmailAddress?.emailAddress,
          phone: cleanPhone,
        }),
      });

      if (!res.ok) throw new Error("Failed to save");

      router.push("/");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-secondary border border-border rounded-xl p-6 md:p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-2">Complete Your Profile</h1>
        <p className="text-muted mb-6">
          Add your phone number so drivers can contact you.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-muted mb-2">
              Phone Number 🇦🇺
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0412 345 678"
              className="input"
              required
            />
            <p className="text-xs text-muted mt-1">
              Australian mobile numbers only
            </p>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading || !phone}
            className="btn btn-primary w-full"
          >
            {loading ? "Saving..." : "Continue"}
          </button>
        </form>
      </div>
    </div>
  );
}
