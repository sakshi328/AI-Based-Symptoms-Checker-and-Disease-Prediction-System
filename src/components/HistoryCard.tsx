import { Calendar, Trash2, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HistoryEntry } from '@/hooks/useSymptomHistory';

interface HistoryCardProps {
  entry: HistoryEntry;
  onDelete: (id: string) => void;
}

export function HistoryCard({ entry, onDelete }: HistoryCardProps) {
  const getSeverityClass = (severity: 'low' | 'medium' | 'high') => {
    switch (severity) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-success text-success-foreground';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border/50 p-5 hover:shadow-soft transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{entry.date}</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(entry.id)}
          className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-foreground mb-2">Symptoms Checked:</h4>
        <div className="flex flex-wrap gap-1.5">
          {entry.symptomNames.slice(0, 5).map((symptom, index) => (
            <span
              key={index}
              className="text-xs bg-accent px-2 py-1 rounded-full text-muted-foreground"
            >
              {symptom}
            </span>
          ))}
          {entry.symptomNames.length > 5 && (
            <span className="text-xs bg-accent px-2 py-1 rounded-full text-muted-foreground">
              +{entry.symptomNames.length - 5} more
            </span>
          )}
        </div>
      </div>

      {entry.results.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-foreground mb-2">Predictions:</h4>
          <div className="space-y-2">
            {entry.results.slice(0, 3).map((result, index) => (
              <div
                key={index}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3 text-primary" />
                  <span className="text-foreground">{result.diseaseName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">{result.confidence}%</span>

                  {result.riskLevel === 'high' && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-destructive text-destructive-foreground animate-pulse-subtle">
                      HIGH RISK
                    </span>
                  )}

                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${getSeverityClass(result.severity)}`}>
                    {result.severity}
                  </span>
                </div>
              </div>
            ))}
            {entry.results.length > 3 && (
              <p className="text-xs text-muted-foreground">
                +{entry.results.length - 3} more conditions
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
