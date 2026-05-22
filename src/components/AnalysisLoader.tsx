import { Activity, Brain, Stethoscope, FileSearch } from 'lucide-react';
import { useEffect, useState } from 'react';

const steps = [
  { icon: FileSearch, text: 'Collecting symptom data...' },
  { icon: Brain, text: 'Analyzing patterns...' },
  { icon: Stethoscope, text: 'Matching with conditions...' },
  { icon: Activity, text: 'Generating predictions...' },
];

export function AnalysisLoader() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % steps.length);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = steps[currentStep].icon;

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
      {/* Animated Logo */}
      <div className="relative mb-8">
        <div className="h-24 w-24 rounded-3xl gradient-primary flex items-center justify-center shadow-glow animate-pulse-soft">
          <CurrentIcon className="h-12 w-12 text-primary-foreground" />
        </div>
        
        {/* Orbiting dots */}
        <div className="absolute inset-0 animate-spin-slow">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-primary/60" />
        </div>
        <div className="absolute inset-0 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '4s' }}>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-primary/40" />
        </div>
      </div>

      {/* Status Text */}
      <div className="text-center space-y-3">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Analyzing Your Symptoms
        </h2>
        <p className="text-muted-foreground animate-pulse-soft">
          {steps[currentStep].text}
        </p>
      </div>

      {/* Progress Dots */}
      <div className="flex gap-2 mt-8">
        {steps.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentStep 
                ? 'w-8 gradient-primary' 
                : index < currentStep 
                  ? 'w-2 bg-primary/50' 
                  : 'w-2 bg-muted'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
