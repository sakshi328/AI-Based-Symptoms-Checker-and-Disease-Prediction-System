import {
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Stethoscope,
  Shield,
  ChevronDown,
  ChevronUp,
  Brain
} from 'lucide-react';
import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PredictionResult } from '@/utils/predictionEngine';
import { symptoms } from '@/data/symptoms';
import { cn } from '@/lib/utils';

interface DiseaseCardProps {
  result: PredictionResult;
  index: number;
}

export function DiseaseCard({ result, index }: DiseaseCardProps) {
  const [expanded, setExpanded] = useState(index === 0);
  const { disease, confidence, matchedSymptoms, riskLevel, reasoning } = result;

  const getSeverityConfig = (level: typeof riskLevel) => {
    switch (level) {
      case 'high':
        return {
          icon: AlertCircle,
          label: 'High Priority',
          className: 'bg-destructive/10 text-destructive border-destructive/20',
          iconClass: 'text-destructive'
        };
      case 'medium':
        return {
          icon: AlertTriangle,
          label: 'Moderate Risk',
          className: 'bg-warning/10 text-warning border-warning/20',
          iconClass: 'text-warning'
        };
      case 'low':
        return {
          icon: CheckCircle2,
          label: 'Low Severity',
          className: 'bg-success/10 text-success border-success/20',
          iconClass: 'text-success'
        };
      default:
        return {
          icon: CheckCircle2,
          label: 'Unknown',
          className: 'bg-muted text-muted-foreground',
          iconClass: 'text-muted-foreground'
        };
    }
  };

  const severityConfig = getSeverityConfig(riskLevel || disease.severity); // Fallback for safety
  const SeverityIcon = severityConfig.icon;

  const getSymptomName = (id: string) => symptoms.find(s => s.id === id)?.name || id;

  return (
    <Card
      className={cn(
        "overflow-hidden transition-all duration-300 border-border/50 hover:border-primary/30 shadow-card hover:shadow-glow",
        "animate-fade-in-up",
        index === 0 && "ring-2 ring-primary/20"
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <CardHeader className="pb-0">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              {index === 0 && (
                <Badge className="gradient-primary text-primary-foreground border-0">
                  Most Likely
                </Badge>
              )}
              <Badge variant="outline" className={severityConfig.className}>
                <SeverityIcon className={cn("h-3 w-3 mr-1", severityConfig.iconClass)} />
                {severityConfig.label}
              </Badge>
            </div>
            <h3 className="font-display text-xl font-bold text-foreground mb-1">
              {disease.name}
            </h3>
          </div>

          {/* Confidence Meter */}
          <div className="flex flex-col items-center">
            <div className="relative h-16 w-16">
              <svg className="h-16 w-16 -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-muted"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="6"
                  strokeDasharray={`${confidence * 1.76} 176`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(176 60% 38%)" />
                    <stop offset="100%" stopColor="hsl(190 70% 40%)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-foreground">{confidence}%</span>
              </div>
            </div>
            <span className="text-xs text-muted-foreground mt-1">Match</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-4">
        <p className="text-muted-foreground leading-relaxed mb-4">
          {disease.description}
        </p>

        {/* Explainable AI / Reasoning */}
        {reasoning && (
          <div className="mb-4 p-3 rounded-lg bg-primary/5 border border-primary/10 flex gap-2">
            <Brain className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Why this result?</p>
              <p className="text-xs text-muted-foreground">{reasoning}</p>
            </div>
          </div>
        )}

        {/* Matched Symptoms */}
        <div className="mb-4">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Matched Symptoms
          </span>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {matchedSymptoms.map(id => (
              <Badge key={id} variant="secondary" className="text-xs font-normal">
                {getSymptomName(id)}
              </Badge>
            ))}
          </div>
        </div>

        {/* Expandable Details */}
        <Button
          variant="ghost"
          className="w-full justify-between hover:bg-muted/50 -mx-2"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="text-sm font-medium">
            {expanded ? 'Hide Details' : 'Show Precautions & Recommendations'}
          </span>
          {expanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </Button>

        {expanded && (
          <div className="mt-4 space-y-4 animate-fade-in">
            {/* Precautions */}
            <div className="p-4 rounded-xl bg-muted/50">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">Safety Precautions</span>
              </div>
              <ul className="space-y-2">
                {disease.precautions.map((precaution, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    {precaution}
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommended Doctor */}
            <div className="p-4 rounded-xl bg-accent border border-accent">
              <div className="flex items-center gap-2 mb-2">
                <Stethoscope className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">Recommended Specialist</span>
              </div>
              <p className="text-foreground font-medium">{disease.recommendedDoctor}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Please consult a qualified healthcare professional for proper diagnosis.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
