import { AlertTriangle, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';
import { FirstAidGuide } from '@/data/healthArticles';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface FirstAidCardProps {
  guide: FirstAidGuide;
}

export function FirstAidCard({ guide }: FirstAidCardProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className={cn(
          "bg-card rounded-xl border p-4 cursor-pointer hover:shadow-soft transition-all hover:-translate-y-0.5",
          guide.emergency 
            ? "border-destructive/30 bg-destructive/5" 
            : "border-border/50"
        )}>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className={cn(
                "p-2 rounded-lg",
                guide.emergency ? "bg-destructive/10" : "bg-primary/10"
              )}>
                <AlertTriangle className={cn(
                  "h-5 w-5",
                  guide.emergency ? "text-destructive" : "text-primary"
                )} />
              </div>
              <div>
                <h4 className="font-medium text-foreground">{guide.title}</h4>
                {guide.emergency && (
                  <Badge variant="destructive" className="mt-1 text-xs">
                    Emergency
                  </Badge>
                )}
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>
      </DialogTrigger>
      
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            {guide.emergency && (
              <Badge variant="destructive">Emergency Procedure</Badge>
            )}
          </div>
          <DialogTitle className="text-xl flex items-center gap-2">
            <AlertTriangle className={cn(
              "h-5 w-5",
              guide.emergency ? "text-destructive" : "text-primary"
            )} />
            {guide.title}
          </DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-6">
            {/* Steps */}
            <div>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success" />
                Step-by-Step Instructions
              </h3>
              <ol className="space-y-3">
                {guide.steps.map((step, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-medium flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-foreground pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Warnings */}
            <div className="bg-warning/10 border border-warning/30 rounded-lg p-4">
              <h3 className="font-semibold text-warning mb-2 flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Important Warnings
              </h3>
              <ul className="space-y-2">
                {guide.warnings.map((warning, idx) => (
                  <li key={idx} className="text-sm text-foreground flex gap-2">
                    <span className="text-warning">•</span>
                    {warning}
                  </li>
                ))}
              </ul>
            </div>

            {/* When to Seek Help */}
            <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
              <h3 className="font-semibold text-destructive mb-2 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                When to Seek Professional Help
              </h3>
              <ul className="space-y-2">
                {guide.whenToSeekHelp.map((item, idx) => (
                  <li key={idx} className="text-sm text-foreground flex gap-2">
                    <span className="text-destructive">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Disclaimer */}
            <div className="text-xs text-muted-foreground p-3 bg-muted/50 rounded-lg">
              <strong>Disclaimer:</strong> This information is for educational purposes only and should not replace professional medical training. 
              Always call emergency services for life-threatening situations.
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
