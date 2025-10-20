import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronRight, ChevronLeft, User, Target, Activity } from 'lucide-react';
import { storage, UserProfile } from '@/lib/storage';
import { calculateTDEE, calculateTargetCalories, calculateMacros, goalConfigs, GoalType } from '@/lib/calculations';
import { toast } from 'sonner';

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<{
    height: string;
    weight: string;
    age: string;
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
    goal: GoalType;
    customWeeklyChange: string;
  }>({
    height: '',
    weight: '',
    age: '',
    activityLevel: 'moderate',
    goal: 'maintain',
    customWeeklyChange: ''
  });

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleComplete = () => {
    const height = parseFloat(formData.height);
    const weight = parseFloat(formData.weight);
    const age = parseInt(formData.age);

    if (!height || !weight || !age) {
      toast.error('Please fill in all fields');
      return;
    }

    const tdee = calculateTDEE({ weight, height, age, activityLevel: formData.activityLevel });
    const customChange = formData.customWeeklyChange ? parseFloat(formData.customWeeklyChange) : undefined;
    const targetCalories = calculateTargetCalories(tdee, formData.goal, customChange);
    const macros = calculateMacros(targetCalories, formData.goal);

    const profile: UserProfile = {
      height,
      weight,
      age,
      activityLevel: formData.activityLevel,
      goal: formData.goal,
      customWeeklyChange: customChange,
      targetCalories,
      targetProtein: macros.protein,
      targetCarbs: macros.carbs,
      targetFat: macros.fat,
      onboarded: true
    };

    storage.saveProfile(profile);
    toast.success('Profile created successfully!');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 gradient-primary">
      <Card className="w-full max-w-2xl shadow-custom-lg animate-scale-in">
        <CardHeader>
          <CardTitle className="text-3xl gradient-primary bg-clip-text text-transparent">
            Welcome to CalTrack
          </CardTitle>
          <CardDescription>
            Let's set up your profile to calculate your personalized nutrition goals
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-2 text-primary mb-4">
                <User className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Basic Information</h3>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="170"
                  value={formData.height}
                  onChange={(e) => updateField('height', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="70"
                  value={formData.weight}
                  onChange={(e) => updateField('weight', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="25"
                  value={formData.age}
                  onChange={(e) => updateField('age', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 2: Activity Level */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-2 text-secondary mb-4">
                <Activity className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Activity Level</h3>
              </div>

              <RadioGroup
                value={formData.activityLevel}
                onValueChange={(value) => updateField('activityLevel', value)}
                className="space-y-3"
              >
                <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-smooth">
                  <RadioGroupItem value="sedentary" id="sedentary" />
                  <Label htmlFor="sedentary" className="flex-1 cursor-pointer">
                    <div className="font-medium">Sedentary</div>
                    <div className="text-sm text-muted-foreground">Little or no exercise</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-smooth">
                  <RadioGroupItem value="light" id="light" />
                  <Label htmlFor="light" className="flex-1 cursor-pointer">
                    <div className="font-medium">Lightly Active</div>
                    <div className="text-sm text-muted-foreground">Exercise 1-3 times/week</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-smooth">
                  <RadioGroupItem value="moderate" id="moderate" />
                  <Label htmlFor="moderate" className="flex-1 cursor-pointer">
                    <div className="font-medium">Moderately Active</div>
                    <div className="text-sm text-muted-foreground">Exercise 4-5 times/week</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-smooth">
                  <RadioGroupItem value="active" id="active" />
                  <Label htmlFor="active" className="flex-1 cursor-pointer">
                    <div className="font-medium">Very Active</div>
                    <div className="text-sm text-muted-foreground">Daily exercise or intense exercise 3-4 times/week</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-smooth">
                  <RadioGroupItem value="very-active" id="very-active" />
                  <Label htmlFor="very-active" className="flex-1 cursor-pointer">
                    <div className="font-medium">Extra Active</div>
                    <div className="text-sm text-muted-foreground">Intense exercise 6-7 times/week</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Step 3: Goal Selection */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-2 text-accent mb-4">
                <Target className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Your Goal</h3>
              </div>

              <RadioGroup
                value={formData.goal}
                onValueChange={(value) => updateField('goal', value)}
                className="space-y-3"
              >
                {goalConfigs.map((config) => (
                  <div key={config.id} className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-smooth">
                    <RadioGroupItem value={config.id} id={config.id} />
                    <Label htmlFor={config.id} className="flex-1 cursor-pointer">
                      <div className="font-medium">{config.name}</div>
                      <div className="text-sm text-muted-foreground">{config.description}</div>
                    </Label>
                  </div>
                ))}

                <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-smooth">
                  <RadioGroupItem value="custom" id="custom" />
                  <Label htmlFor="custom" className="flex-1 cursor-pointer">
                    <div className="font-medium">Custom Goal</div>
                    <div className="text-sm text-muted-foreground">Set your own target</div>
                  </Label>
                </div>
              </RadioGroup>

              {formData.goal === 'custom' && (
                <div className="space-y-2 pl-6">
                  <Label htmlFor="custom-change">Weekly Weight Change (kg)</Label>
                  <Input
                    id="custom-change"
                    type="number"
                    step="0.1"
                    placeholder="e.g., -0.5 for loss, 0.3 for gain"
                    value={formData.customWeeklyChange}
                    onChange={(e) => updateField('customWeeklyChange', e.target.value)}
                  />
                </div>
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back
            </Button>

            {step < 3 ? (
              <Button onClick={() => setStep(step + 1)} className="gradient-primary">
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleComplete} className="gradient-accent">
                Complete Setup
              </Button>
            )}
          </div>

          {/* Progress Indicator */}
          <div className="flex gap-2 justify-center">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 w-16 rounded-full transition-smooth ${
                  s === step ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Onboarding;
