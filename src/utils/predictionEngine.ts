import { diseases, Disease } from '@/data/symptoms';

export interface SymptomInput {
  id: string;
  severity: 'mild' | 'moderate' | 'severe';
  duration: string;
}

export interface PredictionResult {
  disease: Disease;
  confidence: number;
  matchedSymptoms: string[];
  riskLevel: 'low' | 'medium' | 'high';
  reasoning: string;
}

/**
 * Analyzes user-selected symptoms and returns predicted diseases
 */
export function predictDiseases(symptomInputs: SymptomInput[]): PredictionResult[] {
  if (symptomInputs.length === 0) return [];

  const selectedSymptomIds = symptomInputs.map(s => s.id);
  const severeCount = symptomInputs.filter(s => s.severity === 'severe').length;
  const predictions: PredictionResult[] = [];

  for (const disease of diseases) {
    // 1. Find matches
    const matchedSymptoms = disease.symptoms.filter(s => selectedSymptomIds.includes(s));

    if (matchedSymptoms.length === 0) continue;

    // 2. Base Confidence Calculation
    const matchRatio = matchedSymptoms.length / disease.symptoms.length; // How much of disease profile is met
    const userIoU = matchedSymptoms.length / selectedSymptomIds.length; // How much of user input is explained

    let confidence = Math.round((matchRatio * 0.7 + userIoU * 0.3) * 100);

    // 3. Adjust for Severity
    // If user has 'severe' symptoms that match the disease, boost confidence
    const relevantSevereSymptoms = symptomInputs.filter(
      s => s.severity === 'severe' && matchedSymptoms.includes(s.id)
    );
    if (relevantSevereSymptoms.length > 0) {
      confidence = Math.min(99, confidence + (relevantSevereSymptoms.length * 5));
    }

    // 4. Determine Risk Level
    // Base it on disease severity AND user symptom severity
    let riskLevel: 'low' | 'medium' | 'high' = disease.severity;

    // Escalate risk if user reports severe symptoms even if disease is usually low risk
    if (severeCount >= 2 && riskLevel === 'low') riskLevel = 'medium';
    if (severeCount >= 3 && riskLevel === 'medium') riskLevel = 'high';

    // 5. Generate Reasoning (Explainable AI)
    const matchPercent = Math.round((matchedSymptoms.length / disease.symptoms.length) * 100);
    const reasoning = `Matches ${matchedSymptoms.length} of ${disease.symptoms.length} typical symptoms (${matchPercent}% match). ${relevantSevereSymptoms.length > 0 ? `Includes ${relevantSevereSymptoms.length} severe symptom(s).` : ''}`;

    if (confidence >= 25) {
      predictions.push({
        disease,
        confidence,
        matchedSymptoms,
        riskLevel,
        reasoning
      });
    }
  }

  return predictions.sort((a, b) => b.confidence - a.confidence);
}

/**
 * Simulates processing delay for realistic AI experience
 * @param ms - Milliseconds to delay
 */
export function simulateAnalysis(ms: number = 2000): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Get severity color class based on disease severity
 */
export function getSeverityColor(severity: Disease['severity']): string {
  switch (severity) {
    case 'high':
      return 'text-destructive';
    case 'medium':
      return 'text-warning';
    case 'low':
      return 'text-success';
    default:
      return 'text-muted-foreground';
  }
}

/**
 * Get severity badge variant
 */
export function getSeverityBadge(severity: Disease['severity']): 'destructive' | 'warning' | 'success' {
  switch (severity) {
    case 'high':
      return 'destructive';
    case 'medium':
      return 'warning';
    case 'low':
      return 'success';
    default:
      return 'success';
  }
}
