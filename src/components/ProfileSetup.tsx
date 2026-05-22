import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export interface UserProfile {
    age: number;
    weight: number;
    gender: 'male' | 'female' | 'other';
    bloodGroup: string;
    allergies: string[];
    medications: string[];
    conditions: string[];
    sleepQuality?: 'good' | 'better' | 'best';
}

interface ProfileSetupProps {
    onComplete: (profile: UserProfile) => void;
}

export function ProfileSetup({ onComplete }: ProfileSetupProps) {
    const [profile, setProfile] = useState<UserProfile>({
        age: 30,
        weight: 70,
        gender: 'male',
        bloodGroup: 'O+',
        allergies: [],
        medications: [],
        conditions: [],
        sleepQuality: 'good'
    });

    const [allergyInput, setAllergyInput] = useState('');
    const [conditionInput, setConditionInput] = useState('');

    const handleAddAllergy = () => {
        if (allergyInput.trim()) {
            setProfile(prev => ({
                ...prev,
                allergies: [...prev.allergies, allergyInput.trim()]
            }));
            setAllergyInput('');
        }
    };

    const removeAllergy = (index: number) => {
        setProfile(prev => ({
            ...prev,
            allergies: prev.allergies.filter((_, i) => i !== index)
        }));
    };

    const handleAddCondition = () => {
        if (conditionInput.trim()) {
            setProfile(prev => ({
                ...prev,
                conditions: [...prev.conditions, conditionInput.trim()]
            }));
            setConditionInput('');
        }
    };

    const removeCondition = (index: number) => {
        setProfile(prev => ({
            ...prev,
            conditions: prev.conditions.filter((_, i) => i !== index)
        }));
    };

    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

    return (
        <Card className="max-w-2xl mx-auto border-border/50 shadow-lg animate-fade-in">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                    <User className="h-6 w-6 text-primary" />
                    Quick Profile Setup
                </CardTitle>
                <p className="text-muted-foreground">
                    Help us provide safer recommendations by knowing a bit about you.
                </p>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <Label>Age</Label>
                        <Input
                            type="number"
                            value={profile.age}
                            onChange={e => setProfile({ ...profile, age: parseInt(e.target.value) || 0 })}
                            className="bg-muted/50"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>Weight (kg)</Label>
                        <Input
                            type="number"
                            value={profile.weight}
                            onChange={e => setProfile({ ...profile, weight: parseInt(e.target.value) || 0 })}
                            className="bg-muted/50"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>Gender</Label>
                        <Select
                            value={profile.gender}
                            onValueChange={(v: any) => setProfile({ ...profile, gender: v })}
                        >
                            <SelectTrigger className="bg-muted/50">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>Blood Group</Label>
                    <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
                        {bloodGroups.map((bg) => (
                            <Button
                                key={bg}
                                variant={profile.bloodGroup === bg ? "default" : "outline"}
                                onClick={() => setProfile({ ...profile, bloodGroup: bg })}
                                className="w-full text-sm"
                                size="sm"
                                type="button"
                            >
                                {bg}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>Sleep Quality</Label>
                    <div className="flex gap-2">
                        {['Good', 'Better', 'Best'].map((quality) => (
                            <Button
                                key={quality}
                                variant={profile.sleepQuality === quality.toLowerCase() ? "default" : "outline"}
                                onClick={() => setProfile({ ...profile, sleepQuality: quality.toLowerCase() as any })}
                                className="flex-1"
                                type="button"
                            >
                                {quality}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="space-y-3">
                    <Label>Existing Medical Conditions</Label>
                    <div className="flex gap-2">
                        <Input
                            placeholder="e.g. Diabetes, Hypertension"
                            value={conditionInput}
                            onChange={e => setConditionInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleAddCondition()}
                        />
                        <Button onClick={handleAddCondition} variant="secondary">Add</Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {profile.conditions.map((condition, i) => (
                            <span key={i} className="px-3 py-1 bg-amber-500/10 text-amber-600 text-sm rounded-full flex items-center gap-2">
                                {condition}
                                <button onClick={() => removeCondition(i)} className="hover:font-bold">×</button>
                            </span>
                        ))}
                    </div>
                </div>

                <div className="space-y-3">
                    <Label>Known Allergies (Optional)</Label>
                    <div className="flex gap-2">
                        <Input
                            placeholder="e.g. Penicillin, Peanuts"
                            value={allergyInput}
                            onChange={e => setAllergyInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleAddAllergy()}
                        />
                        <Button onClick={handleAddAllergy} variant="secondary">Add</Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {profile.allergies.map((allergy, i) => (
                            <span key={i} className="px-3 py-1 bg-destructive/10 text-destructive text-sm rounded-full flex items-center gap-2">
                                {allergy}
                                <button onClick={() => removeAllergy(i)} className="hover:font-bold">×</button>
                            </span>
                        ))}
                    </div>
                </div>

                <Button onClick={() => onComplete(profile)} className="w-full gradient-primary text-primary-foreground h-12 text-lg">
                    Start Symptom Check <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </CardContent>
        </Card>
    );
}
