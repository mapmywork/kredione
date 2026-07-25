import { 
  Plane, 
  CarTaxiFront, 
  Hotel, 
  Bus, 
  Palmtree, 
  Landmark, 
  Globe, 
  ShieldCheck 
} from 'lucide-react';

export const businessInfo = {
  name: "KrideOne",
  phone: "+91 XXXXXXXXXX",
  email: "info@krideone.in",
  address: "Khachrod, Ujjain, Madhya Pradesh, India",
  whatsappMessage: "Hi KrideOne, I would like to enquire about travel bookings.",
  logo: "/logos/krideone-logo.png" // Will be placed in public/logos if not in assets
};

export const servicesList = [
  {
    id: 1,
    title: "Flight Booking",
    description: "Global & Domestic flights with instant ticket quotes.",
    icon: Plane,
    color: "bg-blue-100 text-primary"
  },
  {
    id: 2,
    title: "Taxi & Outstation",
    description: "Airport drops, local city rides, and long-distance outstation.",
    icon: CarTaxiFront,
    color: "bg-orange-100 text-accent"
  },
  {
    id: 3,
    title: "Hotels & Resorts",
    description: "Budget stays to luxury stays.",
    icon: Hotel,
    color: "bg-blue-100 text-primary"
  },
  {
    id: 4,
    title: "Bus Booking",
    description: "AC Sleeper & Seater intercity coaches.",
    icon: Bus,
    color: "bg-orange-100 text-accent"
  },
  {
    id: 5,
    title: "Holiday Packages",
    description: "Customized national and international trips.",
    icon: Palmtree,
    color: "bg-blue-100 text-primary"
  },
  {
    id: 6,
    title: "Sacred Yatras",
    description: "Mahakal Ujjain, Omkareshwar, and All-India Pilgrimages.",
    icon: Landmark,
    color: "bg-orange-100 text-accent"
  },
  {
    id: 7,
    title: "Visa Assistance",
    description: "Fast-track visa application guidance.",
    icon: Globe,
    color: "bg-blue-100 text-primary"
  },
  {
    id: 8,
    title: "Travel Insurance",
    description: "Complete coverage for flight drops, health, and luggage safety.",
    icon: ShieldCheck,
    color: "bg-orange-100 text-accent"
  }
];

export const yatraPackages = [
  {
    id: 1,
    title: "Ujjain Mahakal Special",
    price: "₹1,999",
    duration: "1 Day / 0 Nights",
    badges: ["VIP Darshan Assistance", "Local Cab"],
    image: "/images/yatras/mahakal.png"
  },
  {
    id: 2,
    title: "MP Golden Triangle",
    price: "₹12,499",
    duration: "4 Days / 3 Nights",
    badges: ["Complete Cab + Stay Combo", "Meals Included"],
    image: "/images/yatras/mp_triangle.png"
  },
  {
    id: 3,
    title: "Chardham Yatra",
    price: "₹24,999",
    duration: "12 Days / 11 Nights",
    badges: ["Family Yatra Specials", "Premium Stays"],
    image: "/images/yatras/chardham.png"
  }
];

export const fleetOptions = [
  {
    id: 1,
    name: "Maruti Dzire",
    type: "Sedan",
    capacity: "4 Seats + 1 Driver",
    luggage: "2 Bags",
    ac: true,
    image: "/images/fleet/dzire.png"
  },
  {
    id: 2,
    name: "Maruti Ertiga",
    type: "SUV",
    capacity: "6 Seats + 1 Driver",
    luggage: "3 Bags",
    ac: true,
    image: "/images/fleet/ertiga.png"
  },
  {
    id: 3,
    name: "Toyota Innova Crysta",
    type: "Premium SUV",
    capacity: "6/7 Seats + 1 Driver",
    luggage: "4 Bags",
    ac: true,
    image: "/images/fleet/innova.png"
  },
  {
    id: 4,
    name: "Tempo Traveller",
    type: "Van",
    capacity: "12 to 17 Seats",
    luggage: "Ample Space",
    ac: true,
    image: "/images/fleet/tempo.png"
  }
];
