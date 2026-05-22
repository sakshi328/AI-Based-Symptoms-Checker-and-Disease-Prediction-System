import { MapPin, Phone, Star, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Doctor } from '@/data/symptoms';

interface DoctorCardProps {
  doctor: Doctor;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <div className="bg-card rounded-xl border border-border/50 p-5 hover:shadow-soft transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-foreground">{doctor.name}</h4>
          <p className="text-sm text-primary font-medium">{doctor.specialty}</p>
        </div>
        <div className="flex items-center gap-1 bg-accent/50 px-2 py-1 rounded-full">
          <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-medium text-foreground">{doctor.rating}</span>
        </div>
      </div>
      
      <p className="text-sm text-muted-foreground mb-2">{doctor.hospital}</p>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span>{doctor.address}</span>
          <span className="text-primary font-medium">({doctor.distance})</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="h-3.5 w-3.5" />
          <span>{doctor.phone}</span>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Available Slots:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {doctor.availableSlots.map((slot, index) => (
            <span 
              key={index}
              className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
            >
              {slot}
            </span>
          ))}
        </div>
      </div>
      
      <Button 
        variant="outline" 
        size="sm" 
        className="w-full"
        onClick={() => window.open(`tel:${doctor.phone.replace(/\s/g, '')}`, '_self')}
      >
        <Phone className="h-4 w-4 mr-2" />
        Book Appointment
      </Button>
    </div>
  );
}
