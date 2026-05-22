import { Heart, Thermometer, Activity, Droplet, Scale, Wind, Trash2 } from 'lucide-react';
import { VitalSign } from '@/hooks/useHealthProfile';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface VitalSignCardProps {
  vital: VitalSign;
  onRemove?: (id: string) => void;
}

const vitalConfig: Record<VitalSign['type'], { 
  icon: typeof Heart; 
  label: string; 
  color: string;
  normalRange?: string;
}> = {
  'blood-pressure': { 
    icon: Activity, 
    label: 'Blood Pressure', 
    color: 'text-rose-500',
    normalRange: '120/80 mmHg'
  },
  'heart-rate': { 
    icon: Heart, 
    label: 'Heart Rate', 
    color: 'text-red-500',
    normalRange: '60-100 bpm'
  },
  'temperature': { 
    icon: Thermometer, 
    label: 'Temperature', 
    color: 'text-orange-500',
    normalRange: '97-99°F'
  },
  'blood-sugar': { 
    icon: Droplet, 
    label: 'Blood Sugar', 
    color: 'text-purple-500',
    normalRange: '70-100 mg/dL (fasting)'
  },
  'weight': { 
    icon: Scale, 
    label: 'Weight', 
    color: 'text-blue-500',
    normalRange: undefined
  },
  'oxygen': { 
    icon: Wind, 
    label: 'Oxygen Saturation', 
    color: 'text-cyan-500',
    normalRange: '95-100%'
  }
};

export function VitalSignCard({ vital, onRemove }: VitalSignCardProps) {
  const config = vitalConfig[vital.type];
  const Icon = config.icon;

  return (
    <div className="bg-card rounded-xl border border-border/50 p-4 hover:shadow-soft transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={cn("p-2 rounded-lg bg-muted", config.color)}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-medium text-foreground">{config.label}</h4>
            <p className="text-xs text-muted-foreground">{vital.date}</p>
          </div>
        </div>
        {onRemove && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => onRemove(vital.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
      
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-foreground">{vital.value}</span>
        <span className="text-sm text-muted-foreground">{vital.unit}</span>
      </div>
      
      {config.normalRange && (
        <p className="text-xs text-muted-foreground mt-2">
          Normal: {config.normalRange}
        </p>
      )}
      
      {vital.notes && (
        <p className="text-sm text-muted-foreground mt-2 italic">
          "{vital.notes}"
        </p>
      )}
    </div>
  );
}
