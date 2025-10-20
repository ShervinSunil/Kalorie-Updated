import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, Target, TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { storage, UserProfile } from '@/lib/storage';
import { calculateTDEE, calculateTargetCalories, calculateMacros, goalConfigs, GoalType } from '@/lib/calculations';
import { toast } from 'sonner';

const Goals = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [selectedGoal, setSelectedGoal] = useState<GoalType>('maintain');
  const [customWeeklyChange, setCustomWeeklyChange] = useState('');

  useEffect(() => {
    const userProfile = storage.getProfile();
    if (!userProfile) {
      navigate('/');
      return;
    }
    setProfile(userProfile);
    setSelectedGoal(userProfile.goal);
    setCustomWeeklyChange(userProfile.customWeeklyChange?.toString() || '');
  }, [navigate]);

  if (!profile) return null;

  const tdee = calculateTDEE({
    weight: profile.weight,
    height: profile.height,
    age: profile.age,
    activityLevel: profile.activityLevel
  });

  const handleUpdateGoal = () => {
    const goal = selectedGoal;
    const customChange = customWeeklyChange ? parseFloat(customWeeklyChange) : undefined;
    const targetCalories = calculateTargetCalories(tdee, goal, customChange);
    const macros = calculateMacros(targetCalories, goal);

    const updatedProfile: UserProfile = {
      ...profile,
      goal,
      customWeeklyChange: customChange,
      targetCalories,
      targetProtein: macros.protein,
      targetCarbs: macros.carbs,
      targetFat: macros.fat
    };

    storage.saveProfile(updatedProfile);
    setProfile(updatedProfile);
    toast.success('Goals updated successfully!');
  };

  const getGoalIcon = (goalId: string) => {
    if (goalId.includes('loss')) return <TrendingDown className="h-5 w-5" />;
    if (goalId.includes('gain') || goalId.includes('bulk')) return <TrendingUp className="h-5 w-5" />;
    return <Minus className="h-5 w-5" />;
  };

  return (
    <div className="min-h-screen p-4 md:p-8 bg-background">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate('/dashboard')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">
              Your Goals
            </h1>
            <p className="text-muted-foreground">Adjust your nutrition targets</p>
          </div>
        </div>

        {/* Current Stats */}
        <Card className="gradient-card shadow-custom-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Current Targets
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <div className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
                  {profile.targetCalories}
                </div>
                <div className="text-sm text-muted-foreground">Calories/day</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <div className="text-2xl font-bold text-primary">{profile.targetProtein}g</div>
                <div className="text-sm text-muted-foreground">Protein</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <div className="text-2xl font-bold text-secondary">{profile.targetCarbs}g</div>
                <div className="text-sm text-muted-foreground">Carbs</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <div className="text-2xl font-bold text-accent">{profile.targetFat}g</div>
                <div className="text-sm text-muted-foreground">Fat</div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="text-sm text-muted-foreground">
                Your estimated daily calorie burn (TDEE): <span className="font-semibold text-foreground">{tdee} cal</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Goal Selection */}
        <Card className="shadow-custom-md">
          <CardHeader>
            <CardTitle>Select Your Goal</CardTitle>
            <CardDescription>Choose a goal to calculate your new calorie targets</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup value={selectedGoal} onValueChange={(value) => setSelectedGoal(value as GoalType)}>
              {goalConfigs.map(config => {
                const targetCals = calculateTargetCalories(tdee, config.id);
                const difference = targetCals - tdee;

                return (
                  <div
                    key={config.id}
                    className="flex items-center space-x-2 p-4 rounded-lg border hover:bg-muted/50 transition-smooth"
                  >
                    <RadioGroupItem value={config.id} id={config.id} />
                    <Label htmlFor={config.id} className="flex-1 cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {getGoalIcon(config.id)}
                          <div>
                            <div className="font-medium">{config.name}</div>
                            <div className="text-sm text-muted-foreground">{config.description}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold">{targetCals} cal/day</div>
                          <div className="text-sm text-muted-foreground">
                            {difference > 0 ? '+' : ''}{difference} cal
                          </div>
                        </div>
                      </div>
                    </Label>
                  </div>
                );
              })}

              {/* Custom Goal */}
              <div className="flex items-center space-x-2 p-4 rounded-lg border hover:bg-muted/50 transition-smooth">
                <RadioGroupItem value="custom" id="custom" />
                <Label htmlFor="custom" className="flex-1 cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      <div>
                        <div className="font-medium">Custom Goal</div>
                        <div className="text-sm text-muted-foreground">Set your own target</div>
                      </div>
                    </div>
                  </div>
                </Label>
              </div>
            </RadioGroup>

            {selectedGoal === 'custom' && (
              <div className="pl-8 space-y-2">
                <Label htmlFor="custom-goal">Weekly Weight Change (kg)</Label>
                <Input
                  id="custom-goal"
                  type="number"
                  step="0.1"
                  placeholder="e.g., -0.5 for loss, 0.3 for gain"
                  value={customWeeklyChange}
                  onChange={(e) => setCustomWeeklyChange(e.target.value)}
                />
                {customWeeklyChange && (
                  <div className="text-sm text-muted-foreground">
                    Target: {calculateTargetCalories(
                      tdee,
                      'custom',
                      parseFloat(customWeeklyChange)
                    )} cal/day
                  </div>
                )}
              </div>
            )}

            <Button
              onClick={handleUpdateGoal}
              className="w-full gradient-primary"
            >
              Update Goals
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Goals;
