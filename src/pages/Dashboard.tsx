import { useState } from 'react';
import { Header } from '@/components/Header';
import { useHealthProfile } from '@/hooks/useHealthProfile';
import { VitalSignCard } from '@/components/VitalSignCard';
import { MedicationTracker } from '@/components/MedicationTracker';
import { AppointmentManager } from '@/components/AppointmentManager';
import { HealthArticleCard } from '@/components/HealthArticleCard';
import { healthArticles } from '@/data/healthArticles';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Activity, Heart, Pill, Calendar, Plus, TrendingUp } from 'lucide-react';

import { BMICalculator } from '@/components/BMICalculator';
import { WaterTracker } from '@/components/WaterTracker';

const Dashboard = () => {
  const {
    vitals, medications, appointments,
    addVital, removeVital, addMedication, removeMedication, markMedicationTaken,
    addAppointment, updateAppointment, removeAppointment, getHealthScore
  } = useHealthProfile();

  const [vitalDialog, setVitalDialog] = useState(false);
  const [newVital, setNewVital] = useState({ type: 'heart-rate' as const, value: '', unit: 'bpm', notes: '' });

  const healthScore = getHealthScore();

  const handleAddVital = () => {
    if (newVital.value) {
      addVital(newVital);
      setNewVital({ type: 'heart-rate', value: '', unit: 'bpm', notes: '' });
      setVitalDialog(false);
    }
  };

  const vitalUnits: Record<string, string> = {
    'heart-rate': 'bpm',
    'blood-pressure': 'mmHg',
    'temperature': '°F',
    'blood-sugar': 'mg/dL',
    'weight': 'kg',
    'oxygen': '%'
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">Health Dashboard</h1>
              <p className="text-muted-foreground">Track your health metrics and stay informed</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl border border-primary/20">
              <div className="text-3xl font-bold text-primary">{healthScore}</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> Health Score
              </div>
            </div>
          </div>

          <Tabs defaultValue="vitals" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 h-12">
              <TabsTrigger value="vitals" className="gap-2"><Activity className="h-4 w-4" /> Vitals</TabsTrigger>
              <TabsTrigger value="medications" className="gap-2"><Pill className="h-4 w-4" /> Medications</TabsTrigger>
              <TabsTrigger value="appointments" className="gap-2"><Calendar className="h-4 w-4" /> Appointments</TabsTrigger>
              <TabsTrigger value="articles" className="gap-2"><Heart className="h-4 w-4" /> Tips & Tools</TabsTrigger>
            </TabsList>

            <TabsContent value="vitals" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg">Vital Signs</h3>
                <Dialog open={vitalDialog} onOpenChange={setVitalDialog}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="gradient-primary text-primary-foreground">
                      <Plus className="h-4 w-4 mr-1" /> Log Vital
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Log Vital Sign</DialogTitle></DialogHeader>
                    <div className="space-y-4 pt-4">
                      <div>
                        <Label>Type</Label>
                        <Select value={newVital.type} onValueChange={v => setNewVital({ ...newVital, type: v as any, unit: vitalUnits[v] })}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="heart-rate">Heart Rate</SelectItem>
                            <SelectItem value="blood-pressure">Blood Pressure</SelectItem>
                            <SelectItem value="temperature">Temperature</SelectItem>
                            <SelectItem value="blood-sugar">Blood Sugar</SelectItem>
                            <SelectItem value="weight">Weight</SelectItem>
                            <SelectItem value="oxygen">Oxygen Saturation</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Value</Label>
                        <Input value={newVital.value} onChange={e => setNewVital({ ...newVital, value: e.target.value })} placeholder="e.g., 72" />
                      </div>
                      <Button onClick={handleAddVital} className="w-full">Save</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              {vitals.length === 0 ? (
                <div className="text-center py-12 bg-muted/30 rounded-xl border border-dashed">
                  <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">No vitals recorded yet</p>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {vitals.slice(0, 9).map(v => <VitalSignCard key={v.id} vital={v} onRemove={removeVital} />)}
                </div>
              )}
            </TabsContent>

            <TabsContent value="medications">
              <MedicationTracker medications={medications} onAdd={addMedication} onRemove={removeMedication} onMarkTaken={markMedicationTaken} />
            </TabsContent>

            <TabsContent value="appointments">
              <AppointmentManager appointments={appointments} onAdd={addAppointment} onUpdate={updateAppointment} onRemove={removeAppointment} />
            </TabsContent>

            <TabsContent value="articles" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-4">
                  <h3 className="font-semibold text-lg">Health Tips & Insights</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {healthArticles.map(article => <HealthArticleCard key={article.id} article={article} />)}
                  </div>
                </div>
                <div className="space-y-6">
                  <h3 className="font-semibold text-lg">Health Tools</h3>
                  <div className="space-y-6">
                    <BMICalculator />
                    <WaterTracker />
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
