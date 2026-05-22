import { useState } from 'react';
import { Pill, Clock, Check, Plus, Trash2, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Medication } from '@/hooks/useHealthProfile';
import { cn } from '@/lib/utils';

interface MedicationTrackerProps {
  medications: Medication[];
  onAdd: (med: Omit<Medication, 'id' | 'taken'>) => void;
  onRemove: (id: string) => void;
  onMarkTaken: (id: string, time: string) => void;
}

export function MedicationTracker({ medications, onAdd, onRemove, onMarkTaken }: MedicationTrackerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newMed, setNewMed] = useState({
    name: '',
    dosage: '',
    frequency: 'daily',
    time: ['08:00'],
    startDate: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const today = new Date().toISOString().split('T')[0];

  const handleAddMedication = () => {
    if (newMed.name && newMed.dosage) {
      onAdd(newMed);
      setNewMed({
        name: '',
        dosage: '',
        frequency: 'daily',
        time: ['08:00'],
        startDate: new Date().toISOString().split('T')[0],
        notes: ''
      });
      setIsDialogOpen(false);
    }
  };

  const isTakenToday = (med: Medication, time: string) => {
    const todayRecord = med.taken.find(t => t.date === today);
    return todayRecord?.times.includes(time) || false;
  };

  const getAdherenceRate = (med: Medication): number => {
    if (med.taken.length === 0) return 0;
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    });
    const takenDays = last7Days.filter(date => 
      med.taken.some(t => t.date === date && t.times.length > 0)
    ).length;
    return Math.round((takenDays / 7) * 100);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-lg text-foreground">
          Medications
        </h3>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gradient-primary text-primary-foreground">
              <Plus className="h-4 w-4 mr-1" />
              Add Medication
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Medication</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <Label htmlFor="med-name">Medication Name</Label>
                <Input
                  id="med-name"
                  value={newMed.name}
                  onChange={e => setNewMed({ ...newMed, name: e.target.value })}
                  placeholder="e.g., Metformin"
                />
              </div>
              <div>
                <Label htmlFor="med-dosage">Dosage</Label>
                <Input
                  id="med-dosage"
                  value={newMed.dosage}
                  onChange={e => setNewMed({ ...newMed, dosage: e.target.value })}
                  placeholder="e.g., 500mg"
                />
              </div>
              <div>
                <Label htmlFor="med-time">Time</Label>
                <Input
                  id="med-time"
                  type="time"
                  value={newMed.time[0]}
                  onChange={e => setNewMed({ ...newMed, time: [e.target.value] })}
                />
              </div>
              <div>
                <Label htmlFor="med-notes">Notes (optional)</Label>
                <Input
                  id="med-notes"
                  value={newMed.notes}
                  onChange={e => setNewMed({ ...newMed, notes: e.target.value })}
                  placeholder="e.g., Take with food"
                />
              </div>
              <Button onClick={handleAddMedication} className="w-full">
                Add Medication
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {medications.length === 0 ? (
        <div className="text-center py-8 bg-muted/30 rounded-xl border border-dashed border-border">
          <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No medications added yet</p>
          <p className="text-sm text-muted-foreground">Add your medications to track adherence</p>
        </div>
      ) : (
        <div className="space-y-3">
          {medications.map(med => {
            const adherence = getAdherenceRate(med);
            
            return (
              <div 
                key={med.id} 
                className="bg-card rounded-xl border border-border/50 p-4 hover:shadow-soft transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Pill className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{med.name}</h4>
                      <p className="text-sm text-muted-foreground">{med.dosage}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => onRemove(med.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {med.time.join(', ')}
                  </div>
                  <Badge 
                    variant={adherence >= 80 ? "default" : adherence >= 50 ? "secondary" : "destructive"}
                    className="text-xs"
                  >
                    {adherence}% adherence
                  </Badge>
                </div>

                <div className="flex items-center gap-2">
                  {med.time.map(time => {
                    const taken = isTakenToday(med, time);
                    return (
                      <Button
                        key={time}
                        variant={taken ? "default" : "outline"}
                        size="sm"
                        onClick={() => !taken && onMarkTaken(med.id, time)}
                        disabled={taken}
                        className={cn(
                          "flex-1",
                          taken && "bg-success text-success-foreground"
                        )}
                      >
                        {taken ? (
                          <>
                            <Check className="h-4 w-4 mr-1" />
                            Taken at {time}
                          </>
                        ) : (
                          <>
                            <Bell className="h-4 w-4 mr-1" />
                            Mark {time} taken
                          </>
                        )}
                      </Button>
                    );
                  })}
                </div>

                {med.notes && (
                  <p className="text-xs text-muted-foreground mt-2 italic">
                    Note: {med.notes}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
