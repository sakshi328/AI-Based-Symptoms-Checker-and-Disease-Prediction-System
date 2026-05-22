import { Trash2, History, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { HistoryCard } from '@/components/HistoryCard';
import { useSymptomHistory } from '@/hooks/useSymptomHistory';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const HistoryPage = () => {
  const { history, removeEntry, clearHistory } = useSymptomHistory();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
                Symptom History
              </h1>
              <p className="text-muted-foreground">
                Track your previous symptom checks and health queries
              </p>
            </div>
            
            {history.length > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear All
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Clear all history?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. All your symptom check history will be permanently deleted.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={clearHistory} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                      Delete All
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>

          {/* Info Banner */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/50 border border-border/50 mb-8">
            <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <p>Your symptom history is stored locally in your browser. It will be available even after you close the app, but clearing your browser data will remove it.</p>
            </div>
          </div>

          {/* History Cards */}
          {history.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {history.map((entry) => (
                <HistoryCard 
                  key={entry.id} 
                  entry={entry} 
                  onDelete={removeEntry} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 px-8 bg-card rounded-2xl border border-border/50">
              <div className="h-16 w-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-6">
                <History className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No History Yet</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Your symptom check history will appear here. Start by checking your symptoms to build your health tracking timeline.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HistoryPage;
