import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Calculator, RefreshCw } from 'lucide-react';

export function BMICalculator() {
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [bmi, setBmi] = useState<number | null>(null);

    const calculateBMI = () => {
        if (height && weight) {
            const h = parseFloat(height) / 100; // convert cm to m
            const w = parseFloat(weight);
            const val = w / (h * h);
            setBmi(Math.round(val * 10) / 10);
        }
    };

    const reset = () => {
        setHeight('');
        setWeight('');
        setBmi(null);
    };

    const getBmiCategory = (val: number) => {
        if (val < 18.5) return { label: 'Underweight', color: 'text-blue-500', bg: 'bg-blue-100' };
        if (val < 25) return { label: 'Normal weight', color: 'text-green-500', bg: 'bg-green-100' };
        if (val < 30) return { label: 'Overweight', color: 'text-yellow-500', bg: 'bg-yellow-100' };
        return { label: 'Obese', color: 'text-red-500', bg: 'bg-red-100' };
    };

    const category = bmi ? getBmiCategory(bmi) : null;

    return (
        <Card className="border-border/50 shadow-soft">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-primary" />
                    BMI Calculator
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Height (cm)</Label>
                        <Input
                            type="number"
                            placeholder="175"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>Weight (kg)</Label>
                        <Input
                            type="number"
                            placeholder="70"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                        />
                    </div>
                </div>

                {bmi ? (
                    <div className={`p-4 rounded-xl text-center animate-fade-in ${category?.bg}`}>
                        <div className="text-3xl font-bold text-foreground mb-1">{bmi}</div>
                        <div className={`font-semibold ${category?.color}`}>{category?.label}</div>
                        <Button variant="ghost" size="sm" onClick={reset} className="mt-2 text-muted-foreground hover:text-foreground">
                            <RefreshCw className="h-4 w-4 mr-2" /> Recalculate
                        </Button>
                    </div>
                ) : (
                    <Button className="w-full gradient-primary" onClick={calculateBMI} disabled={!height || !weight}>
                        Calculate BMI
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}
