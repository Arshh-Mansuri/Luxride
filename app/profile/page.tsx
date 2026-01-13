"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ProfilePage() {
  const { user } = useUser();
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch current phone number
  useEffect(() => {
    async function fetchUser() {
      if (!user?.id) return;

      try {
        const res = await fetch(`/api/users?clerkId=${user.id}`);
        if (res.ok) {
          const data = await res.json();
          setPhone(data.phone || "");
        }
      } catch (err) {
        console.error("Failed to fetch user:", err);
      } finally {
        setFetching(false);
      }
    }

    fetchUser();
  }, [user?.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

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
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clerkId: user?.id,
          phone: cleanPhone,
        }),
      });

      if (!res.ok) throw new Error("Failed to save");

      setSuccess("Phone number updated successfully!");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <nav className="flex items-center justify-between px-4 py-4 md:px-8 lg:px-12 border-b border-border">
        <Link href="/" className="text-xl md:text-2xl font-bold">
          LUXE<span className="text-primary">RIDE</span>
        </Link>
        <Link href="/">
          <button className="btn btn-ghost text-muted text-sm">
            ← Back to Home
          </button>
        </Link>
      </nav>

      {/* Profile Form */}
      <div className="flex items-center justify-center px-4 py-12">
        <div className="bg-secondary border border-border rounded-xl p-6 md:p-8 w-full max-w-md">
          <h1 className="text-2xl font-bold mb-2">Profile Settings</h1>
          <p className="text-muted mb-6">Update your contact information.</p>

          {/* Email (read-only from Clerk) */}
          <div className="mb-4">
            <label className="block text-sm text-muted mb-2">Email</label>
            <input
              type="email"
              value={user?.primaryEmailAddress?.emailAddress || ""}
              disabled
              className="input opacity-50 cursor-not-allowed"
            />
            <p className="text-xs text-muted mt-1">
              Managed by your sign-in provider
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-muted mb-2">
                Phone Number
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
            {success && <p className="text-green-500 text-sm">{success}</p>}

            <button
              type="submit"
              disabled={loading || !phone}
              className="btn btn-primary w-full"
            >
              {loading ? "Saving..." : "Update Phone Number"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
