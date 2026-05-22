import { Header } from '@/components/Header';
import { EmergencySOS } from '@/components/EmergencySOS';
import { FirstAidCard } from '@/components/FirstAidCard';
import { firstAidGuides } from '@/data/healthArticles';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle, BookOpen } from 'lucide-react';

const Emergency = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">Emergency & First Aid</h1>
            <p className="text-muted-foreground">Quick access to emergency contacts and first aid guides</p>
          </div>

          <Tabs defaultValue="sos" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 h-12">
              <TabsTrigger value="sos" className="gap-2"><AlertTriangle className="h-4 w-4" /> Emergency SOS</TabsTrigger>
              <TabsTrigger value="firstaid" className="gap-2"><BookOpen className="h-4 w-4" /> First Aid Guides</TabsTrigger>
            </TabsList>

            <TabsContent value="sos">
              <EmergencySOS />
            </TabsContent>

            <TabsContent value="firstaid">
              <div className="space-y-3">
                {firstAidGuides.map(guide => <FirstAidCard key={guide.id} guide={guide} />)}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Emergency;
