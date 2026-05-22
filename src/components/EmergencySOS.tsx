import { Phone, AlertTriangle, Heart, Building2, Skull, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { emergencyContacts, nearbyHospitals } from '@/data/emergencyData';
import { cn } from '@/lib/utils';

const iconMap: Record<string, typeof Phone> = {
  'siren': AlertTriangle,
  'skull': Skull,
  'heart': Heart,
  'stethoscope': Stethoscope
};

export function EmergencySOS() {
  const handleCall = (number: string) => {
    window.open(`tel:${number}`, '_self');
  };

  return (
    <div className="space-y-6">
      {/* Emergency Alert */}
      <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-6 w-6 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-destructive">Emergency Notice</h3>
            <p className="text-sm text-destructive/80 mt-1">
              If you or someone else is in immediate danger, call emergency services (911) immediately. 
              This app is for informational purposes only.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Dial Buttons */}
      <div>
        <h3 className="font-display font-semibold text-lg text-foreground mb-4">
          Emergency Contacts
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {emergencyContacts.map(contact => {
            const Icon = iconMap[contact.icon] || Phone;
            const isMain = contact.id === 'emergency';
            
            return (
              <Button
                key={contact.id}
                onClick={() => handleCall(contact.number)}
                className={cn(
                  "h-auto py-4 flex flex-col items-center gap-2",
                  isMain 
                    ? "col-span-2 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                    : "bg-card hover:bg-muted border border-border text-foreground"
                )}
              >
                <div className={cn(
                  "p-3 rounded-full",
                  isMain ? "bg-destructive-foreground/20" : "bg-primary/10"
                )}>
                  <Icon className={cn(
                    "h-6 w-6",
                    isMain ? "text-destructive-foreground" : "text-primary"
                  )} />
                </div>
                <div className="text-center">
                  <div className="font-semibold">{contact.name}</div>
                  <div className={cn(
                    "text-lg font-bold",
                    isMain ? "text-destructive-foreground" : "text-primary"
                  )}>
                    {contact.number}
                  </div>
                  <div className={cn(
                    "text-xs mt-1",
                    isMain ? "text-destructive-foreground/70" : "text-muted-foreground"
                  )}>
                    {contact.description}
                  </div>
                </div>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Nearby Hospitals */}
      <div>
        <h3 className="font-display font-semibold text-lg text-foreground mb-4">
          Nearby Hospitals
        </h3>
        <div className="space-y-3">
          {nearbyHospitals.map(hospital => (
            <div 
              key={hospital.id}
              className="bg-card rounded-xl border border-border/50 p-4 hover:shadow-soft transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{hospital.name}</h4>
                    <p className="text-sm text-muted-foreground">{hospital.address}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-primary">{hospital.distance}</div>
                  {hospital.emergencyOpen && (
                    <span className="text-xs text-success">● ER Open</span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {hospital.specialties.slice(0, 3).map(specialty => (
                  <span 
                    key={specialty}
                    className="text-xs px-2 py-0.5 bg-muted rounded-full text-muted-foreground"
                  >
                    {specialty}
                  </span>
                ))}
                {hospital.specialties.length > 3 && (
                  <span className="text-xs px-2 py-0.5 bg-muted rounded-full text-muted-foreground">
                    +{hospital.specialties.length - 3} more
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleCall(hospital.phone)}
                >
                  <Phone className="h-4 w-4 mr-1" />
                  Call
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  className="flex-1 gradient-primary text-primary-foreground"
                  onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(hospital.address)}`, '_blank')}
                >
                  Get Directions
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
