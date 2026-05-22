// Emergency contacts and nearby hospitals data

export interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  description: string;
  icon: string;
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: string;
  emergencyOpen: boolean;
  rating: number;
  specialties: string[];
}

export const emergencyContacts: EmergencyContact[] = [
  {
    id: 'emergency',
    name: 'Emergency Services',
    number: '911',
    description: 'For life-threatening emergencies',
    icon: 'siren'
  },
  {
    id: 'poison',
    name: 'Poison Control',
    number: '1-800-222-1222',
    description: 'For poisoning emergencies',
    icon: 'skull'
  },
  {
    id: 'suicide',
    name: 'Suicide & Crisis Lifeline',
    number: '988',
    description: '24/7 crisis support',
    icon: 'heart'
  },
  {
    id: 'nurse',
    name: 'Nurse Hotline',
    number: '1-800-555-NURSE',
    description: 'Talk to a registered nurse',
    icon: 'stethoscope'
  }
];

export const nearbyHospitals: Hospital[] = [
  {
    id: 'city-general',
    name: 'City General Hospital',
    address: '123 Healthcare Blvd, Medical District',
    phone: '(555) 123-4567',
    distance: '2.3 km',
    emergencyOpen: true,
    rating: 4.5,
    specialties: ['Emergency', 'Cardiology', 'Neurology', 'Pediatrics']
  },
  {
    id: 'memorial',
    name: 'Memorial Medical Center',
    address: '456 Wellness Ave, Downtown',
    phone: '(555) 234-5678',
    distance: '3.1 km',
    emergencyOpen: true,
    rating: 4.7,
    specialties: ['Emergency', 'Trauma Center', 'Oncology', 'Orthopedics']
  },
  {
    id: 'community',
    name: 'Community Health Hospital',
    address: '789 Care Street, Suburban',
    phone: '(555) 345-6789',
    distance: '4.8 km',
    emergencyOpen: true,
    rating: 4.3,
    specialties: ['Emergency', 'General Surgery', 'Maternity', 'Internal Medicine']
  },
  {
    id: 'childrens',
    name: 'Children\'s Specialty Hospital',
    address: '321 Kids Lane, Family District',
    phone: '(555) 456-7890',
    distance: '5.2 km',
    emergencyOpen: true,
    rating: 4.9,
    specialties: ['Pediatric Emergency', 'NICU', 'Pediatric Surgery', 'Child Psychology']
  }
];
