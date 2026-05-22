import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface BodyRegion {
  id: string;
  name: string;
  symptoms: string[];
  path: string;
  position: { x: number; y: number };
}

const bodyRegions: BodyRegion[] = [
  { 
    id: 'head', 
    name: 'Head', 
    symptoms: ['headache', 'migraine', 'dizziness', 'light-sensitivity', 'blurred-vision', 'confusion'],
    path: '',
    position: { x: 50, y: 8 }
  },
  { 
    id: 'throat', 
    name: 'Throat & Neck', 
    symptoms: ['sore-throat', 'swelling'],
    path: '',
    position: { x: 50, y: 18 }
  },
  { 
    id: 'chest', 
    name: 'Chest', 
    symptoms: ['chest-pain', 'chest-tightness', 'palpitations', 'shortness-breath', 'cough', 'wheezing'],
    path: '',
    position: { x: 50, y: 30 }
  },
  { 
    id: 'abdomen', 
    name: 'Abdomen', 
    symptoms: ['stomach-pain', 'nausea', 'vomiting', 'bloating', 'abdominal-cramps'],
    path: '',
    position: { x: 50, y: 45 }
  },
  { 
    id: 'pelvis', 
    name: 'Pelvis & Lower', 
    symptoms: ['pelvic-pain', 'burning-urination', 'frequent-urination', 'blood-urine'],
    path: '',
    position: { x: 50, y: 58 }
  },
  { 
    id: 'left-arm', 
    name: 'Left Arm', 
    symptoms: ['joint-pain', 'muscle-pain', 'numbness', 'weakness'],
    path: '',
    position: { x: 22, y: 42 }
  },
  { 
    id: 'right-arm', 
    name: 'Right Arm', 
    symptoms: ['joint-pain', 'muscle-pain', 'numbness', 'weakness'],
    path: '',
    position: { x: 78, y: 42 }
  },
  { 
    id: 'left-leg', 
    name: 'Left Leg', 
    symptoms: ['joint-pain', 'swollen-ankles', 'muscle-pain', 'stiffness'],
    path: '',
    position: { x: 40, y: 78 }
  },
  { 
    id: 'right-leg', 
    name: 'Right Leg', 
    symptoms: ['joint-pain', 'swollen-ankles', 'muscle-pain', 'stiffness'],
    path: '',
    position: { x: 60, y: 78 }
  },
  { 
    id: 'skin', 
    name: 'Skin (General)', 
    symptoms: ['rash', 'itching', 'hives', 'redness', 'petechiae', 'sweating'],
    path: '',
    position: { x: 85, y: 30 }
  },
  { 
    id: 'general', 
    name: 'Whole Body', 
    symptoms: ['fever', 'fatigue', 'weakness', 'chills', 'body-ache', 'weight-loss', 'dehydration'],
    path: '',
    position: { x: 15, y: 30 }
  }
];

interface BodyMapProps {
  selectedSymptoms: string[];
  onSymptomToggle: (symptomId: string) => void;
}

export function BodyMap({ selectedSymptoms, onSymptomToggle }: BodyMapProps) {
  const [selectedRegion, setSelectedRegion] = useState<BodyRegion | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const getRegionSymptomCount = (region: BodyRegion) => {
    return region.symptoms.filter(s => selectedSymptoms.includes(s)).length;
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Body Outline */}
      <div className="relative w-full lg:w-1/2 aspect-[3/4] bg-muted/30 rounded-2xl border border-border/50 overflow-hidden">
        {/* Simple body silhouette using positioned buttons */}
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Body outline */}
          <ellipse cx="50" cy="10" rx="8" ry="8" className="fill-muted stroke-border" strokeWidth="0.5" />
          <rect x="44" y="16" width="12" height="6" className="fill-muted stroke-border" strokeWidth="0.5" rx="2" />
          <ellipse cx="50" cy="35" rx="14" ry="16" className="fill-muted stroke-border" strokeWidth="0.5" />
          <ellipse cx="50" cy="55" rx="10" ry="10" className="fill-muted stroke-border" strokeWidth="0.5" />
          <rect x="22" cy="25" width="8" height="30" className="fill-muted stroke-border" strokeWidth="0.5" rx="4" transform="rotate(-15 26 40)" />
          <rect x="70" cy="25" width="8" height="30" className="fill-muted stroke-border" strokeWidth="0.5" rx="4" transform="rotate(15 74 40)" />
          <rect x="40" cy="62" width="8" height="32" className="fill-muted stroke-border" strokeWidth="0.5" rx="4" />
          <rect x="52" cy="62" width="8" height="32" className="fill-muted stroke-border" strokeWidth="0.5" rx="4" />
        </svg>

        {/* Clickable regions */}
        {bodyRegions.map(region => {
          const count = getRegionSymptomCount(region);
          const isSelected = selectedRegion?.id === region.id;
          const isHovered = hoveredRegion === region.id;
          
          return (
            <button
              key={region.id}
              onClick={() => setSelectedRegion(isSelected ? null : region)}
              onMouseEnter={() => setHoveredRegion(region.id)}
              onMouseLeave={() => setHoveredRegion(null)}
              className={cn(
                "absolute transform -translate-x-1/2 -translate-y-1/2 z-10",
                "w-8 h-8 rounded-full border-2 transition-all duration-200",
                "flex items-center justify-center text-xs font-bold",
                isSelected 
                  ? "bg-primary border-primary text-primary-foreground scale-125 shadow-glow"
                  : count > 0
                    ? "bg-destructive/20 border-destructive text-destructive"
                    : isHovered
                      ? "bg-primary/20 border-primary text-primary scale-110"
                      : "bg-card border-border text-muted-foreground hover:border-primary"
              )}
              style={{ 
                left: `${region.position.x}%`, 
                top: `${region.position.y}%` 
              }}
              title={region.name}
            >
              {count > 0 ? count : ''}
            </button>
          );
        })}

        {/* Region label tooltip */}
        {hoveredRegion && !selectedRegion && (
          <div 
            className="absolute bg-card border border-border rounded-lg px-3 py-1.5 shadow-lg z-20 pointer-events-none"
            style={{
              left: `${bodyRegions.find(r => r.id === hoveredRegion)?.position.x}%`,
              top: `${(bodyRegions.find(r => r.id === hoveredRegion)?.position.y || 0) - 8}%`,
              transform: 'translate(-50%, -100%)'
            }}
          >
            <span className="text-sm font-medium text-foreground">
              {bodyRegions.find(r => r.id === hoveredRegion)?.name}
            </span>
          </div>
        )}
      </div>

      {/* Symptom Selection Panel */}
      <div className="flex-1 min-h-[300px]">
        {selectedRegion ? (
          <div className="bg-card rounded-xl border border-border/50 p-4 h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-lg text-foreground">
                {selectedRegion.name}
              </h3>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setSelectedRegion(null)}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Select symptoms you're experiencing in this area:
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedRegion.symptoms.map(symptomId => {
                const isSelected = selectedSymptoms.includes(symptomId);
                const symptomName = symptomId.split('-').map(w => 
                  w.charAt(0).toUpperCase() + w.slice(1)
                ).join(' ');
                
                return (
                  <Badge
                    key={symptomId}
                    variant={isSelected ? "default" : "outline"}
                    className={cn(
                      "cursor-pointer transition-all px-3 py-1.5",
                      isSelected 
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "hover:bg-muted"
                    )}
                    onClick={() => onSymptomToggle(symptomId)}
                  >
                    {symptomName}
                  </Badge>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="bg-muted/30 rounded-xl border border-dashed border-border p-6 h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-2xl">👆</span>
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">
              Select a Body Region
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              Click on any highlighted point on the body diagram to select symptoms 
              for that specific area.
            </p>
          </div>
        )}

        {/* Selected symptoms summary */}
        {selectedSymptoms.length > 0 && (
          <div className="mt-4 p-4 bg-primary/5 rounded-xl border border-primary/20">
            <h4 className="text-sm font-medium text-foreground mb-2">
              Selected Symptoms ({selectedSymptoms.length})
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedSymptoms.slice(0, 8).map(symptomId => (
                <Badge key={symptomId} variant="secondary" className="text-xs">
                  {symptomId.split('-').map(w => 
                    w.charAt(0).toUpperCase() + w.slice(1)
                  ).join(' ')}
                </Badge>
              ))}
              {selectedSymptoms.length > 8 && (
                <Badge variant="outline" className="text-xs">
                  +{selectedSymptoms.length - 8} more
                </Badge>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
