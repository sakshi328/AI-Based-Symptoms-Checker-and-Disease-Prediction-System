import { useState, useEffect } from 'react';

export interface VitalSign {
  id: string;
  type: 'blood-pressure' | 'heart-rate' | 'temperature' | 'blood-sugar' | 'weight' | 'oxygen';
  value: string;
  unit: string;
  timestamp: number;
  date: string;
  notes?: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  time: string[];
  startDate: string;
  endDate?: string;
  notes?: string;
  taken: { date: string; times: string[] }[];
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
  notes?: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

export interface HealthProfile {
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  height: string;
  weight: string;
  allergies: string[];
  chronicConditions: string[];
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
}

interface HealthData {
  profile: HealthProfile | null;
  vitals: VitalSign[];
  medications: Medication[];
  appointments: Appointment[];
}

const STORAGE_KEY = 'medai-health-data';

const defaultProfile: HealthProfile = {
  name: '',
  age: 0,
  gender: '',
  bloodType: '',
  height: '',
  weight: '',
  allergies: [],
  chronicConditions: [],
  emergencyContact: {
    name: '',
    phone: '',
    relation: ''
  }
};

export function useHealthProfile() {
  const [data, setData] = useState<HealthData>({
    profile: null,
    vitals: [],
    medications: [],
    appointments: []
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setData(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load health data:', error);
    }
  }, []);

  const saveData = (newData: HealthData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      setData(newData);
    } catch (error) {
      console.error('Failed to save health data:', error);
    }
  };

  // Profile management
  const updateProfile = (profile: HealthProfile) => {
    saveData({ ...data, profile });
  };

  // Vitals management
  const addVital = (vital: Omit<VitalSign, 'id' | 'timestamp' | 'date'>) => {
    const newVital: VitalSign = {
      ...vital,
      id: `vital-${Date.now()}`,
      timestamp: Date.now(),
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    saveData({ ...data, vitals: [newVital, ...data.vitals].slice(0, 100) });
  };

  const removeVital = (id: string) => {
    saveData({ ...data, vitals: data.vitals.filter(v => v.id !== id) });
  };

  // Medication management
  const addMedication = (med: Omit<Medication, 'id' | 'taken'>) => {
    const newMed: Medication = {
      ...med,
      id: `med-${Date.now()}`,
      taken: []
    };
    saveData({ ...data, medications: [...data.medications, newMed] });
  };

  const removeMedication = (id: string) => {
    saveData({ ...data, medications: data.medications.filter(m => m.id !== id) });
  };

  const markMedicationTaken = (id: string, time: string) => {
    const today = new Date().toISOString().split('T')[0];
    const updatedMeds = data.medications.map(med => {
      if (med.id === id) {
        const todayRecord = med.taken.find(t => t.date === today);
        if (todayRecord) {
          if (!todayRecord.times.includes(time)) {
            todayRecord.times.push(time);
          }
        } else {
          med.taken.push({ date: today, times: [time] });
        }
      }
      return med;
    });
    saveData({ ...data, medications: updatedMeds });
  };

  // Appointment management
  const addAppointment = (apt: Omit<Appointment, 'id' | 'status'>) => {
    const newApt: Appointment = {
      ...apt,
      id: `apt-${Date.now()}`,
      status: 'upcoming'
    };
    saveData({ ...data, appointments: [...data.appointments, newApt] });
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    const updatedApts = data.appointments.map(apt =>
      apt.id === id ? { ...apt, ...updates } : apt
    );
    saveData({ ...data, appointments: updatedApts });
  };

  const removeAppointment = (id: string) => {
    saveData({ ...data, appointments: data.appointments.filter(a => a.id !== id) });
  };

  // Get health score (mock calculation)
  const getHealthScore = (): number => {
    let score = 70; // Base score
    
    // Bonus for having profile filled
    if (data.profile?.name) score += 5;
    
    // Bonus for tracking vitals
    const recentVitals = data.vitals.filter(v => 
      Date.now() - v.timestamp < 7 * 24 * 60 * 60 * 1000
    );
    score += Math.min(recentVitals.length * 2, 10);
    
    // Bonus for medication adherence
    const today = new Date().toISOString().split('T')[0];
    const takenToday = data.medications.filter(m => 
      m.taken.some(t => t.date === today)
    ).length;
    score += Math.min(takenToday * 3, 15);
    
    return Math.min(score, 100);
  };

  return {
    profile: data.profile || defaultProfile,
    vitals: data.vitals,
    medications: data.medications,
    appointments: data.appointments,
    updateProfile,
    addVital,
    removeVital,
    addMedication,
    removeMedication,
    markMedicationTaken,
    addAppointment,
    updateAppointment,
    removeAppointment,
    getHealthScore
  };
}
