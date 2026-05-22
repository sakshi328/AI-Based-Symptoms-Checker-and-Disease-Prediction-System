import { useState, useEffect } from 'react';
import { PredictionResult } from '@/utils/predictionEngine';

export interface HistoryEntry {
  id: string;
  date: string;
  timestamp: number;
  selectedSymptoms: string[];
  symptomNames: string[];
  results: {
    diseaseName: string;
    confidence: number;
    severity: 'low' | 'medium' | 'high';
    riskLevel?: 'low' | 'medium' | 'high';
  }[];
}

const STORAGE_KEY = 'medai-symptom-history';
const MAX_HISTORY_ENTRIES = 20;

export function useSymptomHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setHistory(parsed);
      }
    } catch (error) {
      console.error('Failed to load symptom history:', error);
    }
  }, []);

  // Save history to localStorage whenever it changes
  const saveHistory = (newHistory: HistoryEntry[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
      setHistory(newHistory);
    } catch (error) {
      console.error('Failed to save symptom history:', error);
    }
  };

  const addEntry = (
    selectedSymptoms: string[],
    symptomNames: string[],
    results: PredictionResult[]
  ) => {
    const newEntry: HistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      timestamp: Date.now(),
      selectedSymptoms,
      symptomNames,
      results: results.map(r => ({
        diseaseName: r.disease.name,
        confidence: r.confidence,
        severity: r.disease.severity,
        riskLevel: r.riskLevel
      }))
    };

    const updatedHistory = [newEntry, ...history].slice(0, MAX_HISTORY_ENTRIES);
    saveHistory(updatedHistory);
    return newEntry;
  };

  const removeEntry = (id: string) => {
    const updatedHistory = history.filter(entry => entry.id !== id);
    saveHistory(updatedHistory);
  };

  const clearHistory = () => {
    saveHistory([]);
  };

  return {
    history,
    addEntry,
    removeEntry,
    clearHistory
  };
}
