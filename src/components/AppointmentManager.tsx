import { useState } from 'react';
import { Calendar, Clock, MapPin, Plus, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Appointment } from '@/hooks/useHealthProfile';
import { cn } from '@/lib/utils';

interface AppointmentManagerProps {
  appointments: Appointment[];
  onAdd: (apt: Omit<Appointment, 'id' | 'status'>) => void;
  onUpdate: (id: string, updates: Partial<Appointment>) => void;
  onRemove: (id: string) => void;
}

export function AppointmentManager({ appointments, onAdd, onUpdate, onRemove }: AppointmentManagerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newApt, setNewApt] = useState({
    doctorName: '',
    specialty: '',
    date: '',
    time: '',
    location: '',
    notes: ''
  });

  const handleAddAppointment = () => {
    if (newApt.doctorName && newApt.date && newApt.time) {
      onAdd(newApt);
      setNewApt({
        doctorName: '',
        specialty: '',
        date: '',
        time: '',
        location: '',
        notes: ''
      });
      setIsDialogOpen(false);
    }
  };

  const upcomingAppointments = appointments
    .filter(a => a.status === 'upcoming')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const pastAppointments = appointments.filter(a => a.status !== 'upcoming');

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-lg text-foreground">
          Appointments
        </h3>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gradient-primary text-primary-foreground">
              <Plus className="h-4 w-4 mr-1" />
              Book Appointment
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Book New Appointment</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <Label htmlFor="apt-doctor">Doctor Name</Label>
                <Input
                  id="apt-doctor"
                  value={newApt.doctorName}
                  onChange={e => setNewApt({ ...newApt, doctorName: e.target.value })}
                  placeholder="Dr. Smith"
                />
              </div>
              <div>
                <Label htmlFor="apt-specialty">Specialty</Label>
                <Input
                  id="apt-specialty"
                  value={newApt.specialty}
                  onChange={e => setNewApt({ ...newApt, specialty: e.target.value })}
                  placeholder="Cardiologist"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="apt-date">Date</Label>
                  <Input
                    id="apt-date"
                    type="date"
                    value={newApt.date}
                    onChange={e => setNewApt({ ...newApt, date: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="apt-time">Time</Label>
                  <Input
                    id="apt-time"
                    type="time"
                    value={newApt.time}
                    onChange={e => setNewApt({ ...newApt, time: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="apt-location">Location</Label>
                <Input
                  id="apt-location"
                  value={newApt.location}
                  onChange={e => setNewApt({ ...newApt, location: e.target.value })}
                  placeholder="City Medical Center"
                />
              </div>
              <div>
                <Label htmlFor="apt-notes">Notes (optional)</Label>
                <Input
                  id="apt-notes"
                  value={newApt.notes}
                  onChange={e => setNewApt({ ...newApt, notes: e.target.value })}
                  placeholder="Bring test reports"
                />
              </div>
              <Button onClick={handleAddAppointment} className="w-full">
                Book Appointment
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Upcoming Appointments */}
      <div>
        <h4 className="text-sm font-medium text-muted-foreground mb-3">Upcoming</h4>
        {upcomingAppointments.length === 0 ? (
          <div className="text-center py-6 bg-muted/30 rounded-xl border border-dashed border-border">
            <Calendar className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No upcoming appointments</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingAppointments.map(apt => (
              <div 
                key={apt.id}
                className="bg-card rounded-xl border border-border/50 p-4 hover:shadow-soft transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-foreground">{apt.doctorName}</h4>
                    <p className="text-sm text-primary">{apt.specialty}</p>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-success hover:text-success hover:bg-success/10"
                      onClick={() => onUpdate(apt.id, { status: 'completed' })}
                      title="Mark as completed"
                    >
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => onUpdate(apt.id, { status: 'cancelled' })}
                      title="Cancel"
                    >
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    {formatDate(apt.date)}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {apt.time}
                  </div>
                  {apt.location && (
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" />
                      {apt.location}
                    </div>
                  )}
                </div>

                {apt.notes && (
                  <p className="text-xs text-muted-foreground mt-2 italic">
                    Note: {apt.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Appointments */}
      {pastAppointments.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-muted-foreground mb-3">Past</h4>
          <div className="space-y-2">
            {pastAppointments.slice(0, 5).map(apt => (
              <div 
                key={apt.id}
                className={cn(
                  "flex items-center justify-between p-3 rounded-lg border",
                  apt.status === 'completed' 
                    ? "bg-success/5 border-success/20"
                    : "bg-muted/30 border-border/50"
                )}
              >
                <div className="flex items-center gap-3">
                  <Badge 
                    variant={apt.status === 'completed' ? "default" : "secondary"}
                    className={cn(
                      "text-xs",
                      apt.status === 'completed' && "bg-success"
                    )}
                  >
                    {apt.status}
                  </Badge>
                  <div>
                    <span className="text-sm font-medium text-foreground">{apt.doctorName}</span>
                    <span className="text-sm text-muted-foreground ml-2">· {formatDate(apt.date)}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => onRemove(apt.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
