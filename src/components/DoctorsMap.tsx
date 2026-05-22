import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Doctor } from '@/data/symptoms';
import { Icon } from 'leaflet';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

// Fix icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});

interface DoctorsMapProps {
    doctors: Doctor[];
    selectedSpecialty?: string;
}

export function DoctorsMap({ doctors }: DoctorsMapProps) {
    const defaultPosition: [number, number] = [28.6139, 77.2090]; // New Delhi

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between bg-card p-4 rounded-xl border border-border/50 shadow-sm">
                <h3 className="font-semibold text-foreground">Nearby Specialists</h3>
                <Button variant="outline" size="sm" disabled>
                    <MapPin className="h-4 w-4 mr-2" />
                    Locating...
                </Button>
            </div>

            <div className="h-[400px] w-full rounded-2xl overflow-hidden border border-border shadow-inner z-0 relative">
                <MapContainer
                    center={defaultPosition}
                    zoom={13}
                    style={{ height: '100%', width: '100%' }}
                >
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; OpenStreetMap contributors'
                    />
                    {doctors.map((doctor, idx) => (
                        <Marker key={idx} position={[defaultPosition[0] + (Math.random() * 0.05 - 0.025), defaultPosition[1] + (Math.random() * 0.05 - 0.025)]}>
                            <Popup>
                                <div className="p-1">
                                    <strong>{doctor.name}</strong><br />
                                    <span className="text-xs text-muted-foreground">{doctor.specialty}</span>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
}
