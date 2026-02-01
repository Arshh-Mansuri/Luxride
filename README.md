# LUXERIDE

Premium chauffeur service booking platform for Sydney. Book professional drivers with a fleet of sedans, luxury vehicles, SUVs, and vans — all with transparent, distance-based pricing.

## Features

- **Instant Booking** — Enter pickup and drop-off locations with Google Places autocomplete, get a live price quote, and book in seconds
- **Vehicle Selection** — Choose from 4 vehicle classes: Sedan, Luxury Sedan, SUV, and Van
- **Distance-Based Pricing** — Real-time fare calculation using Google Maps Distance Matrix API with full cost breakdown (base fare + per-km rate + GST)
- **Baby Seats & Extras** — Add rear-facing, forward-facing, or booster seats to any booking
- **Scheduled Rides** — Book rides at least 3 hours in advance with date and time selection
- **User Profiles** — Onboarding flow with Australian phone number validation and profile management
- **Authentication** — Secure sign-in/sign-up powered by Clerk

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Auth | Clerk |
| Database | Supabase (PostgreSQL) |
| Maps | Google Maps API / @react-google-maps/api |
| Payments | Stripe |
| Webhooks | Svix |
| Mobile | React Native (Expo) — in progress |

## Project Structure

```
app/
├── page.tsx                  # Landing page
├── dashboard/page.tsx        # Booking flow & vehicle selection
├── profile/page.tsx          # User profile settings
├── onboarding/page.tsx       # Post-signup phone setup
├── sign-in/                  # Clerk sign-in
├── sign-up/                  # Clerk sign-up
└── api/
    ├── distance/route.ts     # Google Maps distance calculation
    └── users/route.ts        # User CRUD via Supabase

components/
└── PlacesInput.tsx           # Google Places autocomplete input

lib/
├── constants.ts              # Vehicle classes, pricing, baby seat config
└── supabase.ts               # Supabase client

MyApp/                        # React Native Expo mobile app (scaffold)
```

## Pricing

| Vehicle | Base Fare | Per Km | Example (20 km) |
|---------|-----------|--------|-----------------|
| Sedan | $20 | $2.50 | $77.00 |
| Luxury Sedan | $35 | $3.50 | $108.35 |
| SUV | $45 | $4.00 | $137.50 |
| Van | $55 | $4.50 | $154.00 |

All prices include 10% GST. Baby seats are $10–$15 each.

## Getting Started

### Prerequisites

- Node.js 18+
- A [Clerk](https://clerk.com) account
- A [Supabase](https://supabase.com) project
- A [Google Cloud](https://console.cloud.google.com) project with Maps JavaScript API, Places API, and Distance Matrix API enabled
- A [Stripe](https://stripe.com) account

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/Arshh-Mansuri/Luxride.git
   cd Luxride
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file with the following variables:
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
   CLERK_SECRET_KEY=
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=

   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
   GOOGLE_MAPS_API_KEY=

   STRIPE_SECRET_KEY=
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## License

This project is private and not licensed for public use.