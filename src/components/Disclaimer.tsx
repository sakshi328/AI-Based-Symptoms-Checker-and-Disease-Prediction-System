import { AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface DisclaimerProps {
  variant?: 'default' | 'compact';
}

export function Disclaimer({ variant = 'default' }: DisclaimerProps) {
  if (variant === 'compact') {
    return (
      <div className="text-center text-sm text-muted-foreground py-4 px-6 bg-muted/50 rounded-lg">
        <AlertTriangle className="inline-block h-4 w-4 mr-1 -mt-0.5" />
        Educational & demonstration purposes only. Not for medical diagnosis.
      </div>
    );
  }

  return (
    <Alert className="border-warning/30 bg-warning/5">
      <AlertTriangle className="h-5 w-5 text-warning" />
      <AlertDescription className="text-foreground/80">
        <strong className="text-foreground">Important Disclaimer:</strong> This application is for 
        <strong> educational and demonstration purposes only</strong>. It does not provide real medical 
        diagnosis, treatment, or advice. Always consult qualified healthcare professionals for any 
        health-related concerns. The predictions shown are simulated using mock data for academic purposes.
      </AlertDescription>
    </Alert>
  );
}
