import type { Review, Promo, FAQItem } from "@/types";

export const reviews: Review[] = [
  {
    id: "r1",
    author: "Sarah Mitchell",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    text: "Seamless booking process and the car was spotless. Will definitely use Jupiter Car Rental again for my next trip!",
    vehicleCategory: "suv",
    date: "2026-04-15",
  },
  {
    id: "r2",
    author: "James Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    text: "Best rental experience I've had. Transparent pricing with no surprises at checkout. Highly recommend.",
    vehicleCategory: "luxury",
    date: "2026-04-10",
  },
  {
    id: "r3",
    author: "Emily Rodriguez",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
    rating: 4,
    text: "Great selection of electric vehicles. The Tesla was a joy to drive and charging was easy to manage.",
    vehicleCategory: "electric",
    date: "2026-03-28",
  },
  {
    id: "r4",
    author: "Michael Thompson",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    text: "Picked up at Kotoka International Airport in under 10 minutes. Customer service was exceptional when I had a question.",
    vehicleCategory: "economy",
    date: "2026-03-20",
  },
  {
    id: "r5",
    author: "Lisa Park",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    text: "Flexible cancellation saved our vacation plans. The team was understanding and processed our refund quickly.",
    vehicleCategory: "compact",
    date: "2026-03-12",
  },
  {
    id: "r6",
    author: "David Wilson",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    rating: 4,
    text: "Rented a van for a family reunion. Plenty of space and the booking extras made traveling with kids easy.",
    vehicleCategory: "van",
    date: "2026-02-25",
  },
  {
    id: "r7",
    author: "Anna Kowalski",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    text: "The insurance comparison table made choosing coverage simple. Felt protected throughout my road trip.",
    vehicleCategory: "suv",
    date: "2026-02-18",
  },
  {
    id: "r8",
    author: "Robert Garcia",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    text: "Used the weekly discount and saved 15%. Car was newer than expected and fuel-efficient.",
    vehicleCategory: "economy",
    date: "2026-02-05",
  },
  {
    id: "r9",
    author: "Jennifer Lee",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=100&q=80",
    rating: 4,
    text: "Mobile booking was smooth. Loved the sticky price total so I always knew what I was paying.",
    vehicleCategory: "compact",
    date: "2026-01-22",
  },
  {
    id: "r10",
    author: "Chris Anderson",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80",
    rating: 5,
    text: "Business traveler here — fast pickup, premium cars, and reliable 24/7 support. My go-to rental company.",
    vehicleCategory: "luxury",
    date: "2026-01-15",
  },
];

export const promos: Promo[] = [
  {
    code: "WELCOME10",
    discount: 10,
    description: "10% off your first rental",
    expiry: "2026-12-31",
    terms: "Valid for new customers only. Cannot be combined with other offers. Minimum 2-day rental.",
    type: "percentage",
  },
  {
    code: "WEEKLY15",
    discount: 15,
    description: "15% off weekly rentals",
    expiry: "2026-09-30",
    terms: "Valid for rentals of 7 days or more. Excludes luxury and van categories.",
    type: "percentage",
  },
  {
    code: "SUMMER25",
    discount: 25,
    description: "$25 off summer getaways",
    expiry: "2026-08-31",
    terms: "Minimum 3-day rental. Valid at participating locations only.",
    type: "fixed",
  },
  {
    code: "ELECTRIC20",
    discount: 20,
    description: "20% off all electric vehicles",
    expiry: "2026-11-30",
    terms: "Valid on electric vehicle category only. Cannot be combined with other offers.",
    type: "percentage",
  },
];

export const faqItems: FAQItem[] = [
  {
    id: "faq1",
    question: "What is the minimum age to rent a car?",
    answer:
      "The minimum age to rent is 21 years old. Drivers aged 21-24 may incur a young driver surcharge. Drivers 25 and older have no additional fees.",
    category: "requirements",
  },
  {
    id: "faq2",
    question: "What documents do I need to rent?",
    answer:
      "You'll need a valid driver's license, a credit card in your name, and a government-issued ID. International renters may need an International Driving Permit.",
    category: "requirements",
  },
  {
    id: "faq3",
    question: "Is insurance included in the rental price?",
    answer:
      "Basic liability insurance is included. We offer Standard and Premium tiers for additional coverage including collision damage waiver and personal accident protection.",
    category: "insurance",
  },
  {
    id: "faq4",
    question: "What is your fuel policy?",
    answer:
      "We operate a full-to-full policy. You'll receive the car with a full tank and should return it full. Pre-paid fuel options are available at pickup.",
    category: "policies",
  },
  {
    id: "faq5",
    question: "Can I cancel or modify my booking?",
    answer:
      "Yes! Free cancellation up to 24 hours before pickup. Modifications can be made online or by calling our 24/7 support line.",
    category: "policies",
  },
  {
    id: "faq6",
    question: "Is there a security deposit?",
    answer:
      "A refundable security deposit of $200-$500 is held on your credit card at pickup, depending on the vehicle category. Released within 5-7 business days after return.",
    category: "payment",
  },
  {
    id: "faq7",
    question: "Do you offer unlimited mileage?",
    answer:
      "Most of our rentals include unlimited mileage within Ghana. Some economy specials may have daily mileage limits — check your booking summary.",
    category: "policies",
  },
  {
    id: "faq8",
    question: "Can I add an additional driver?",
    answer:
      "Yes, additional drivers can be added during booking or at the counter for $12/day. They must meet the same age and license requirements.",
    category: "extras",
  },
  {
    id: "faq9",
    question: "What happens if I return the car late?",
    answer:
      "A grace period of 29 minutes applies. After that, an additional day charge may apply. Contact us if you anticipate being late.",
    category: "policies",
  },
  {
    id: "faq10",
    question: "Do you rent to international visitors?",
    answer:
      "Absolutely! We welcome international travelers. You'll need a valid license from your home country and may need an International Driving Permit.",
    category: "requirements",
  },
  {
    id: "faq11",
    question: "How does roadside assistance work?",
    answer:
      "24/7 roadside assistance is included with every rental. Call the number on your rental agreement for towing, flat tires, lockouts, and jump starts.",
    category: "support",
  },
  {
    id: "faq12",
    question: "Can I pick up in one city and drop off in another?",
    answer:
      "One-way rentals are available between most locations. A one-way fee may apply and will be shown during booking.",
    category: "policies",
  },
];

export function getPromoByCode(code: string): Promo | undefined {
  return promos.find((p) => p.code.toUpperCase() === code.toUpperCase());
}

export function isPromoValid(promo: Promo): boolean {
  return new Date(promo.expiry) >= new Date();
}
