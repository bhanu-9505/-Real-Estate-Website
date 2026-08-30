import { Property, Agent } from '../types';

export const mockAgents: Agent[] = [
  {
    id: 'agent-1',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@estatehub.com',
    phone: '+1 (555) 234-8901',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    rating: 4.9,
    reviewCount: 128,
    agency: 'Beverly Hills Luxury Estates',
    experienceYears: 12,
    activeListingsCount: 8,
    bio: 'Specializing in premier residential estates, architectural gems, and luxury penthouses across California with over $180M in closed transactions.',
    verified: true
  },
  {
    id: 'agent-2',
    name: 'Marcus Vance',
    email: 'marcus.vance@estatehub.com',
    phone: '+1 (555) 789-4321',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
    rating: 4.8,
    reviewCount: 94,
    agency: 'Manhattan Skyline Realty',
    experienceYears: 9,
    activeListingsCount: 6,
    bio: 'Top-producing broker dedicated to high-end Manhattan condos, Brooklyn brownstones, and waterfront investments.',
    verified: true
  },
  {
    id: 'agent-3',
    name: 'Elena Rodriguez',
    email: 'elena.rodriguez@estatehub.com',
    phone: '+1 (555) 456-1122',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    rating: 5.0,
    reviewCount: 145,
    agency: 'Coastal Miami Living',
    experienceYears: 14,
    activeListingsCount: 11,
    bio: 'Passionate about modern coastal architecture, waterfront villas, and private dock properties in South Florida.',
    verified: true
  },
  {
    id: 'agent-4',
    name: 'David Chen',
    email: 'david.chen@estatehub.com',
    phone: '+1 (555) 890-5544',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 4.9,
    reviewCount: 86,
    agency: 'Pacific Northwest Homes',
    experienceYears: 7,
    activeListingsCount: 5,
    bio: 'Tech-forward property consultant serving Seattle, Bellevue, and Austin tech corridor relocations.',
    verified: true
  }
];

export const mockProperties: Property[] = [
  {
    id: 'prop-1',
    title: 'The Glass Pavilion & Infinity Villa',
    description: 'An architectural masterpiece perched in the Hollywood Hills. Features soaring floor-to-ceiling glass walls, an illuminated cantilevered zero-edge infinity pool, smart-home automation throughout, a climate-controlled 800-bottle wine cellar, and panoramic skyline vistas from Downtown LA to the Pacific Ocean.',
    price: 3450000,
    currency: '$',
    propertyType: 'Villa',
    listingType: 'buy',
    location: {
      address: '1420 Sunset Plaza Drive',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90069',
      country: 'United States',
      lat: 34.0953,
      lng: -118.3813,
      neighborhoodOverview: 'Hollywood Hills West is known for privacy, celebrity residents, and breathtaking views with quick access to West Hollywood dining and nightlife.'
    },
    bedrooms: 5,
    bathrooms: 6,
    area: 5800,
    yearBuilt: 2023,
    furnishing: 'Furnished',
    constructionStatus: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    virtualTour360Url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=90',
    amenities: [
      'Infinity Pool',
      'Spa & Sauna',
      'Smart Home Tech',
      'Wine Cellar',
      'Home Theater',
      'Electric Vehicle Charger',
      'Panoramic Ocean Views',
      'Designer Italian Kitchen',
      'Fire Pit & Outdoor BBQ',
      '24/7 Security System'
    ],
    nearbyPlaces: [
      { id: 'nb-1', type: 'school', name: 'West Hollywood Prep Academy', distance: '1.2 miles', rating: 4.9 },
      { id: 'nb-2', type: 'hospital', name: 'Cedars-Sinai Medical Center', distance: '2.5 miles', rating: 4.8 },
      { id: 'nb-3', type: 'shopping', name: 'Sunset Strip Designer Boutiques', distance: '0.8 miles', rating: 4.7 },
      { id: 'nb-4', type: 'park', name: 'Runyon Canyon Park', distance: '1.9 miles', rating: 4.9 }
    ],
    priceHistory: [
      { date: '2023-01', price: 3100000 },
      { date: '2023-08', price: 3250000 },
      { date: '2024-03', price: 3380000 },
      { date: '2024-11', price: 3450000 }
    ],
    featured: true,
    verified: true,
    agentId: 'agent-1',
    agent: mockAgents[0],
    viewsCount: 2480,
    parkingSpaces: 3,
    hoaFee: 350,
    propertyTaxYearly: 32000,
    createdAt: '2024-10-15T10:00:00Z'
  },
  {
    id: 'prop-2',
    title: 'Tribeca Sky Penthouse with Private Terrace',
    description: 'Exquisite duplex penthouse in prime historic Tribeca. Features 14-foot beamed ceilings, a custom Calacatta marble chef kitchen, private keyed elevator access, wide-plank French oak flooring, and an expansive 950 sq ft landscaped private rooftop terrace with built-in gas fireplace and skyline views.',
    price: 4850000,
    currency: '$',
    propertyType: 'Penthouse',
    listingType: 'buy',
    location: {
      address: '77 Franklin Street, PH-B',
      city: 'New York',
      state: 'NY',
      zipCode: '10013',
      country: 'United States',
      lat: 40.7180,
      lng: -74.0048,
      neighborhoodOverview: 'Tribeca combines cobblestone charm with Michelin-starred dining, luxury art galleries, top private schools, and scenic Hudson River Park walks.'
    },
    bedrooms: 4,
    bathrooms: 4.5,
    area: 3950,
    yearBuilt: 2021,
    furnishing: 'Semi-Furnished',
    constructionStatus: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Private Keyed Elevator',
      '950 sq ft Rooftop Terrace',
      'Doorman & Concierge',
      'Fireplace',
      'Fitness Center',
      'Storage Unit',
      'Floor-to-Ceiling Windows',
      'Calacatta Marble Island',
      'Wine Cooler'
    ],
    nearbyPlaces: [
      { id: 'nb-5', type: 'school', name: 'PS 234 Independence School', distance: '0.4 miles', rating: 4.9 },
      { id: 'nb-6', type: 'metro', name: 'Franklin St Subway Station (1, 2)', distance: '0.1 miles', rating: 4.6 },
      { id: 'nb-7', type: 'hospital', name: 'NewYork-Presbyterian Lower Manhattan', distance: '0.9 miles', rating: 4.7 },
      { id: 'nb-8', type: 'park', name: 'Hudson River Waterfront Park', distance: '0.5 miles', rating: 4.9 }
    ],
    priceHistory: [
      { date: '2023-04', price: 4600000 },
      { date: '2023-12', price: 4720000 },
      { date: '2024-06', price: 4850000 }
    ],
    featured: true,
    verified: true,
    agentId: 'agent-2',
    agent: mockAgents[1],
    viewsCount: 3120,
    parkingSpaces: 1,
    hoaFee: 1850,
    propertyTaxYearly: 44000,
    createdAt: '2024-11-02T14:30:00Z'
  },
  {
    id: 'prop-3',
    title: 'Biscayne Bay Modern Waterfront Sanctuary',
    description: 'Direct bayfront tropical oasis boasting 90 feet of prime deep-water frontage with private yacht dock and boat lift. High-speed boat access to ocean in 10 minutes. Glass-encased open-concept living, summer outdoor kitchen, heated saline pool, and oversized master suite overlooking turquoise water.',
    price: 5200000,
    currency: '$',
    propertyType: 'Villa',
    listingType: 'buy',
    location: {
      address: '450 S Hibiscus Drive',
      city: 'Miami',
      state: 'FL',
      zipCode: '33139',
      country: 'United States',
      lat: 25.7825,
      lng: -80.1601,
      neighborhoodOverview: 'Gated Hibiscus Island offers 24-hour guarded security, lush tropical foliage, and immediate proximity to South Beach and Downtown Miami.'
    },
    bedrooms: 6,
    bathrooms: 7,
    area: 6400,
    yearBuilt: 2022,
    furnishing: 'Furnished',
    constructionStatus: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Private Yacht Dock (90ft)',
      'Saline Heated Pool',
      'Outdoor Summer Kitchen',
      'Gated Island 24/7 Security',
      'Impact Resistant Glass',
      'Home Gym & Steam Room',
      'Tesla Powerwall Backup',
      'Rooftop Sun Deck'
    ],
    nearbyPlaces: [
      { id: 'nb-9', type: 'school', name: 'Miami Country Day School', distance: '4.2 miles', rating: 4.8 },
      { id: 'nb-10', type: 'hospital', name: 'Mount Sinai Medical Center', distance: '2.8 miles', rating: 4.6 },
      { id: 'nb-11', type: 'shopping', name: 'Lincoln Road Mall', distance: '1.5 miles', rating: 4.7 },
      { id: 'nb-12', type: 'airport', name: 'Miami International Airport', distance: '9.0 miles', rating: 4.5 }
    ],
    priceHistory: [
      { date: '2023-02', price: 4800000 },
      { date: '2023-09', price: 5050000 },
      { date: '2024-05', price: 5200000 }
    ],
    featured: true,
    verified: true,
    agentId: 'agent-3',
    agent: mockAgents[2],
    viewsCount: 4200,
    parkingSpaces: 4,
    hoaFee: 600,
    propertyTaxYearly: 49000,
    createdAt: '2024-09-20T08:15:00Z'
  },
  {
    id: 'prop-4',
    title: 'Modern Silicon Valley Hillside Residence',
    description: 'Architecturally stunning modern residence overlooking Silicon Valley with sustainable solar array, geothermal cooling, open-plan minimalist great room, quartz kitchen with Sub-Zero & Wolf appliances, and terraced organic gardens.',
    price: 2950000,
    currency: '$',
    propertyType: 'Single Family',
    listingType: 'buy',
    location: {
      address: '22840 Page Mill Road',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94304',
      country: 'United States',
      lat: 37.7749,
      lng: -122.4194,
      neighborhoodOverview: 'Scenic and tranquil, offering top-tier Silicon Valley commute accessibility and top-rated blue ribbon public and private schools.'
    },
    bedrooms: 4,
    bathrooms: 4,
    area: 4100,
    yearBuilt: 2022,
    furnishing: 'Unfurnished',
    constructionStatus: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Solar Panel Array (12kW)',
      'Sub-Zero & Wolf Appliances',
      'Floor Heating in Bathrooms',
      'EV Fast Charger',
      'Fiber Optic 5Gbps Wired',
      'Outdoor Kitchen & Pergola',
      'Wine Display Case'
    ],
    nearbyPlaces: [
      { id: 'nb-13', type: 'school', name: 'Gunn High School', distance: '1.8 miles', rating: 5.0 },
      { id: 'nb-14', type: 'hospital', name: 'Stanford Health Care', distance: '3.4 miles', rating: 4.9 },
      { id: 'nb-15', type: 'metro', name: 'Caltrain Palo Alto Station', distance: '2.9 miles', rating: 4.7 }
    ],
    priceHistory: [
      { date: '2023-01', price: 2750000 },
      { date: '2024-02', price: 2950000 }
    ],
    featured: false,
    verified: true,
    agentId: 'agent-4',
    agent: mockAgents[3],
    viewsCount: 1980,
    parkingSpaces: 2,
    hoaFee: 0,
    propertyTaxYearly: 28000,
    createdAt: '2024-11-12T16:00:00Z'
  },
  {
    id: 'prop-5',
    title: 'Austin Tech Corridor Contemporary Townhouse',
    description: 'Urban luxury meets warm Texas modernism. 3-story boutique townhouse featuring polished concrete floors, custom black walnut cabinetry, private rooftop deck with greenbelt views, attached 2-car garage, and walkability to lively coffee roasters and breweries.',
    price: 875000,
    currency: '$',
    propertyType: 'Townhouse',
    listingType: 'buy',
    location: {
      address: '1604 E 6th Street',
      city: 'Austin',
      state: 'TX',
      zipCode: '78702',
      country: 'United States',
      lat: 30.2642,
      lng: -97.7289,
      neighborhoodOverview: 'East Austin is the city hottest cultural corridor, packed with artisan cafes, tech co-working hubs, murals, and live music venues.'
    },
    bedrooms: 3,
    bathrooms: 3.5,
    area: 2200,
    yearBuilt: 2024,
    furnishing: 'Semi-Furnished',
    constructionStatus: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Private Rooftop Deck',
      'Smart Thermostats & Locks',
      'Polished Concrete Flooring',
      'Tankless Water Heater',
      '2-Car Attached Garage',
      'Dog Run Community Area',
      'Low HOA'
    ],
    nearbyPlaces: [
      { id: 'nb-16', type: 'school', name: 'Austin High School', distance: '2.1 miles', rating: 4.6 },
      { id: 'nb-17', type: 'metro', name: 'Plaza Saltillo MetroRail', distance: '0.3 miles', rating: 4.8 },
      { id: 'nb-18', type: 'park', name: 'Lady Bird Lake Hike & Bike Trail', distance: '0.7 miles', rating: 5.0 }
    ],
    priceHistory: [
      { date: '2023-10', price: 830000 },
      { date: '2024-04', price: 875000 }
    ],
    featured: false,
    verified: true,
    agentId: 'agent-4',
    agent: mockAgents[3],
    viewsCount: 1540,
    parkingSpaces: 2,
    hoaFee: 195,
    propertyTaxYearly: 14200,
    createdAt: '2024-11-20T09:45:00Z'
  },
  {
    id: 'prop-6',
    title: 'The Azure Waterfront Penthouse Rental',
    description: 'Ultra-luxurious high-floor executive residence available for lease. Panoramic views of Biscayne Bay and Atlantic Ocean, fully customized interior by award-winning Milan design studio, Miele appliances, 24-hr valet parking, and club access.',
    price: 14500,
    currency: '$',
    propertyType: 'Apartment',
    listingType: 'rent',
    location: {
      address: '1000 Biscayne Boulevard, Apt 4802',
      city: 'Miami',
      state: 'FL',
      zipCode: '33132',
      country: 'United States',
      lat: 25.7850,
      lng: -80.1880,
      neighborhoodOverview: 'Downtown Miami arts and entertainment district, steps from Perez Art Museum and Kaseya Center.'
    },
    bedrooms: 3,
    bathrooms: 3.5,
    area: 2850,
    yearBuilt: 2023,
    furnishing: 'Furnished',
    constructionStatus: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502005229762-ee1b2b8ab00f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Designer Italian Furniture',
      'Infinity Sky Pool & Bar',
      '24/7 Concierge & Valet',
      'State-of-the-Art Spa',
      'Private Elevator Access',
      'All Utilities Included',
      'High-Speed Internet Included'
    ],
    nearbyPlaces: [
      { id: 'nb-19', type: 'park', name: 'Maurice A. Ferré Park', distance: '0.2 miles', rating: 4.8 },
      { id: 'nb-20', type: 'metro', name: 'Government Center Metrorail', distance: '0.8 miles', rating: 4.4 },
      { id: 'nb-21', type: 'hospital', name: 'Jackson Memorial Hospital', distance: '2.1 miles', rating: 4.5 }
    ],
    priceHistory: [
      { date: '2024-01', price: 13800 },
      { date: '2024-08', price: 14500 }
    ],
    featured: true,
    verified: true,
    agentId: 'agent-3',
    agent: mockAgents[2],
    viewsCount: 2890,
    parkingSpaces: 2,
    hoaFee: 0,
    createdAt: '2024-10-25T11:00:00Z'
  },
  {
    id: 'prop-7',
    title: 'Emerald City View Luxury High-Rise',
    description: 'Stunning corner apartment with sweeping views of Puget Sound, Space Needle, and Mt. Rainier. Hardwood floors, gas fireplace, oversized quartz island, spa-like soaking tub, and high-efficiency heat pump cooling.',
    price: 1250000,
    currency: '$',
    propertyType: 'Apartment',
    listingType: 'buy',
    location: {
      address: '2000 2nd Avenue, Unit 2604',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98121',
      country: 'United States',
      lat: 47.6131,
      lng: -122.3421,
      neighborhoodOverview: 'Belltown offers Seattle most vibrant downtown living, with Pike Place Market, top restaurants, and tech campuses within easy walking distance.'
    },
    bedrooms: 2,
    bathrooms: 2,
    area: 1680,
    yearBuilt: 2022,
    furnishing: 'Unfurnished',
    constructionStatus: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Panoramic Space Needle Views',
      '24hr Resident Concierge',
      'Indoor Pool & Hot Tub',
      'Rooftop BBQ Lounge',
      'Secured Underground Parking',
      'Pet Wash Station',
      'Co-Working Lounge'
    ],
    nearbyPlaces: [
      { id: 'nb-22', type: 'shopping', name: 'Pike Place Market', distance: '0.4 miles', rating: 4.9 },
      { id: 'nb-23', type: 'metro', name: 'Westlake Light Rail Station', distance: '0.5 miles', rating: 4.7 },
      { id: 'nb-24', type: 'hospital', name: 'Virginia Mason Hospital', distance: '1.1 miles', rating: 4.8 }
    ],
    priceHistory: [
      { date: '2023-03', price: 1180000 },
      { date: '2024-05', price: 1250000 }
    ],
    featured: false,
    verified: true,
    agentId: 'agent-4',
    agent: mockAgents[3],
    viewsCount: 1720,
    parkingSpaces: 1,
    hoaFee: 820,
    propertyTaxYearly: 12500,
    createdAt: '2024-11-05T13:20:00Z'
  },
  {
    id: 'prop-8',
    title: 'The Summit Eco-Estate in Aspen Foothills',
    description: 'Newly launched modern mountain sanctuary featuring cedar timber accents, floor-to-ceiling glass capturing snow-capped peaks, heated stone driveway, geothermal radiant heating, indoor lap pool, and ski-in/ski-out convenience.',
    price: 6800000,
    currency: '$',
    propertyType: 'Villa',
    listingType: 'buy',
    location: {
      address: '840 Red Mountain Road',
      city: 'Denver',
      state: 'CO',
      zipCode: '81611',
      country: 'United States',
      lat: 39.7392,
      lng: -104.9903,
      neighborhoodOverview: 'Prestigious alpine retreat offering premier skiing, world-class dining, and serene evergreen forest surroundings.'
    },
    bedrooms: 5,
    bathrooms: 6,
    area: 7200,
    yearBuilt: 2025,
    furnishing: 'Furnished',
    constructionStatus: 'Newly Launched',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Heated Driveway',
      'Indoor Heated Lap Pool',
      'Ski Locker Room',
      'Geothermal Heating',
      'Custom Wine Vault',
      'Multiple Fireplaces',
      'Sauna & Steam Bath'
    ],
    nearbyPlaces: [
      { id: 'nb-25', type: 'park', name: 'Aspen Mountain Gondola', distance: '1.5 miles', rating: 5.0 },
      { id: 'nb-26', type: 'hospital', name: 'Aspen Valley Hospital', distance: '3.2 miles', rating: 4.8 }
    ],
    priceHistory: [
      { date: '2024-06', price: 6500000 },
      { date: '2024-11', price: 6800000 }
    ],
    featured: true,
    verified: true,
    agentId: 'agent-1',
    agent: mockAgents[0],
    viewsCount: 3890,
    parkingSpaces: 4,
    hoaFee: 450,
    propertyTaxYearly: 58000,
    createdAt: '2024-11-18T15:00:00Z'
  },
  {
    id: 'prop-9',
    title: 'Lincoln Park Historic Brownstone Revival',
    description: 'Impeccably restored limestone facade brownstone on prime tree-lined street in Chicago. 4 levels of light-filled living, bespoke Clive Christian kitchen, private rooftop deck with city views, and detached heated 2-car garage with studio coach house.',
    price: 2150000,
    currency: '$',
    propertyType: 'Townhouse',
    listingType: 'buy',
    location: {
      address: '2142 N Cleveland Avenue',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60614',
      country: 'United States',
      lat: 41.9214,
      lng: -87.6417,
      neighborhoodOverview: 'Lincoln Park is one of Chicago premier neighborhoods with historic architecture, Lincoln Park Zoo, Lake Michigan beaches, and top-tier public schools.'
    },
    bedrooms: 4,
    bathrooms: 4.5,
    area: 4400,
    yearBuilt: 2020,
    furnishing: 'Semi-Furnished',
    constructionStatus: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Coach House Studio',
      'Private Rooftop Deck',
      'Custom Wine Room',
      'Radiant Heated Floors',
      'Historic Wood Millwork',
      '2-Car Heated Garage',
      'Sonos Sound Throughout'
    ],
    nearbyPlaces: [
      { id: 'nb-27', type: 'school', name: 'Lincoln Elementary School', distance: '0.3 miles', rating: 4.9 },
      { id: 'nb-28', type: 'park', name: 'Lincoln Park Zoo & Conservatory', distance: '0.6 miles', rating: 4.9 },
      { id: 'nb-29', type: 'metro', name: 'Armitage Brown Line Station', distance: '0.4 miles', rating: 4.7 }
    ],
    priceHistory: [
      { date: '2023-05', price: 1980000 },
      { date: '2024-03', price: 2150000 }
    ],
    featured: false,
    verified: true,
    agentId: 'agent-2',
    agent: mockAgents[1],
    viewsCount: 1680,
    parkingSpaces: 2,
    hoaFee: 0,
    propertyTaxYearly: 24000,
    createdAt: '2024-10-10T10:15:00Z'
  },
  {
    id: 'prop-10',
    title: 'Modern West Loop Creative Office & Loft',
    description: 'Premier commercial loft building with exposed heavy timber beams, brick walls, polished concrete, high-speed fiber connectivity, passenger elevator, private kitchenette, and modular open-plan executive suites.',
    price: 1850000,
    currency: '$',
    propertyType: 'Commercial',
    listingType: 'commercial',
    location: {
      address: '1020 W Fulton Market',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60607',
      country: 'United States',
      lat: 41.8867,
      lng: -87.6534,
      neighborhoodOverview: 'Fulton Market District is Chicago hottest tech and innovation corridor, home to Google Midwest HQ and world-renowned dining.'
    },
    bedrooms: 0,
    bathrooms: 3,
    area: 5200,
    yearBuilt: 2021,
    furnishing: 'Furnished',
    constructionStatus: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Commercial Grade Fiber',
      'Elevator Direct Access',
      'Conference Room Audio/Visual',
      'Dedicated Server Room',
      'Executive Kitchenette',
      'Security Access Cards'
    ],
    nearbyPlaces: [
      { id: 'nb-30', type: 'metro', name: 'Morgan Station (Green/Pink Lines)', distance: '0.2 miles', rating: 4.8 },
      { id: 'nb-31', type: 'shopping', name: 'Fulton Market Dining Row', distance: '0.1 miles', rating: 5.0 }
    ],
    priceHistory: [
      { date: '2023-06', price: 1750000 },
      { date: '2024-04', price: 1850000 }
    ],
    featured: false,
    verified: true,
    agentId: 'agent-2',
    agent: mockAgents[1],
    viewsCount: 1120,
    parkingSpaces: 4,
    hoaFee: 550,
    propertyTaxYearly: 21000,
    createdAt: '2024-11-01T08:00:00Z'
  },
  {
    id: 'prop-11',
    title: 'The Pearl Boutique Studio in SoHo',
    description: 'Designer furnished loft studio with soaring 11ft ceilings, custom Italian Murphy bed system with integrated shelving, Carrara marble bathroom with rainfall shower, and stainless Bosch kitchenette.',
    price: 3800,
    currency: '$',
    propertyType: 'Studio',
    listingType: 'rent',
    location: {
      address: '112 Prince Street, #3B',
      city: 'New York',
      state: 'NY',
      zipCode: '10012',
      country: 'United States',
      lat: 40.7250,
      lng: -73.9990,
      neighborhoodOverview: 'Cobblestone SoHo with luxury flagships, artisanal bakeries, boutique fitness studios, and quintessential NYC charm.'
    },
    bedrooms: 1,
    bathrooms: 1,
    area: 620,
    yearBuilt: 2023,
    furnishing: 'Furnished',
    constructionStatus: 'Ready to Move',
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Designer Murphy Bed Built-in',
      'In-unit Washer/Dryer',
      'Marble Rainfall Shower',
      'Smart Entry Intercom',
      'High-Speed Wi-Fi Included'
    ],
    nearbyPlaces: [
      { id: 'nb-32', type: 'metro', name: 'Prince St (N, R, W)', distance: '0.1 miles', rating: 4.8 },
      { id: 'nb-33', type: 'shopping', name: 'SoHo Cast Iron Shopping', distance: '0.1 miles', rating: 4.9 }
    ],
    priceHistory: [
      { date: '2024-01', price: 3600 },
      { date: '2024-07', price: 3800 }
    ],
    featured: false,
    verified: true,
    agentId: 'agent-2',
    agent: mockAgents[1],
    viewsCount: 2200,
    parkingSpaces: 0,
    hoaFee: 0,
    createdAt: '2024-11-15T12:00:00Z'
  },
  {
    id: 'prop-12',
    title: 'Sunnyvale Modern Under-Construction Tech Estate',
    description: 'Upcoming contemporary green home currently under construction with estimated Q3 2026 completion. Custom architectural floor plan featuring 12ft high ceilings, smart energy solar storage, Tesla wall connectors, and optional interior finish customization.',
    price: 2450000,
    currency: '$',
    propertyType: 'Single Family',
    listingType: 'buy',
    location: {
      address: '742 Bernardo Avenue',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94087',
      country: 'United States',
      lat: 37.3688,
      lng: -122.0363,
      neighborhoodOverview: 'Prime Silicon Valley corridor minutes from Apple Park, Google HQ, and premier Cupertino school district.'
    },
    bedrooms: 5,
    bathrooms: 4.5,
    area: 3600,
    yearBuilt: 2026,
    furnishing: 'Unfurnished',
    constructionStatus: 'Under Construction',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Custom Finish Options',
      'Solar & Battery Ready',
      'Smart Irrigation',
      'EV Dual Charging',
      'High-Efficiency HVAC',
      '10-Year Builder Warranty'
    ],
    nearbyPlaces: [
      { id: 'nb-34', type: 'school', name: 'Homestead High School', distance: '1.2 miles', rating: 4.9 },
      { id: 'nb-35', type: 'hospital', name: 'El Camino Hospital', distance: '2.5 miles', rating: 4.8 }
    ],
    priceHistory: [
      { date: '2024-03', price: 2350000 },
      { date: '2024-09', price: 2450000 }
    ],
    featured: false,
    verified: true,
    agentId: 'agent-4',
    agent: mockAgents[3],
    viewsCount: 1420,
    parkingSpaces: 2,
    hoaFee: 0,
    propertyTaxYearly: 26000,
    createdAt: '2024-11-22T10:00:00Z'
  }
];

export const mockInquiries = [
  {
    id: 'inq-1',
    propertyId: 'prop-1',
    propertyTitle: 'The Glass Pavilion & Infinity Villa',
    propertyPrice: 3450000,
    propertyImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    propertyLocation: 'Hollywood Hills, Los Angeles, CA',
    agentId: 'agent-1',
    agentName: 'Sarah Jenkins',
    userName: 'Alex Rivera',
    userEmail: 'alex.rivera@example.com',
    userPhone: '+1 (555) 345-6789',
    preferredVisitDate: '2026-09-05',
    preferredTimeSlot: '11:00 AM - 1:00 PM',
    message: 'Hello Sarah, I am pre-approved for a jumbo mortgage and would love a private walkthrough of this villa this weekend.',
    status: 'confirmed',
    type: 'tour',
    createdAt: '2026-08-28T14:20:00Z'
  },
  {
    id: 'inq-2',
    propertyId: 'prop-2',
    propertyTitle: 'Tribeca Sky Penthouse with Private Terrace',
    propertyPrice: 4850000,
    propertyImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    propertyLocation: 'Tribeca, New York, NY',
    agentId: 'agent-2',
    agentName: 'Marcus Vance',
    userName: 'Jessica Taylor',
    userEmail: 'jessica.t@example.com',
    userPhone: '+1 (555) 901-2345',
    preferredVisitDate: '2026-09-08',
    preferredTimeSlot: '3:00 PM - 5:00 PM',
    message: 'Is the private rooftop terrace pet-friendly? We have two dogs and would love to verify the HOA guidelines.',
    status: 'pending',
    type: 'info',
    createdAt: '2026-08-29T09:15:00Z'
  }
];
