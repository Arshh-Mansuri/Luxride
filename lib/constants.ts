export const VEHICLE_CLASSES = [
  {
    id: "sedan",
    name: "Sedan",
    description: "Toyota Camry or similar",
    basePrice: 20,
    perKmRate: 2.5,
    image: "/vehicles/sedan.png",
  },
  {
    id: "luxury-sedan",
    name: "Luxury Sedan",
    description: "Mercedes E-Class or similar",
    basePrice: 35,
    perKmRate: 3.5,
    image: "/vehicles/luxury-sedan.png",
  },
  {
    id: "suv",
    name: "SUV",
    description: "BMW X5 or similar",
    basePrice: 45,
    perKmRate: 4.0,
    image: "/vehicles/suv.png",
  },
  {
    id: "van",
    name: "Van",
    description: "Mercedes V-Class or similar",
    basePrice: 55,
    perKmRate: 4.5,
    image: "/vehicles/van.png",
  },
];

export const BABY_SEAT_TYPES = [
  {
    id: "rearfacing",
    name: "RF Child Seat",
    description: "0-4 months",
    fee: 15,
  },
  {
    id: "forwardfacing",
    name: "FF Child Seat",
    description: "4 months - 4 years",
    fee: 15,
  },
  { id: "booster", name: "Booster Seat", description: "4-7 years", fee: 10 },
];

export const PRICING = {
  GST_RATE: 0.1,
};
