import type { Location } from "@/types";
import { brand } from "@/lib/brand";

export const locations: Location[] = [
  {
    id: "loc1",
    name: "Kotoka International Airport",
    city: "Accra",
    address: "Airport Rd, Accra, Ghana",
    type: "airport",
    hours: "Open 24/7",
    phone: brand.phone,
    lat: 5.6052,
    lng: -0.1719,
  },
  {
    id: "loc2",
    name: "Airport City",
    city: "Accra",
    address: "Airport City, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 7am-10pm",
    phone: brand.phone,
    lat: 5.6012,
    lng: -0.1756,
  },
  {
    id: "loc3",
    name: "Osu Oxford Street",
    city: "Accra",
    address: "Oxford St, Osu, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 8am-9pm",
    phone: brand.phone,
    lat: 5.556,
    lng: -0.182,
  },
  {
    id: "loc4",
    name: "East Legon",
    city: "Accra",
    address: "American House, East Legon, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 7am-10pm",
    phone: brand.phone,
    lat: 5.635,
    lng: -0.153,
  },
  {
    id: "loc5",
    name: "Cantonments",
    city: "Accra",
    address: "Cantonments Rd, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 8am-9pm",
    phone: brand.phone,
    lat: 5.575,
    lng: -0.175,
  },
  {
    id: "loc6",
    name: "Accra Mall",
    city: "Accra",
    address: "Spintex Rd, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 9am-9pm",
    phone: brand.phone,
    lat: 5.635,
    lng: -0.09,
  },
  {
    id: "loc7",
    name: "Labadi Beach",
    city: "Accra",
    address: "Labadi, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 7am-10pm",
    phone: brand.phone,
    lat: 5.547,
    lng: -0.152,
  },
  {
    id: "loc8",
    name: "Ridge",
    city: "Accra",
    address: "Ridge, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 8am-8pm",
    phone: brand.phone,
    lat: 5.56,
    lng: -0.205,
  },
  {
    id: "loc9",
    name: "Tema Community 1",
    city: "Accra",
    address: "Community 1, Tema, Ghana",
    type: "city",
    hours: "Mon-Sun 7am-9pm",
    phone: brand.phone,
    lat: 5.6698,
    lng: -0.0167,
  },
  {
    id: "loc10",
    name: "Achimota",
    city: "Accra",
    address: "Achimota, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 7am-9pm",
    phone: brand.phone,
    lat: 5.614,
    lng: -0.234,
  },
  {
    id: "loc11",
    name: "Madina",
    city: "Accra",
    address: "Madina, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 7am-9pm",
    phone: brand.phone,
    lat: 5.68,
    lng: -0.167,
  },
  {
    id: "loc12",
    name: "Teshie",
    city: "Accra",
    address: "Teshie Nungua Estate, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 7am-9pm",
    phone: brand.phone,
    lat: 5.589,
    lng: -0.107,
  },
  {
    id: "loc13",
    name: "Dzorwulu",
    city: "Accra",
    address: "Dzorwulu, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 8am-9pm",
    phone: brand.phone,
    lat: 5.598,
    lng: -0.196,
  },
  {
    id: "loc14",
    name: "Circle (Kwame Nkrumah Interchange)",
    city: "Accra",
    address: "Kwame Nkrumah Ave, Accra, Ghana",
    type: "city",
    hours: "Mon-Sun 7am-10pm",
    phone: brand.phone,
    lat: 5.571,
    lng: -0.217,
  },
];

export function getLocationById(id: string): Location | undefined {
  return locations.find((l) => l.id === id);
}

export function searchLocations(query: string): Location[] {
  const q = query.toLowerCase().trim();
  if (!q) return locations;
  return locations.filter(
    (l) =>
      l.name.toLowerCase().includes(q) ||
      l.city.toLowerCase().includes(q) ||
      l.address.toLowerCase().includes(q)
  );
}

export function getTopLocations(limit = 6): Location[] {
  return locations.slice(0, limit);
}
