import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { symptoms } from '@/data/symptoms';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export interface SymptomDetail {
    id: string;
    severity: 'mild' | 'moderate' | 'severe';
    duration: string;
}

interface SymptomDetailsFormProps {
    selectedSymptoms: string[];
    onSubmit: (details: SymptomDetail[]) => void;
    onBack: () => void;
}

export function SymptomDetailsForm({ selectedSymptoms, onSubmit, onBack }: SymptomDetailsFormProps) {
    const [details, setDetails] = useState<Record<string, SymptomDetail>>({});

    const getSymptomName = (id: string) => symptoms.find(s => s.id === id)?.name || id;

    const handleSeverityChange = (id: string, value: 'mild' | 'moderate' | 'severe') => {
        setDetails(prev => ({
            ...prev,
            [id]: { ...prev[id], id, severity: value, duration: prev[id]?.duration || '1-3 days' }
        }));
    };

    const handleDurationChange = (id: string, value: string) => {
        setDetails(prev => ({
            ...prev,
            [id]: { ...prev[id], id, duration: value, severity: prev[id]?.severity || 'moderate' }
        }));
    };

    const handleSubmit = () => {
        // Ensure all symptoms have details, default if missing
        const finalDetails = selectedSymptoms.map(id => ({
            id,
            severity: details[id]?.severity || 'moderate',
            duration: details[id]?.duration || '1-3 days'
        }));
        onSubmit(finalDetails);
    };

    return (
        <div className="space-y-6 max-w-2xl mx-auto animate-fade-in">
            <div className="text-center mb-8">
                <h2 className="font-display text-2xl font-bold text-foreground">Symptom Details</h2>
                <p className="text-muted-foreground">Please provide more details for better accuracy.</p>
            </div>

            {selectedSymptoms.map((id, index) => (
                <Card key={id} className={`border-border/50 shadow-sm animate-fade-in-up`} style={{ animationDelay: `${index * 100}ms` }}>
                    <CardHeader className="pb-3 bg-muted/30">
                        <CardTitle className="text-lg font-medium flex items-center gap-2">
                            <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs">
                                {index + 1}
                            </div>
                            {getSymptomName(id)}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-6 pt-6 sm:grid-cols-2">
                        <div className="space-y-3">
                            <Label>Severity</Label>
                            <RadioGroup
                                defaultValue="moderate"
                                onValueChange={(v) => handleSeverityChange(id, v as any)}
                                className="flex flex-col space-y-1"
                            >
                                <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-accent/50 transition-colors">
                                    <RadioGroupItem value="mild" id={`mild-${id}`} />
                                    <Label htmlFor={`mild-${id}`} className="font-normal cursor-pointer">Mild</Label>
                                </div>
                                <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-accent/50 transition-colors">
                                    <RadioGroupItem value="moderate" id={`moderate-${id}`} />
                                    <Label htmlFor={`moderate-${id}`} className="font-normal cursor-pointer">Moderate</Label>
                                </div>
                                <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-accent/50 transition-colors">
                                    <RadioGroupItem value="severe" id={`severe-${id}`} />
                                    <Label htmlFor={`severe-${id}`} className="font-normal cursor-pointer text-destructive">Severe</Label>
                                </div>
                            </RadioGroup>
                        </div>

                        <div className="space-y-3">
                            <Label>Duration</Label>
                            <Select defaultValue="1-3 days" onValueChange={(v) => handleDurationChange(id, v)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select duration" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="less-24h">Less than 24 hours</SelectItem>
                                    <SelectItem value="1-3 days">1-3 Days</SelectItem>
                                    <SelectItem value="1 week">Up to 1 Week</SelectItem>
                                    <SelectItem value="more-1week">More than 1 Week</SelectItem>
                                    <SelectItem value="chronic">Chronic (Months+)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>
            ))}

            <div className="flex justify-between pt-6">
                <Button variant="outline" onClick={onBack}>Back</Button>
                <Button onClick={handleSubmit} className="gradient-primary text-primary-foreground min-w-[140px]">
                    Analyze <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
