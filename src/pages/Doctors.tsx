import { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Star, MapPin, ExternalLink } from 'lucide-react';
import { Header } from '@/components/Header';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DoctorCard } from '@/components/DoctorCard';
import { nearbyDoctors } from '@/data/symptoms';

const DoctorsPage = () => {
  const { state } = useLocation();
  const initialSpecialty = state?.specialty || 'All';

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialty !== 'All' ? initialSpecialty : 'All');

  const specialties = ['All', ...Array.from(new Set(nearbyDoctors.map(d => d.specialty)))];

  const filteredDoctors = useMemo(() => {
    return nearbyDoctors.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSpecialty = selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty;

      return matchesSearch && matchesSpecialty;
    });
  }, [searchTerm, selectedSpecialty]);

  const handleGoogleMapsSearch = () => {
    const query = selectedSpecialty === 'All' ? 'Doctors near me' : `${selectedSpecialty} near me`;
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8 animate-fade-in">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">
              Find Specialist Doctors
            </h1>
            <p className="text-muted-foreground">
              Discover top-rated medical professionals in your area or search nearby.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {initialSpecialty !== 'All' && selectedSpecialty === initialSpecialty && (
              <Badge variant="secondary" className="px-3 py-1 text-sm bg-primary/10 text-primary border-primary/20">
                Filtered for: {initialSpecialty}
              </Badge>
            )}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="grid gap-4 md:grid-cols-[2fr,1fr] mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search details by name, specialty, or hospital..."
              className="pl-10 h-12 bg-card"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-2 w-full">
            <select
              className="h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:opacity-50"
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
            >
              {specialties.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr,350px] gap-8">

          {/* Doctor List */}
          <div className="space-y-6 order-2 lg:order-1">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                {filteredDoctors.length} {filteredDoctors.length === 1 ? 'Doctor' : 'Doctors'} Found
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
              {filteredDoctors.map((doctor, index) => (
                <DoctorCard key={index} doctor={doctor} />
              ))}
            </div>

            {filteredDoctors.length === 0 && (
              <div className="text-center py-12 border border-dashed rounded-xl">
                <p className="text-muted-foreground mb-4">No doctors found in our partner network matching your criteria.</p>
                <Button
                  variant="outline"
                  onClick={handleGoogleMapsSearch}
                >
                  Search on Google Maps Instead
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:block order-1 lg:order-2">

            {/* Find Nearby Card */}
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20 sticky top-24">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Search Nearby</h3>
                  <p className="text-xs text-muted-foreground">Use Google Maps</p>
                </div>
              </div>

              <p className="text-sm text-foreground/80 mb-6 leading-relaxed">
                Can't find what you're looking for? Search for
                <span className="font-bold text-primary mx-1">
                  {selectedSpecialty === 'All' ? 'Doctors' : selectedSpecialty}s
                </span>
                near your current location directly on Google Maps.
              </p>

              <Button
                onClick={handleGoogleMapsSearch}
                className="w-full gradient-primary text-primary-foreground shadow-glow"
              >
                Open Google Maps <ExternalLink className="h-4 w-4 ml-2" />
              </Button>
            </div>

            {/* Pro Tip */}
            <div className="bg-card rounded-xl p-5 border border-border/50 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <h4 className="font-semibold text-sm">Patient Tip</h4>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Always verify the doctor's credentials and reviews before booking an appointment. Our partner doctors are verified, but external searches may vary.
              </p>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
};

export default DoctorsPage;

