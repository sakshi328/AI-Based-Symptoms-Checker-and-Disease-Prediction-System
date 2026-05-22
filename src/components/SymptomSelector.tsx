import { useState, useMemo, useEffect } from 'react';
import { Search, X, Check, Mic, MicOff } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { symptoms, categoryLabels, Symptom } from '@/data/symptoms';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

interface SymptomSelectorProps {
  selectedSymptoms: string[];
  onSymptomsChange: (symptoms: string[]) => void;
}

export function SymptomSelector({ selectedSymptoms, onSymptomsChange }: SymptomSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const { t } = useTranslation();

  const filteredSymptoms = useMemo(() => {
    if (!searchQuery) return symptoms;
    const query = searchQuery.toLowerCase();
    return symptoms.filter(s =>
      s.name.toLowerCase().includes(query) ||
      categoryLabels[s.category].toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const groupedSymptoms = useMemo(() => {
    const groups: Record<Symptom['category'], Symptom[]> = {
      general: [],
      respiratory: [],
      digestive: [],
      neurological: [],
      skin: [],
      musculoskeletal: [],
      urinary: [],
      cardiovascular: [],
    };

    filteredSymptoms.forEach(symptom => {
      groups[symptom.category].push(symptom);
    });

    return groups;
  }, [filteredSymptoms]);

  const toggleSymptom = (symptomId: string) => {
    if (selectedSymptoms.includes(symptomId)) {
      onSymptomsChange(selectedSymptoms.filter(id => id !== symptomId));
    } else {
      onSymptomsChange([...selectedSymptoms, symptomId]);
    }
  };

  const clearAll = () => {
    onSymptomsChange([]);
    setSearchQuery('');
  };

  const getSymptomName = (id: string) => symptoms.find(s => s.id === id)?.name || id;

  // Voice Recognition Logic
  const startListening = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } else {
      alert("Voice input is not supported in this browser.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder={t('symptom_selector_placeholder', "Search symptoms (e.g., headache, fever...)")}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-12 pr-20 h-12 text-base bg-card border-border/50 focus:border-primary/50 rounded-xl transition-all"
        />

        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <Button
            size="icon"
            variant="ghost"
            onClick={startListening}
            className={cn(
              "h-8 w-8 rounded-full transition-colors",
              isListening ? "bg-red-500/10 text-red-500 animate-pulse" : "text-muted-foreground hover:text-primary"
            )}
            title="Use Voice Input"
          >
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Selected Symptoms */}
      {selectedSymptoms.length > 0 && (
        <div className="p-4 rounded-xl bg-accent/50 border border-accent">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-foreground">
              Selected Symptoms ({selectedSymptoms.length})
            </span>
            <Button variant="ghost" size="sm" onClick={clearAll} className="text-muted-foreground hover:text-foreground h-7 text-xs">
              Clear all
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedSymptoms.map(id => (
              <Badge
                key={id}
                className="gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer rounded-full"
                onClick={() => toggleSymptom(id)}
              >
                {getSymptomName(id)}
                <X className="h-3 w-3" />
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Symptom Categories */}
      <div className="space-y-6">
        {(Object.keys(groupedSymptoms) as Symptom['category'][]).map(category => {
          const categorySymptoms = groupedSymptoms[category];
          if (categorySymptoms.length === 0) return null;

          return (
            <div key={category} className="animate-fade-in">
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full gradient-primary" />
                {t(category, categoryLabels[category])}
              </h3>
              <div className="flex flex-wrap gap-2">
                {categorySymptoms.map(symptom => {
                  const isSelected = selectedSymptoms.includes(symptom.id);
                  return (
                    <button
                      key={symptom.id}
                      onClick={() => toggleSymptom(symptom.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                        isSelected
                          ? "gradient-primary text-primary-foreground shadow-soft"
                          : "bg-card border border-border hover:border-primary/50 text-foreground hover:bg-accent"
                      )}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5" />}
                      {symptom.name}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {filteredSymptoms.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <Search className="h-12 w-12 mx-auto mb-4 opacity-30" />
          <p>No symptoms found matching "{searchQuery}"</p>
          <button
            onClick={() => setSearchQuery('')}
            className="text-primary hover:underline mt-2"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}

