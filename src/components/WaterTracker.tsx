import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Droplets, Plus, Minus, Trophy } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';

export function WaterTracker() {
    const [intake, setIntake] = useState(0);
    const goal = 2500; // ml
    const cupSize = 250; // ml

    useEffect(() => {
        const saved = localStorage.getItem('medai-water-intake');
        const date = localStorage.getItem('medai-water-date');
        const today = new Date().toDateString();

        if (date === today && saved) {
            setIntake(parseInt(saved, 10));
        } else {
            setIntake(0);
            localStorage.setItem('medai-water-date', today);
        }
    }, []);

    const updateIntake = (amount: number) => {
        const newIntake = Math.max(0, intake + amount);
        setIntake(newIntake);
        localStorage.setItem('medai-water-intake', newIntake.toString());
        localStorage.setItem('medai-water-date', new Date().toDateString());

        if (newIntake >= goal && intake < goal) {
            toast.success("Hydration Goal Reached!", {
                description: "Great job staying hydrated today! 💧",
            });
        }
    };

    const percentage = Math.min(100, Math.round((intake / goal) * 100));

    return (
        <Card className="border-border/50 shadow-soft overflow-hidden relative">
            <div
                className="absolute bottom-0 left-0 right-0 bg-blue-500/10 transition-all duration-1000 ease-in-out"
                style={{ height: `${percentage}%` }}
            />
            <CardHeader>
                <CardTitle className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-2">
                        <Droplets className="h-5 w-5 text-blue-500" />
                        Hydration Tracker
                    </div>
                    {percentage >= 100 && <Trophy className="h-5 w-5 text-yellow-500 animate-bounce" />}
                </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10 space-y-6">
                <div className="text-center">
                    <div className="text-4xl font-bold text-foreground mb-1">
                        {intake} <span className="text-lg text-muted-foreground font-normal">/ {goal} ml</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        {percentage}% of your daily goal
                    </p>
                </div>

                <Progress value={percentage} className="h-3 bg-blue-100 dark:bg-blue-950">
                    <div
                        className="h-full bg-blue-500 transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                    />
                </Progress>

                <div className="flex justify-center gap-4">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateIntake(-cupSize)}
                        disabled={intake === 0}
                        className="h-12 w-12 rounded-full border-blue-200 hover:bg-blue-50 text-blue-600"
                    >
                        <Minus className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        className="h-12 rounded-full border-blue-200 hover:bg-blue-50 text-blue-600 gap-2 px-6"
                        onClick={() => updateIntake(cupSize)}
                    >
                        <Plus className="h-4 w-4" />
                        Add {cupSize}ml
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
