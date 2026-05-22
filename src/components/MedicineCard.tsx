import { Pill, AlertCircle } from 'lucide-react';
import { Medicine } from '@/data/symptoms';

interface MedicineCardProps {
  medicine: Medicine;
}

export function MedicineCard({ medicine }: MedicineCardProps) {
  return (
    <div className="bg-accent/30 rounded-lg p-4 border border-border/30">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Pill className="h-4 w-4 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h5 className="font-medium text-foreground text-sm">{medicine.name}</h5>
          <p className="text-xs text-primary font-medium">{medicine.type}</p>
          <p className="text-xs text-muted-foreground mt-1">
            <span className="font-medium">Dosage:</span> {medicine.dosage}
          </p>
          {medicine.note && (
            <div className="flex items-start gap-1.5 mt-2 text-xs text-amber-600 dark:text-amber-400">
              <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
              <span>{medicine.note}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
